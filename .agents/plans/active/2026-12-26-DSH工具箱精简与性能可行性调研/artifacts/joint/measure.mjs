import assert from 'node:assert/strict'
import { readFileSync, writeFileSync, lstatSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve, extname } from 'node:path'
const ts = createRequire(resolve('package.json'))('typescript')
const lines = s => s ? s.replace(/\r?\n$/, '').split(/\r?\n/) : []
const measure = (file, text) => {
  const src = ts.createSourceFile(file,text,ts.ScriptTarget.Latest)
  assert.equal(src.parseDiagnostics.length,0,file)
  const code = new Set()
  let tokens = 0
  const visit = node => {
    if (!ts.isToken(node)) return node.getChildren(src).forEach(visit)
    if (node.kind === ts.SyntaxKind.EndOfFileToken) return
    const start = node.getStart(src)
    const first = src.getLineAndCharacterOfPosition(start).line
    const literal = text.slice(start,node.end)
    if (literal.trim()) tokens++
    lines(literal).forEach((part,i) => { if (part.trim()) code.add(first+i) })
  }
  visit(src)
  return { sloc: code.size, tokens }
}
assert.deepEqual(lines('x\r\n\r\n'), ['x',''])
assert.equal(measure('x.tsx','/** hi */\n//a\nconst a = <i>{/*x*/}\n{/* y */}\n</i>\n/* b\nc */ const s = `//\n\n//`').sloc,5)
const get = p => readFileSync(p,'utf8')
const inv = JSON.parse(get(resolve(import.meta.dirname,'baseline.json')))
assert.equal(inv.commit,'198167d361ca2f416f6845819e350d5f81b44518')
assert.equal(inv.typescript,ts.version)
const totals = {physical:0,sloc:0}, changed=[]
for(const {path,physical,sloc} of inv.runtime){
  const before=get('.temp/original/'+path.slice(4)), after=get(path)
  assert.equal(lines(before).length, physical, path)
  assert.equal(measure(path,before).sloc, sloc, path)
  const n=lines(after).length, k=measure(path,after).sloc
  totals.physical+=n; totals.sloc+=k
  if(before!==after) changed.push({path,physical:[physical,n],sloc:[sloc,k]})
}
assert.deepEqual(changed.map(x=>x.path).sort(),['src/host/model-timeout.ts','src/host/store.ts','src/nano-flow/dream/scan.ts'])
const scopes=Object.entries(inv.scopes).map(([name,r])=>({name,physical:[r.physical,r.physical+totals.physical-inv.scopes.plugin.physical],sloc:[r.sloc,r.sloc+totals.sloc-inv.scopes.plugin.sloc]}))
const coverage=JSON.parse(get('coverage/coverage-summary.json')).total
console.log({totals,coverage})
writeFileSync(resolve(import.meta.dirname,'size.json'),[JSON.stringify({commit:inv.commit,node:process.version,ts:ts.version,files:inv.runtime.length,changed,scopes,coverage}).replaceAll(':{',' :{').replaceAll('},{','},\n{').replaceAll('],"','],\n"'),''].join('\n'))
