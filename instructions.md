# Deploy Instructions

## Build & Start

```bash
npm install && npm run build && npm start
```

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `DATABASE_PATH` | No | `./data/restaurants.db` | Path for the SQLite database file |
| `PORT` | Auto | `3000` | Set automatically by Railway |

## Notes

- **No external dependencies.** Uses SQLite stored on Railway's ephemeral disk.
- The `data/` directory is created automatically on first run.
- The app is built with `output: 'standalone'` for a smaller container footprint.
- Railway sets `PORT` automatically — Next.js respects it natively.
- Data is ephemeral (resets on redeploy). For persistence across deploys, set `DATABASE_PATH` to a mounted volume path if available.
