import assert from 'node:assert/strict'
import fs from 'node:fs'
import {registerHooks} from 'node:module'
import { basename, dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { performance } from 'node:perf_hooks'
const base = fs.realpathSync(resolve('.temp'))
const root = fs.mkdtempSync(join(base, 'fixture-'))
assert.equal(dirname(fs.realpathSync(root)), base)
process.env.DSH_HOME = root
const id = 'f603ad8b-9d67-40a8-bbad-416861b5eb84'
const path = '.agents/plans/active/2026-12-01-合成'
const log = join(root, path, 'log.jsonl')
const statePath = join(root, 'cursor.json')
const legacy = join(root, '.agents/.local/dream.json')
const put = (file, data) => {
  fs.mkdirSync(dirname(file), { recursive: true })
  fs.writeFileSync(file, data)
}
const text = file => fs.readFileSync(file, 'utf8')
const fixture = (file, data) => put(join(root, file), data)
const init = () => {
  fixture('.agents/nano-flow.json', '{}')
  fixture(`${path}/spec.md`, `---\nid: ${id}\nstatus: in_progress\n---\n`)
  fixture(`${path}/001-验证.md`, '---\nstatus: completed\n---\n')
  fixture('.agents/skills/domain-sample/CONTEXT.md', 'sample')
}
const versions = ['.temp/original','src'].map(dir=>pathToFileURL(resolve(dir)+'/').href)
registerHooks({resolve(id,ctx,next){
  if(versions.some(v=>ctx.parentURL?.startsWith(v)) && id.startsWith('.') && id.endsWith('.js')) {
    const url = new URL(id.slice(0,-3)+'.ts',ctx.parentURL)
    if(fs.existsSync(url)) return next(url.href,ctx)
  }
  return next(id,ctx)
}})
const load = async v => {
  const mod = name => import(v+'nano-flow/'+name+'.ts')
  const { createToolRuntime } = await mod('runtime')
  const { createDreamTool } = await mod('dream/tool')
  const runtime = createToolRuntime({ get: () => undefined })
  const tool = createDreamTool(runtime)
  const run = (action, marks) => tool.execute({action, statePath, marks}, {cwd:root})
  return { scan: () => run('scan'), mark: marks => run('mark', marks) }
}
const ms = v => +v.toFixed(3)
const samples = []
const stats = raw => {
  const a = raw.toSorted((x,y) => x-y)
  const pct = p => ms(a[Math.ceil(p * a.length)-1])
  return {p50:pct(0.5), p95:pct(0.95), raw:raw.map(ms)}
}
const compare = (name, tools, prepare, execute, check, n=11) => {
  const times = [[],[]]
  for (let i = -2; i < n; i++) {
    const outcomes = []
    for (const k of (i%2 ? [1,0] : [0,1])) {
      prepare(tools[k])
      const t = performance.now()
      const out = execute(tools[k])
      const duration = performance.now() - t
      if (i>=0) times[k].push(duration)
      outcomes[k] = [out, check(out)]
    }
    assert.deepEqual(outcomes[1], outcomes[0])
  }
  const [baseline, candidate] = times.map(stats)
  const ratio = ms(baseline.p50 / candidate.p50)
  samples.push({name, n, ratio, baseline, candidate})
  console.log(name, n, baseline.p50, baseline.p95, candidate.p50, candidate.p95, ratio)
}
const mark = (sessionId,turn=1) => ({planPath:id, sessionId, turn})
const blank = JSON.stringify({version:3, plans:{}})
const reset = () => put(statePath, blank)
const stable = () => text(statePath).replaceAll(/"updatedAt": "[^"]*"/g, '"updatedAt": "timestamp"')
const turn = (sessionId, turn, size=0) => JSON.stringify({v:2, type:'turn', id:`t-${sessionId}-${turn}`,
  sessionId, turn, startedAt:'2026-12-01T01:00:00Z', input:{text:`请求${turn}`,source:sessionId==='main'?'human':'subagent'},
  output:{text:'答复'}, tools:[{name:'read',args:'{}',ok:true,result:'x'.repeat(size)}]})+'\n'
try {
  init()
  const tools = await Promise.all(versions.map(load))
  put(log,turn('main',1))
  reset()
  assert.equal(tools[0].scan(),tools[1].scan())
  const fixtureState = n => JSON.stringify({version:3,extra:1,plans:{[id]:{extra:2,
    sessions:Object.fromEntries(Array.from({length:n},(_,i)=>['s'+i,{lastTurn:i,tag:i}]))}}})
  const run = (name, seed, marks, n) => compare(name,tools,()=>put(statePath,seed),t=>t.mark(marks),out=>{
    const raw = text(statePath), state = JSON.parse(raw), prior = JSON.parse(seed)
    assert.equal(state.version,3)
    assert.equal(state.extra,prior.extra)
    assert.equal(state.plans[id].extra,prior.plans[id]?.extra)
    const expected = prior.plans[id]?.sessions ?? {}
    for(const {sessionId:sid,turn} of marks) {
      const got=state.plans[id].sessions[sid]
      assert.ok(Object.hasOwn(state.plans[id].sessions,sid))
      assert.equal(new Date(got.updatedAt).toISOString(),got.updatedAt)
      Object.defineProperty(expected,sid,{value:{...expected[sid],lastTurn:Math.max(expected[sid]?.lastTurn??0,turn),updatedAt:got.updatedAt}, configurable:true, enumerable:true})
    }
    assert.deepEqual(state.plans[id].sessions,expected)
    assert.equal(out.split('\n').length,marks.length+1)
    return stable()
  },n)
  run('edge',fixtureState(3),[mark('__proto__'),mark('constructor'),mark('s0',4),mark('s0',2),mark('s2',1)],3)
  const got = JSON.parse(text(statePath))
  assert.equal(got.plans[id].sessions.s2.lastTurn,2)
  assert.equal(got.plans[id].sessions.s0.lastTurn,4)
  assert.equal(got.plans[id].sessions.s0.tag,0)
  assert.equal(got.plans[id].sessions.__proto__.lastTurn,1)
  assert.equal(got.plans[id].extra,2)
  assert.equal(got.extra,1)
  for(const n of [1,32]) run(`mark empty ${n}`,blank,Array.from({length:n},(_,i)=>mark('s'+i,i+1)),31)
  run('mark 1 of 2048',fixtureState(2048),[mark('s0')],31)
  run('mark populated 2048',fixtureState(2048),Array.from({length:2048},(_,i)=>mark('s'+i,i+1)),7)
  put(join(import.meta.dirname,'samples.json'),JSON.stringify({node:process.version,platform:process.platform,unit:'ms',warmup:2,samples}).replaceAll('{"name":','\n{"name":')+'\n')
} finally {
  assert.equal(dirname(fs.realpathSync(root)),base)
  assert.match(basename(root),/^fixture-[A-Za-z0-9]{6}$/)
  fs.rmSync(root,{recursive:true})
}
