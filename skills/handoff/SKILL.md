---
name: handoff
description: Writes a short summary of the current task so it can continue in a fresh chat without carrying the whole history. Use when the chat got long, before /clear, or when the user says "handoff" or "continue tomorrow".
---

# Handoff

Long chats use up the plan limit because the whole history is sent with every message. Write what the next chat needs and nothing else.

Create `HANDOFF.md` in the project root, or replace the old one:

1. **Goal.** One sentence, plus how we will know it is done.
2. **State.** What works now. Name the files that changed.
3. **Checked.** Commands that were run and their real result. Mark what was not checked.
4. **Decisions.** What the user chose or ruled out, in their words where it matters.
5. **Next step.** One concrete action.

Keep it under 40 lines. Leave out keys, passwords and long logs. If something is a guess, write that it is a guess.

Then tell the user to run `/clear` and start with: `Read HANDOFF.md and continue`.
