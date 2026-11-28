# Badge labels

Source-only DeployFlow pilot for compiled TypeScript and a standalone bearer token. This program is outside the 20 main-study cases.

Run `npm ci`, `npm test`, `npm run build`, and `npm start`. Use Node 22–25. The built entry point is `dist/server.js`.

Supply `API_TOKEN` as a runtime variable. The app binds to all interfaces at port 3215, with an optional `PORT` override. Both `/health/live` and `/health/ready` are public health probes. `GET /badge/{label}` requires `Authorization: Bearer <token>` and returns the normalized badge label and its length.
