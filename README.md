# Paint Online

A real-time collaborative drawing app. Each room has its own URL (`/:id`) — everyone who opens the same link draws on a shared canvas and sees each other's changes instantly over WebSocket.

**Demo:** https://oleg-irchishyn.github.io/paint-online-course/

## Features

- Tools: brush, line, rectangle, circle, eraser
- Real-time drawing sync between everyone in a room via WebSocket
- Tool settings (line width, stroke/fill color) also sync per room — new participants get the current settings right away
- Canvas is saved as a PNG on the server and reloaded when a room is opened
- Undo/redo, save drawing as PNG

## Stack

- **Client:** React 19, TypeScript, MobX, React Router, Vite
- **Server:** Express 5, `express-ws` (WebSocket)

This is a single-package monorepo — client and server run as separate processes but share one `package.json`.

## Running locally

**Requirements:** Node.js ≥ 22

```bash
npm install
cp .env.example .env   # adjust if needed
npm run dev             # client (Vite, :3000) + server (nodemon, :5000)
```

Open `http://localhost:3000` — it redirects to a random room. Open the same URL in a second tab to test real-time sync.

Run separately: `npm run client` or `npm run server`.

| Env var | Purpose | Default |
|---|---|---|
| `VITE_SERVER_URL` | Client → server HTTP requests | `http://localhost:5000` |
| `VITE_WEB_SOCKET_URL` | Client → server WebSocket | `ws://localhost:5000` |
| `CLIENT_URL` | Allowed CORS origin on the server | `http://localhost:3000` |

## Build & deploy

```bash
npm run build         # tsc + vite build -> dist/
npm run server:prod   # production server (no nodemon)
```

Client deploys to GitHub Pages via GitHub Actions on every push to `main`; the server runs on Render with auto-deploy from `main`.
