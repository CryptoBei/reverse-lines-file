# reverse-lines-file

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/CryptoBei/reverse-lines-file/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/CryptoBei/reverse-lines-file/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverse the lines of a file, byte for byte. Only LF (0x0A) ends a line; every other byte — CR, NUL, a byte-order mark, multibyte UTF-8 — is preserved exactly, because the file is handled as a Buffer and never decoded as text. A trailing LF ends the last line (no extra empty line follows it), a final line without an LF still counts and gains one in the output, and an empty input produces an empty output. Line starts are collected in one pass into a growing Uint32Array, then copied in reverse into a single output Buffer written once, so 1,000,000 lines and 10,000,000 bytes run in well under a second.

With a path argument the result goes to standard output; with no argument it reads the only `/input/<id>.in` and writes `/output/<id>.out`, as the make.fun grader runs it.

## Run it

```sh
node main.ts <file>
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
