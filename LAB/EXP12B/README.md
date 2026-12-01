# Experiment 12B: Cookies and Session Management in Express.js

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 12B:** State Management in Express.js Using HTTP Cookies (`cookie-parser`) and Server-Side Sessions (`express-session`)

---

## 2. Objective

To understand how stateless HTTP applications maintain user state across requests using client-side cookies and server-side sessions in Express.js.

---

## 3. Aim of the Experiment

To implement three Express.js programs (`cookie-example.js`, `session-example.js`, and `server.js`) demonstrating cookie creation/retrieval/deletion, session visit counting and destruction, and a complete session-based login/logout workflow.

---

## 4. Software and Technologies Required

- **Node.js** – JavaScript runtime
- **npm** – Package manager
- **Express.js (`^5.2.1`)** – Web application framework
- **cookie-parser (`^1.4.7`)** – Middleware to parse incoming `Cookie` headers into `req.cookies`
- **express-session (`^1.19.0`)** – Session middleware for storing per-user session state on the server
- **Web Browser** (Google Chrome / Edge / Firefox with DevTools -> Application -> Cookies)

---

## 5. Concepts Covered

- **Stateless HTTP vs. Stateful Sessions:** Maintaining user identity across multiple HTTP requests
- **HTTP Cookies (`cookie-parser`):** Setting cookies (`res.cookie()`), configuring `maxAge` and `httpOnly`, reading `req.cookies`, and clearing cookies (`res.clearCookie()`)
- **Server-Side Sessions (`express-session`):** Signing session IDs with `secret`, managing `resave` and `saveUninitialized`, storing data in `req.session`, and destroying sessions with `req.session.destroy()`
- **Session-Based Authentication Flow:** HTML login form (`POST /login`), authenticated home greeting (`GET /`), and logout cleanup (`GET /logout`)

---

## 6. Complete Folder Structure

```text
EXP12B/
├── node_modules/               # Installed npm packages
├── source/
│   ├── cookie-example.js       # Standalone demo for setting, reading, and deleting cookies
│   ├── server.js               # Combined session + cookie login/logout application
│   └── session-example.js      # Standalone demo for session visit counter & destruction
├── package.json                # Project configuration and dependencies
├── package-lock.json           # Locked dependency versions
└── README.md                   # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`package.json`**: Defines CommonJS module type and declares `cookie-parser`, `express`, and `express-session` as dependencies.
- **`source/cookie-example.js`**: Starts an Express server on port `3000` with `cookieParser()` and exposes `/set-cookie` (sets `username=JohnDoe` for 15 minutes), `/get-cookie` (reads `req.cookies['username']`), and `/delete-cookie` (clears `username`).
- **`source/session-example.js`**: Starts an Express server on port `3000` with `express-session` and exposes `/` (tracks `req.session.views` across refreshes) and `/destroy` (calls `req.session.destroy()`).
- **`source/server.js`**: Combines `cookieParser()`, `express.urlencoded({ extended: true })`, and `express-session` (`cookie: { maxAge: 60000 }`) to implement a login form at `/`, credential storage (`req.session.username`) plus an `httpOnly` `theme=dark` cookie on `POST /login`, and full session + `connect.sid` cookie cleanup on `GET /logout`.

---

## 8. Step-by-Step Implementation

1. **Install Required Packages**: Ensure `express`, `cookie-parser`, and `express-session` are installed in `EXP12B/`.
2. **Implement Cookie Demo (`source/cookie-example.js`)**:
   - Register `app.use(cookieParser())`.
   - Add `/set-cookie`, `/get-cookie`, and `/delete-cookie` routes.
3. **Implement Session Counter Demo (`source/session-example.js`)**:
   - Configure `app.use(session({ secret: 'mysecretkey', resave: false, saveUninitialized: true }))`.
   - Increment `req.session.views` on `/` and destroy session on `/destroy`.
4. **Implement Combined Login/Logout Server (`source/server.js`)**:
   - Configure `cookieParser()`, `express.urlencoded({ extended: true })`, and `session(...)` with a 60-second cookie `maxAge`.
   - Render a login form on `GET /` when `req.session.username` is absent, or a welcome message with a `/logout` link when present.
   - Handle `POST /login` to save `username` in session, set an `httpOnly` `theme` cookie, and redirect to `/`.
   - Handle `GET /logout` to destroy the session, clear `connect.sid`, and redirect to `/`.

---

## 9. Complete Commands to Run the Experiment

> **Note:** All three files listen on **port `3000`**. Run only **one** script at a time and press `Ctrl + C` before starting the next one.

```powershell
cd "LAB\EXP12B"
```

### Install Dependencies (if needed)

```powershell
npm install
```

### 1. Run the Cookie Example

```powershell
node source/cookie-example.js
```

Test in browser:
- `http://localhost:3000/set-cookie`
- `http://localhost:3000/get-cookie`
- `http://localhost:3000/delete-cookie`

### 2. Run the Session Example

```powershell
node source/session-example.js
```

Test in browser:
- `http://localhost:3000/` (refresh multiple times)
- `http://localhost:3000/destroy`

### 3. Run the Combined Login/Logout Server

```powershell
node source/server.js
```

Test in browser:
- Visit `http://localhost:3000/`, enter a username (e.g., `Anant`), click **Login**, refresh the page, then click **Logout**.

---

## 10. Expected Output (with examples)

### `source/cookie-example.js`

- Terminal: `Server running on http://localhost:3000`
- `GET /set-cookie` -> `Cookie has been set`
- `GET /get-cookie` -> `Cookie Retrieved: JohnDoe` (or `Cookie Retrieved: undefined` after deletion)
- `GET /delete-cookie` -> `Cookie deleted`

### `source/session-example.js`

- Terminal: `Server started on http://localhost:3000`
- First visit to `/` -> `Welcome to the session demo. Refresh to count visits.`
- Second visit to `/` -> `Welcome back! You visited 2 times.`
- `GET /destroy` -> `Session destroyed`

### `source/server.js`

- Terminal: `Server running at http://localhost:3000`
- Before login (`GET /`): Displays a form with a username input and **Login** button.
- After login (`GET /`): Displays `Welcome back, Anant! Logout` (and sets `connect.sid` + `theme=dark` cookies; session expires after 60 seconds of `maxAge`).
- After clicking **Logout**: Redirects back to the login form and clears `connect.sid`.

---

## 11. Practical Features and Functionality

- Demonstrates browser-stored cookies with expiration (`maxAge`) and XSS protection (`httpOnly: true` on `theme` cookie in `server.js`).
- Demonstrates server-side state persistence across page reloads via `express-session`.
- Implements full session lifecycle: creation, reading, updating, expiration (`60000 ms`), and explicit destruction on logout.

---

## 12. Important Code Explanations

- **Setting an `httpOnly` Cookie (`source/server.js`)**:
  ```javascript
  res.cookie('theme', 'dark', { maxAge: 900000, httpOnly: true });
  ```
  Stores `theme=dark` in the browser for 15 minutes (`900000 ms`). `httpOnly: true` prevents client-side JavaScript (`document.cookie`) from accessing it.
- **Destroying Session & Clearing Session Cookie (`source/server.js`)**:
  ```javascript
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
  ```
  Deletes the session data on the server and instructs the browser to remove the `connect.sid` cookie before redirecting to `/`.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `EADDRINUSE: address already in use :::3000` | Another script (`cookie-example.js` / `session-example.js` / `server.js`) is still running on port 3000 | Stop the running terminal process with `Ctrl + C` before starting the next script |
| `Cookie Retrieved: undefined` on `/get-cookie` | `/set-cookie` was not visited first, or `/delete-cookie` was already called | Visit `http://localhost:3000/set-cookie` first, then `/get-cookie` |
| Session resets unexpectedly in `server.js` | `cookie: { maxAge: 60000 }` expired after 1 minute, or the Node server restarted (in-memory store) | Log in again via the form; default `MemoryStore` clears when Node restarts |
| `theme` cookie not visible in `document.cookie` | `httpOnly: true` intentionally hides it from JavaScript | View it under Browser DevTools -> **Application** -> **Cookies** |

---

## 14. Result / Conclusion

The Express.js cookie and session management programs were implemented successfully. We learned how `cookie-parser` manages client-side cookies and how `express-session` maintains secure, stateful user sessions across HTTP requests.

---

## 15. Viva Questions with Answers

1. **Q: What is the main difference between Cookies and Sessions?**  
   **A:** Cookies store data directly on the client's browser (sent with every matching HTTP request), whereas Sessions store user data on the server and only send a signed Session ID (`connect.sid`) in a cookie to the client.

2. **Q: What does the `httpOnly: true` flag do when setting a cookie?**  
   **A:** It blocks client-side JavaScript (such as `document.cookie`) from reading or modifying the cookie, helping protect sensitive cookies against Cross-Site Scripting (XSS) attacks.

3. **Q: What is the purpose of `secret` in `express-session`?**  
   **A:** The `secret` string is used to cryptographically sign the session ID cookie (`connect.sid`) so the server can detect if a client tampered with the cookie value.

4. **Q: Why should `res.clearCookie('connect.sid')` be called alongside `req.session.destroy()`?**  
   **A:** `req.session.destroy()` removes the session state on the server, while `res.clearCookie('connect.sid')` tells the browser to delete the stale session identifier cookie from client storage.

5. **Q: What happens if you restart the Node.js server while using the default `express-session` configuration?**  
   **A:** By default, `express-session` uses an in-memory `MemoryStore`, so all active sessions are lost when the server restarts. Production apps use external stores like Redis or MongoDB (`connect-mongo`).
