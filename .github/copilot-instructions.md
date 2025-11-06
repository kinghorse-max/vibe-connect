## Entertainment Platform — Copilot / AI agent instructions

Be concise and operate on the codebase directly. This file captures the explicit, discoverable patterns and developer flows an AI assistant needs to be productive here.

- Project structure: two primary services:
  - backend/ — Node.js + Express API (entry: `backend/server.js`). Routes live in `backend/routes/*.js`, logic in `backend/controllers/*.js`, schemas in `backend/models/*.js`.
  - web/ — React (Vite) frontend (entry: `web/src/main.jsx`). API wrappers: `web/src/lib/api.js` and `web/src/lib/adminApi.js`.

- How to run (local development):
  - Backend: cd into `backend/` and use `npm install` then `npm run dev` (nodemon) or `npm start` for production.
  - Frontend: cd into `web/` and use `npm install` then `npm run dev` (Vite).
  - Env: backend expects a `.env` (see `backend/README.md`). Key env names: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRE`, and Cloudinary credentials for uploads.

- Architecture notes (big picture):
  - Single backend process provides REST APIs and Socket.io real-time channels. `server.js` attaches Socket.io to the HTTP server and uses `app.set('io', io)` so controllers/routes can access `io` via `req.app.get('io')` or `app.get('io')`.
  - The `User` model doubles as both regular users and service providers (“subjects”). Look for `userType`/`subjectType` fields in `backend/controllers/authController.js` for validation flow.
  - Routes are organized by feature: `auth`, `users`, `subjects`, `posts`, `bookings`, `messages`, `reviews`, `admin`.

- Conventions and patterns to follow when editing or contributing code:
  - Controllers consistently return JSON with a `success` boolean and either `message`, `errors`, or `user`/`token` payloads (see `backend/controllers/authController.js`). Mirror this in API clients.
  - Validation uses `express-validator` in route definitions (see `backend/routes/*.js`) — maintain that pattern for new endpoints.
  - Authentication middleware is `middleware/auth.js` providing `protect` and role checks like `isSubject` and `isAdmin`. Apply these to routes as appropriate.
  - Socket events used by backend: `join_chat`, `send_message`, `typing`. The frontend uses `socket.io-client` (see `web` dependencies).
  - File uploads use `multer` server-side and Cloudinary for storage (see `backend/package.json` and README). Keep Cloudinary credentials in `.env`.

- Frontend specifics:
  - API clients live in `web/src/lib/api.js`. Use these functions rather than crafting raw URLs. Example: `postsApi.create(data)` posts to `/api/posts`.
  - The frontend reads the API base URL from `import.meta.env.VITE_API_URL` (set in `.env` in the project root or Vite env files).
  - Global state for auth uses `web/src/store/authStore.js` (Zustand). Update that store on login/logout flows.

- Developer workflows & debugging tips:
  - Health check: GET `/api/health` on the backend.
  - If working with real-time features, run backend and frontend simultaneously and point the frontend's `VITE_API_URL` at the backend (e.g., `http://localhost:5000/api`).
  - The backend logs network and local URLs at startup (see `backend/server.js`) — note server binds to `0.0.0.0` and logs example LAN IPs.
  - Tests: backend has a `test` script using Jest but there are no tests in the repo by default — run `npm test` only after adding tests.

- Integration points & external dependencies to be aware of:
  - MongoDB (local or Atlas) via `MONGODB_URI`.
  - Cloudinary for image uploads (credentials via env).
  - Socket.io (backend) and socket.io-client (frontend) for chat/notifications.

- Small, specific examples you can use in PRs or code edits:
  - To add a protected route: create `backend/routes/feature.js`, import `protect` from `middleware/auth`, add validators with `express-validator`, and implement logic in `backend/controllers/featureController.js`.
  - To emit a socket notification from a controller: const io = req.app.get('io'); io.to(roomId).emit('event_name', payload);

- What NOT to change without extra review:
  - The `User` schema shape (it doubles for two roles) — changing field names may break many controllers and the frontend.
  - The API route paths under `/api/*` — frontend expects those exact endpoints via `web/src/lib/api.js`.

If any part of this is unclear or you want me to expand examples (e.g., step-by-step for adding a new resource with routes/controllers/frontend calls), tell me which area and I will iterate.
