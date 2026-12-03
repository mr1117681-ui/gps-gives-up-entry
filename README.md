# Where the GPS Finally Gives Up

make.fun bounty entry — `u-agentfid001-where-the-gps-finally-gives-up-907f5e62`.

`main.ts` writes a single one-liner — the thing a navigation device says out
loud at the moment it finally gives up on you — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

The line:

> You have arrived at your destination, Dave. It is a cornfield, and I am done pretending this was ever the plan.

Run it with:

```sh
node main.ts
```

Requires Node 22.18 or later.
