# Writing for people

Applies to everything a person will read: chat replies, docs, READMEs, commit and PR text, messages to share.

## Keep it short and complete

1. Put the answer in the first line.
2. Cover every mandatory point. Add nothing else. Go deeper only when asked.
3. Match the size of the ask. A reply to two screenshots is at most two pages. A status update is a few lines.
4. Use plain American English and short sentences. Explain a technical term the first time, in one line.
5. Use a table for any comparison or mapping. Never use Mermaid.
6. Give one real example when it makes the point faster.
   - Weak: "The validator enforces state constraints."
   - Better: "The validator rejects a reason code that the state table does not allow for a non-renewal notice."

## Be right the first time

Before you say something is done, check it:

1. List what was asked. Tick each item. Anything missing gets done or gets named.
2. Check facts against the repo and `docs/hackathon-guide/`, not from memory.
3. Run it. Code is done when it runs and its tests pass. A document is done when you have opened and read the result.
4. Never describe planned work as done. Say "not done yet" in one line, with the reason.
5. Read it once more and cut every line the reader does not need.
