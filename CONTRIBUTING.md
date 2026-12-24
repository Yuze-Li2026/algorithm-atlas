# Contributing to DivCon (`algorithm-atlas`)

## Adding or Editing Topics

1. Edit `catalog.txt` (following the `id|name|keywords|references|problems` format).
2. If adding a new topic, add its `[x, y, angle]` leaf coordinate to `tree-layout.json`.
3. Rebuild data, note templates, and Service Worker SHA-256 integrity hashes:

```bash
node build.mjs
node offline.mjs out
```

4. Commit `catalog.txt`, `tree-layout.json`, new `notes/` files, and updated `docs/data.js` & `docs/sw.js`.
