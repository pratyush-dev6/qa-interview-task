# QA Interview Task

A mini Nest.js API and a Playwright test suite. You will work in the `e2e/` folder during your interview.

## Prerequisites

- **Node.js 20+** (`node --version` to check)
- **git**

## Setup (target: under 5 minutes)

```bash
# 1. Clone
git clone <repo-url>
cd qa-interview-task

# 2. Install dependencies for both workspaces
npm install

# 3. Install the Playwright browser (one-time, ~90 sec)
npm run install:browser
```

## Running the project

You will need **two terminals** open during the interview.

**Terminal 1 — Start the API:**
```bash
npm run api
```
The API listens on `http://localhost:3001`.

Verify in a third terminal or your browser:
```bash
curl http://localhost:3001/health
# → {"status":"ok","timestamp":"..."}
```

**Terminal 2 — Run the existing Playwright test:**
```bash
npm run test:e2e
```
The existing test should pass — it logs in at saucedemo.com.

## API endpoints (reference)

| Method | Path | Body | Response |
|---|---|---|---|
| `GET` | `/health` | — | `{ status, timestamp }` |
| `POST` | `/users/seed` | `{ email, password }` | `{ id, email, createdAt }` |
| `DELETE` | `/users/cleanup/:id` | — | `{ success: true, deletedId }` |
| `GET` | `/users` | — | `User[]` |

Quick smoke test:
```bash
# Seed a user
curl -X POST http://localhost:3001/users/seed \
  -H 'Content-Type: application/json' \
  -d '{"email":"test@example.com","password":"password123"}'

# Cleanup (use the id returned above)
curl -X DELETE http://localhost:3001/users/cleanup/<id>
```

## Your task

Your interviewer will give you the full brief at the start of the round. Until then, just verify your setup works:

- [x] API responds at `http://localhost:3001/health`
- [x] Existing Playwright test passes

Read the comment block at the top of `e2e/login.spec.js` for context on what you will be doing.

## AI tools

You may use **any** AI tool (Claude, ChatGPT, Cursor, Copilot). You will be evaluated on **how** you work with AI, not on whether you use it. Talk through your prompts and your thinking as you go.

## Troubleshooting

- **Port 3001 already in use:** find and kill the old process — `lsof -i :3001` then `kill <pid>` (Linux/macOS) or use Task Manager (Windows).
- **`npm install` errors:** confirm Node 20+ with `node --version`. Delete `node_modules/` and retry if needed.
- **Playwright browser missing:** run `npm run install:browser`.

If anything is broken on clone, tell your interviewer immediately. **You will not be penalized for setup issues** — we will switch to a backup plan.
