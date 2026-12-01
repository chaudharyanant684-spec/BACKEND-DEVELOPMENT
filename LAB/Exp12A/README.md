# Experiment 12A: Node.js, Express.js Routing, Parameters, and EJS Templating

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 12A:** Introduction to Node.js, Express.js Server Setup, Route/Query Parameters, POST Request Handling, and EJS Dynamic Templates

---

## 2. Objective

To learn server-side JavaScript execution with Node.js, build a web server using Express.js, handle different HTTP response formats, extract route and query parameters, process POST request bodies, and render dynamic HTML pages using the EJS template engine.

---

## 3. Aim of the Experiment

To develop a Node.js and Express.js application (`nodejs-express-lab`) featuring REST-like GET/POST endpoints, an arithmetic calculator query endpoint, and server-side rendered views using EJS templates (`home.ejs`, `users.ejs`, and `profile.ejs`).

---

## 4. Software and Technologies Required

- **Node.js** – Server-side JavaScript runtime
- **npm** – Node Package Manager
- **Express.js (`^4.18.2`)** – Web framework for Node.js
- **EJS (`^3.1.9`)** – Embedded JavaScript templating engine
- **Nodemon (`^3.0.1`)** – Development auto-restart tool (devDependency)
- **Visual Studio Code** and **Web Browser** / **Postman** / **curl** (for testing POST routes)

---

## 5. Concepts Covered

- **Standalone Node.js Script Execution:** Using ES6 template literals and `Array.prototype.reduce()` in `script.js`
- **Express Application Setup & Middleware:** `express.json()` and `express.urlencoded({ extended: true })`
- **Response Types & Status Codes:** Plain text (`res.send`), HTML (`res.send`), JSON (`res.json`), and custom HTTP status codes (`res.status(201)`)
- **Route Parameters (`req.params`):** Dynamic URL segments like `/user/:id` and `/product/:category/:id`
- **Query Parameters (`req.query`):** Filtering/pagination (`/search`) and arithmetic operations (`/calculate`)
- **POST Request Handling (`req.body`):** Processing registration and simulated login credentials with `401 Unauthorized` fallback
- **Server-Side Rendering (SSR) with EJS:** Configuring `app.set('view engine', 'ejs')`, passing data objects, looping with `<% users.forEach(...) %>`, and conditional rendering (`<% if (...) %>`)

---

## 6. Complete Folder Structure

```text
Exp12A/
├── nodejs-express-lab/
│   ├── node_modules/        # Installed npm dependencies
│   ├── views/
│   │   ├── home.ejs         # Dynamic welcome page with current server time
│   │   ├── profile.ejs      # User profile card template
│   │   └── users.ejs        # Tabular users list with empty-state check
│   ├── app.js               # Main Express server and all route definitions
│   ├── package.json         # Project metadata, scripts, and dependencies
│   ├── package-lock.json    # Locked dependency tree
│   └── script.js            # Standalone Node.js basics script
└── README.md                # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`nodejs-express-lab/script.js`**: A standalone Node.js script that logs a greeting, demonstrates template literals, and computes the sum of `[1, 2, 3, 4, 5]` (`15`) using `reduce()`.
- **`nodejs-express-lab/package.json`**: Configures `"start": "node app.js"`, `"dev": "nodemon app.js"`, runtime dependencies (`express`, `ejs`), and devDependency (`nodemon`).
- **`nodejs-express-lab/app.js`**: Initializes Express on port `3000`, configures JSON/URL-encoded body parsers and EJS (`./views`), defines 14 routes across basic responses, route params, query params, POST routes, and EJS views, and logs all endpoints on startup.
- **`nodejs-express-lab/views/home.ejs`**: Renders `title`, `heading`, `message`, and live server timestamp (`new Date().toLocaleString()`).
- **`nodejs-express-lab/views/users.ejs`**: Iterates over the `users` array to render an HTML table (`ID`, `Name`, `Email`) and shows `"No users found."` if empty.
- **`nodejs-express-lab/views/profile.ejs`**: Renders a styled profile card displaying `user.name`, `user.email`, `user.age`, and `user.city`.

---

## 8. Step-by-Step Implementation

1. **Initialize Project**: Navigate into `nodejs-express-lab` (already initialized with `package.json`, `express`, `ejs`, and `nodemon`).
2. **Create Standalone Node Script (`script.js`)**: Write basic console output and array `reduce()` summation.
3. **Configure Express Server (`app.js`)**:
   - Import `express`, create `app`, and set `PORT = 3000`.
   - Register `express.json()` and `express.urlencoded({ extended: true })` middleware.
   - Set `view engine` to `ejs` and `views` directory to `./views`.
4. **Add Basic, Parameter, and Query Routes**:
   - Implement `/`, `/text`, `/html`, `/json`, `/status`, `/user/:id`, `/product/:category/:id`, `/search`, and `/calculate`.
5. **Add POST Routes**:
   - Implement `/register` to echo registered user info and `/login` to validate against `test@example.com` / `password123`.
6. **Create EJS Templates and View Routes**:
   - Build `home.ejs`, `users.ejs`, and `profile.ejs` inside `views/`, and wire `/home`, `/users`, and `/profile/:id` with `res.render()`.

---

## 9. Complete Commands to Run the Experiment

Navigate into the project directory first:

```powershell
cd "LAB\Exp12A\nodejs-express-lab"
```

### 1. Install Dependencies (if `node_modules` is missing)

```powershell
npm install
```

### 2. Run the Standalone Node.js Script

```powershell
node script.js
```

### 3. Start the Express Server

```powershell
npm start
```

Or in development mode (auto-restarts on file edits):

```powershell
npm run dev
```

### 4. Test Endpoints (in Browser or a second PowerShell terminal)

```powershell
# Basic GET routes
curl.exe http://localhost:3000/
curl.exe http://localhost:3000/json
curl.exe http://localhost:3000/user/42
curl.exe http://localhost:3000/product/electronics/101
curl.exe "http://localhost:3000/search?q=express&page=2&limit=5"
curl.exe "http://localhost:3000/calculate?num1=10&num2=5&operation=add"

# POST routes
curl.exe -X POST http://localhost:3000/register -H "Content-Type: application/json" -d "{\"username\":\"anant\",\"email\":\"anant@example.com\",\"password\":\"123456\"}"
curl.exe -X POST http://localhost:3000/login -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

Open EJS pages in your browser:
- `http://localhost:3000/home`
- `http://localhost:3000/users`
- `http://localhost:3000/profile/1`

---

## 10. Expected Output (with examples)

### `node script.js` Output

```text
Hello from Node.js!
Welcome Student to Backend Development
Sum of numbers: 15
```

### `npm start` Terminal Output

```text
Server running on http://localhost:3000
Available endpoints:
GET  /
GET  /text
GET  /html
GET  /json
GET  /status
GET  /user/:id
GET  /product/:category/:id
GET  /search?q=term&page=1&limit=10
GET  /calculate?num1=10&num2=5&operation=add
POST /register
POST /login
GET  /home
GET  /users
GET  /profile/:id
```

### Sample Endpoint Responses

- `GET /calculate?num1=10&num2=5&operation=add`:
  ```json
  { "num1": 10, "num2": 5, "operation": "add", "result": 15 }
  ```
- `POST /login` with valid credentials:
  ```json
  { "success": true, "message": "Login successful", "token": "sample-jwt-token" }
  ```
- `GET /users`: Renders an HTML table listing John Doe, Jane Smith, and Bob Johnson.

---

## 11. Practical Features and Functionality

- Supports plain text, HTML, JSON, custom HTTP status codes (`201`, `401`), and EJS-rendered HTML pages from a single Express app.
- Parses both JSON payloads and HTML form URL-encoded payloads.
- Implements dynamic arithmetic calculation with division-by-zero handling.
- Demonstrates dynamic loops (`forEach`) and conditional UI rendering inside EJS templates.

---

## 12. Important Code Explanations

- **Calculator Query Handling (`/calculate`)**:
  ```javascript
  const { num1, num2, operation } = req.query;
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);
  ```
  Converts URL query strings into floating-point numbers before evaluating `add`, `subtract`, `multiply`, or `divide` (checking `n2 !== 0`).
- **EJS View Configuration**:
  ```javascript
  app.set('view engine', 'ejs');
  app.set('views', './views');
  ```
  Tells Express to look for `.ejs` template files in `./views` when `res.render('templateName', data)` is called.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `Cannot find module 'express'` | Running `node app.js` from `Exp12A/` instead of `Exp12A/nodejs-express-lab/`, or dependencies not installed | `cd nodejs-express-lab` and run `npm install` |
| `Error: Failed to lookup view "home"` | Server started outside `nodejs-express-lab/` so `./views` relative path fails | Always start `app.js` from inside `LAB\Exp12A\nodejs-express-lab` |
| `EADDRINUSE: address already in use :::3000` | Another process is already listening on port `3000` | Stop the other server (`Ctrl + C`) before starting this one |
| `req.body` is `undefined` on `POST` requests | Missing `Content-Type: application/json` header when sending JSON | Send `-H "Content-Type: application/json"` in `curl` or select **raw -> JSON** in Postman |

---

## 14. Result / Conclusion

The Node.js, Express.js, and EJS application was successfully implemented. It demonstrates basic Node.js scripting, Express routing, URL and query parameter parsing, POST body handling, and dynamic HTML rendering using EJS views.

---

## 15. Viva Questions with Answers

1. **Q: What is the difference between `req.params` and `req.query` in Express.js?**  
   **A:** `req.params` captures named route segments defined in the URL path (e.g., `/user/:id`), whereas `req.query` captures key-value pairs after the `?` in the URL (e.g., `/search?q=node&page=1`).

2. **Q: Why do we need `app.use(express.json())` and `app.use(express.urlencoded({ extended: true }))`?**  
   **A:** Express does not parse incoming request bodies by default. These built-in middlewares parse JSON and HTML form payloads and populate `req.body`.

3. **Q: What is the difference between `<%= %>` and `<% %>` tags in EJS?**  
   **A:** `<%= %>` evaluates a JavaScript expression and outputs its HTML-escaped value into the page, while `<% %>` executes JavaScript control flow (like `forEach` or `if`) without printing anything directly.

4. **Q: Why does `/login` return `res.status(401)` when credentials do not match?**  
   **A:** HTTP status `401 Unauthorized` semantically informs the client that authentication failed due to invalid credentials, instead of returning `200 OK`.

5. **Q: What is the difference between `npm start` and `npm run dev` in `package.json`?**  
   **A:** `npm start` runs `node app.js` once, requiring a manual restart after code edits; `npm run dev` runs `nodemon app.js`, which watches files and automatically restarts the server on changes.
