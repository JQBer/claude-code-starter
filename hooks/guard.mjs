// Stops a few commands that are hard to undo. Exit code 2 blocks the call and shows the reason to Claude.
// This is a seat belt, not a sandbox: a determined command can get around it.
const rules = [
  [/\brm\s+(?=(?:\S+\s+)*-\w*[rR])(?:-\S+\s+)*["']?(?:\/|~|\$HOME|\.\.?|\*|\/\*|~\/\*?|\$HOME\/\*?|\.\/|\.\/\*|(?:\S*\/)?\.git)\/?["']?(?=\s|[;&|]|$)/, 'recursive delete of a root, home, current or .git folder'],
  [/\bRemove-Item\b(?=.*-Recurse).*(?:\s|["'])(?:[A-Za-z]:\\?|~|\$HOME|\$env:USERPROFILE|\.|\*|\.git)["']?(?=\s|[;|]|$)/i, 'recursive delete of a drive, home, current or .git folder'],
  [/\bgit\s+push\b(?=.*\s(?:--force(?!-with-lease)|-f)(?=\s|$))/, 'force push, use --force-with-lease'],
  [/\bgit\s+reset\s+(?:\S+\s+)*--hard\b/, 'git reset --hard throws away uncommitted work'],
  [/\bgit\s+clean\s+(?:\S+\s+)*-\w*f/, 'git clean -f deletes untracked files'],
  [/\bdrop\s+(?:table|database|schema)\b/i, 'dropping a table or database'],
  [/\b(?:cat|less|more|head|tail|type|gc|Get-Content|bat)\s+(?:\S+\s+)*["']?(?:\S*[\\/])?\.env(?:\.(?!example|sample|template)\w+)?["']?(?=\s|[;&|]|$)/i, 'printing .env puts secrets into the chat'],
]

let input = ''
for await (const chunk of process.stdin) input += chunk
let command = ''
try { command = JSON.parse(input).tool_input?.command ?? '' } catch {}
const hit = rules.find(([pattern]) => pattern.test(command))
if (hit) {
  console.error(`Blocked by claude-code-starter: ${hit[1]}. Ask the user to run it themselves if it is really needed.`)
  process.exit(2)
}
