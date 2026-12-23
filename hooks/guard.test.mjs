// node --test hooks/
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const guard = fileURLToPath(new URL('./guard.mjs', import.meta.url))
const run = command => spawnSync(process.execPath, [guard], { input: JSON.stringify({ tool_name: 'Bash', tool_input: { command } }) }).status

const blocked = [
  'rm -rf /', 'rm -rf ~', 'rm -fr ./', 'rm -r -f .', 'rm -rf *', 'rm -rf .git', 'sudo rm -rf / ', 'rm -rf "$HOME"', 'cd x && rm -rf . && ls',
  'Remove-Item -Recurse -Force C:\\', 'Remove-Item . -Recurse',
  'git push --force', 'git push origin main -f', 'git reset --hard HEAD~1', 'git clean -fd',
  'psql -c "DROP TABLE users"', 'cat .env', 'cat app/.env.production', 'type .env',
]
const allowed = [
  'rm -rf node_modules', 'rm -rf ./dist', 'rm file.txt', 'rm -rf build/.cache', 'Remove-Item -Recurse -Force .\\dist',
  'git push', 'git push --force-with-lease', 'git push origin feature-f', 'git reset HEAD file', 'git clean -n',
  'cat .env.example', 'cat environment.md', 'npm test', 'echo hello', '',
]
for (const c of blocked) test('blocks: ' + c, () => assert.equal(run(c), 2))
for (const c of allowed) test('allows: ' + c, () => assert.equal(run(c), 0))
test('ignores broken input', () => assert.equal(spawnSync(process.execPath, [guard], { input: 'not json' }).status, 0))
