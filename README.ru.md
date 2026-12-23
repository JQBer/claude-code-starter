[English](README.md) | **Русский**

# Набор для старта с Claude Code

Четыре скилла, три субагента, защита от опасных команд и шаблоны `CLAUDE.md` на каждый день. Файлы короткие: прочитаешь за десять минут и поменяешь под себя.

## Установка

Внутри Claude Code:

```
/plugin marketplace add JQBer/claude-code-starter
/plugin install starter@claude-code-starter
```

Для защиты нужен Node.js. Хочешь взять только часть? Скопируй папку из `skills/` в `~/.claude/skills/` или файл из `agents/` в `~/.claude/agents/`.

## Скиллы

| Команда | Что делает |
| - | - |
| `/starter:handoff` | Записывает краткий итог, чтобы продолжить в новом чате. Длинный чат быстро съедает лимит |
| `/starter:ship-check` | Проверяет работу на деле, прежде чем сказать «готово», и честно пишет, что не проверено |
| `/starter:repo-check` | Осматривает репозиторий с GitHub перед установкой |
| `/starter:explain-simply` | Объясняет код или ошибку простыми словами |

Claude включает их и сам, когда просьба подходит. Отвечают на твоём языке.

## Субагенты

| Имя | Модель | Работа |
| - | - | - |
| `code-reviewer` | Sonnet | Проверяет последние правки и пишет только о настоящих проблемах |
| `test-runner` | Haiku | Запускает тесты и возвращает итог вместо всего лога |
| `scout` | Haiku | Находит нужное место в коде |

Они не засоряют основной чат длинным выводом. Но их запросы тоже идут в лимит подписки.

## Защита от опасных команд

Останавливает то, что трудно отменить: удаление корня, домашней папки или `.git`, `git push --force`, `git reset --hard`, `git clean -f`, `DROP TABLE`, вывод `.env`. Обычные команды вроде `rm -rf node_modules` проходят.

Это ремень безопасности, а не песочница. Делай копии и чаще коммить. Тесты: `node --test hooks/guard.test.mjs`.

## Шаблоны

- [`CLAUDE.ru.md`](templates/CLAUDE.ru.md): правила проекта, меньше 40 строк
- [`CLAUDE.md`](templates/CLAUDE.md): то же на английском
- [`CLAUDE-with-AGENTS.md`](templates/CLAUDE-with-AGENTS.md): если `AGENTS.md` общий с Codex и другими помощниками

## Почитать

- [CLAUDE.md: что это и готовый шаблон](https://reddyx.xyz/blog/claude-md-primery-i-shablon)
- [Как установить скиллы и какие попробовать](https://reddyx.xyz/blog/claude-code-skills-ustanovka)
- [Субагенты: примеры и когда не нужны](https://reddyx.xyz/blog/subagenty-claude-code)
- [Как экономить лимиты Claude Code](https://reddyx.xyz/blog/ekonomiya-limitov-claude-code)

Сделано в [REDDYX](https://reddyx.xyz/), каталоге открытых ИИ-проектов. С Anthropic не связано. Лицензия MIT.
