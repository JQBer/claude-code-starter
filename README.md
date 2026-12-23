**English** | [Русский](README.ru.md)

# Claude Code Starter

A small set for everyday work in Claude Code: four skills, three subagents, a guard hook and `CLAUDE.md` templates. Short files you can read in ten minutes and change to fit you.

## Install

Inside Claude Code:

```
/plugin marketplace add JQBer/claude-code-starter
/plugin install starter@claude-code-starter
```

The guard hook needs Node.js. Prefer to pick parts by hand? Copy a folder from `skills/` to `~/.claude/skills/` or a file from `agents/` to `~/.claude/agents/`.

## Skills

| Command | What it does |
| - | - |
| `/starter:handoff` | Writes a short summary so you can continue in a fresh chat. Long chats eat the plan limit |
| `/starter:ship-check` | Runs the change for real before calling it done, and says what was not checked |
| `/starter:repo-check` | Looks over a GitHub repository before you install it |
| `/starter:explain-simply` | Explains code or an error in plain words |

Claude also starts them by itself when your request matches.

## Subagents

| Name | Model | Job |
| - | - | - |
| `code-reviewer` | Sonnet | Reviews your latest changes, reports only real problems |
| `test-runner` | Haiku | Runs tests and returns the verdict instead of the whole log |
| `scout` | Haiku | Finds where something lives in the code |

They keep long output out of your main chat. Their requests still count toward your plan limit.

## Guard hook

Stops commands that are hard to undo: deleting a root, home or `.git` folder, `git push --force`, `git reset --hard`, `git clean -f`, `DROP TABLE`, printing `.env`. Normal ones like `rm -rf node_modules` pass.

It is a seat belt, not a sandbox. Keep backups and commit often. Tests: `node --test hooks/guard.test.mjs`.

## Templates

- [`CLAUDE.md`](templates/CLAUDE.md): project rules, under 40 lines
- [`CLAUDE.ru.md`](templates/CLAUDE.ru.md): the same in Russian
- [`CLAUDE-with-AGENTS.md`](templates/CLAUDE-with-AGENTS.md): for projects that share `AGENTS.md` with Codex and other agents

## Read more

- [CLAUDE.md explained, with a template](https://reddyx.xyz/en/blog/claude-md-primery-i-shablon)
- [How to install skills and which to try first](https://reddyx.xyz/en/blog/claude-code-skills-ustanovka)
- [Subagents: examples, models and when to skip them](https://reddyx.xyz/en/blog/subagenty-claude-code)
- [How to make Claude Code limits last](https://reddyx.xyz/en/blog/ekonomiya-limitov-claude-code)

Made by [REDDYX](https://reddyx.xyz/en/), a catalog of open-source AI projects. Not affiliated with Anthropic. MIT licence.
