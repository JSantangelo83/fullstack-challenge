---
inject: true
eof_last: false
to: src/app/typeorm-adapters.module.ts
before: "// hygen:exports"
skip_if: "^\\s+<%= PascalPlural %>Repository,$"
---
    <%= PascalPlural %>Repository,
