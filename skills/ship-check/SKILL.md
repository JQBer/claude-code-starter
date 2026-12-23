---
name: ship-check
description: Checks that finished work really works before calling it done. Use when the user asks "is it ready", before a commit or a deploy, or after finishing a feature.
---

# Ship check

Code that was written is not the same as code that works. Go from cheap to expensive and stop at the first failure.

1. Look at `git status` and `git diff`. Anything unrelated, temporary or secret in there?
2. Run the project's own linter, type check and build.
3. Run the tests that cover the change.
4. Use the change the way a person would: open the page, call the endpoint, run the script. Look at the result, not only at the exit code.
5. Try one bad input: empty, huge, or wrong type.

If something fails, fix the cause and start again from step 2. After three rounds, stop and explain what is going on. Never edit a test only to make it pass.

Report in this form:

- **Ran:** the commands
- **Saw:** the actual result
- **Not checked:** what is left and why
