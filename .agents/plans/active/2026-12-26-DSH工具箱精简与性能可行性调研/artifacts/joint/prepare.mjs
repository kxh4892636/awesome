import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
const text = p => readFileSync(p, "utf8")
const src = 'src/'
const original = readFileSync(src + "host/store.ts", "utf8");
const direct = original.replace("    get: (): T => clone(cur),",
  "$&\n    select: <R>(fn: (value: T) => R): R => fn(cur),")
  .replace("s.get().get(sessionId)", "s.select((m) => m.get(sessionId))");
assert.ok(direct.includes("select: <R>") && direct.includes("s.select((m)"));
assert.equal(direct.split("\n").length - original.split("\n").length, 1);
writeFileSync('src/host/store.ts', direct)
// Change only freshly read maps. Define data properties, including for '__proto__'.
const prototype = source => {
  const lines = source.split(/\r?\n/)
  assert.match(lines[512], /const prev = plans/)
  assert.ok(lines[234].includes("st.plans[id] ="))
  lines.splice(512, 8,
    '    if (!Object.hasOwn(plans, p)) putOwn(plans, p, { sessions: {} });',
    '    const sessions = plans[p]!.sessions;',
    '    putOwn(sessions, m.sessionId, { ...sessions[m.sessionId], lastTurn: turn, updatedAt: now });')
  lines.splice(234, 3,
    '      if (!merged.has(id)) {',
    '        st.plans[id] = { sessions: { ...st.plans[id]?.sessions } };',
    '        merged.add(id);',
    '      }',
    '      putOwn(st.plans[id]!.sessions, sid, { lastTurn: old["lastTurn"] });')
  lines.splice(228, 0, '  const merged = new Set<string>();')
  lines.splice(217, 0,
    'const putOwn = (o: object, k: string, value: unknown): void => {',
    '  Object.defineProperty(o, k, { value, enumerable: true, configurable: true, writable: true });',
    '};')
  return lines.join('\n')
}
const path = 'src/nano-flow/dream/scan.ts'
writeFileSync(path, prototype(text(path)))
