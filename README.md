# Task Management API

A dependency-free Node.js REST API. Requires Node 18+.

Run `node server.js`. Base URL: http://localhost:3000.

- GET /tasks — list
- POST /tasks — JSON body `{"title":"Study Java"}`
- PATCH /tasks/1 — complete
- DELETE /tasks/1 — remove

Use Postman or curl to exercise the endpoints. In-memory data resets on restart; no authentication or production deployment. Runtime testing pending.
