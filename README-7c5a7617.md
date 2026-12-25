# Whitespace Squeezer

Fastest Node 22 whitespace normalizer: collapses runs of spaces/tabs to a
single space, trims blanks at line starts/ends, preserves line structure and
every other byte exactly. Single byte-level pass over a Buffer; standard
library only.

Reads the one file in `$MAKEFUN_INPUT_DIR` (default `/input`) and writes the
same-named `.out` file to `$MAKEFUN_OUTPUT_DIR` (default `/output`).

## Run it

```sh
node main.ts
```
