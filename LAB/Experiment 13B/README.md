# Experiment 13B: Authenticated REST API for User Management & Todo List (Express + Mongoose + JWT)

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 13B:** Building a Secure RESTful API with Express.js, Mongoose, Password Hashing (`bcryptjs`), and JWT Authentication (`jsonwebtoken`)

---

## 2. Objective

To design and implement a modular, production-style REST API using Express.js and Mongoose featuring environment configuration (`dotenv`), password hashing (`bcryptjs`), JSON Web Token (`JWT`) authentication middleware, and user-scoped CRUD operations for Todos.

---

## 3. Aim of the Experiment

To build a multi-file backend API (`server.js`, `config/db.js`, `models/`, `middleware/`, `routes/`) where users can register and log in securely using hashed passwords and JWTs, and perform protected Create, Read, Update, and Delete (CRUD) operations on their own Todo tasks.

---

## 4. Software and Technologies Required

- **Node.js** and **npm**
- **Express.js (`^4.19.2`)** – Modular routing and REST API server
- **Mongoose (`^8.3.1`)** – MongoDB ODM schemas, hooks, and relations (`ObjectId` ref)
- **bcryptjs (`^2.4.3`)** – Salted password hashing and verification
- **jsonwebtoken (`^9.0.2`)** – Signing and verifying JWT bearer tokens
- **dotenv (`^16.4.5`)** – Loading environment variables from `.env`
- **nodemon (`^3.1.0`)** – Development auto-reload (devDependency)
- **MongoDB** – Local MongoDB (`mongodb://localhost:27017/todoapp`) or MongoDB Atlas
- **Postman**, **Thunder Client**, or **`curl.exe`** – For testing protected API endpoints

---

## 5. Concepts Covered

- **Modular Express Architecture:** Separating `config/`, `models/`, `middleware/`, and `routes/`
- **Environment Variables:** Managing `MONGODB_URI`, `JWT_SECRET`, and `PORT` in `.env`
- **Mongoose Pre-Save Hooks & Instance Methods:** Hashing passwords before saving (`userSchema.pre('save')`) and validating passwords (`comparePassword`)
- **JWT Authentication:** Issuing 7-day tokens (`jwt.sign`) and verifying `Authorization: Bearer <token>` headers in `middleware/auth.js`
- **Relational Data Modeling in MongoDB:** Linking `Todo.user` to `User._id` via `mongoose.Schema.Types.ObjectId`
- **Protected User-Scoped CRUD:** Ensuring users can only read, update, or delete todos where `user: req.userId`

---

## 6. Complete Folder Structure

```text
Experiment 13B/
├── config/
│   └── db.js               # MongoDB connection helper using MONGODB_URI
├── middleware/
│   └── auth.js             # JWT verification middleware (sets req.userId)
├── models/
│   ├── Todo.js             # Todo schema (user ref, title, description, completed, priority, dueDate)
│   └── User.js             # User schema with bcrypt pre-save hash & comparePassword method
├── routes/
│   ├── auth.js             # POST /api/auth/register and POST /api/auth/login
│   └── todos.js            # Protected CRUD routes under /api/todos
├── node_modules/           # Installed npm packages
├── .env                    # Environment configuration (MONGODB_URI, JWT_SECRET, PORT)
├── package.json            # Scripts (start, dev) and dependencies
├── package-lock.json       # Locked dependency tree
├── server.js               # Express entry point mounting routes and connecting DB
└── README.md               # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`.env`**: Stores `MONGODB_URI=mongodb://localhost:27017/todoapp`, `JWT_SECRET`, and `PORT=3000`.
- **`package.json`**: Defines `"start": "node server.js"`, `"dev": "nodemon server.js"`, and dependencies (`bcryptjs`, `dotenv`, `express`, `jsonwebtoken`, `mongoose`, `nodemon`).
- **`config/db.js`**: Exports `connectDB()`, an async function that connects to `process.env.MONGODB_URI` and exits (`process.exit(1)`) on connection failure.
- **`models/User.js`**: Defines `username` (min 3 chars, unique), `email` (regex validated, lowercase, unique), `password` (min 6 chars), `timestamps: true`, a `pre('save')` hook to hash passwords with salt rounds `10`, and `comparePassword()`.
- **`models/Todo.js`**: Defines `user` (`ObjectId` referencing `'User'`), `title` (required, max 100 chars), `description` (max 500 chars), `completed` (`Boolean`, default `false`), `priority` (`'low' | 'medium' | 'high'`, default `'medium'`), `dueDate`, and `timestamps: true`.
- **`middleware/auth.js`**: Extracts the JWT from `Authorization: Bearer <token>`, verifies it with `process.env.JWT_SECRET`, attaches `req.userId = decoded.userId`, and returns `401` if missing or invalid.
- **`routes/auth.js`**:
  - `POST /api/auth/register`: Checks duplicate email/username, creates `User`, signs a `7d` JWT, and returns `201`.
  - `POST /api/auth/login`: Validates `email` and `password`, checks password with `comparePassword()`, and returns a `7d` JWT.
- **`routes/todos.js`**: Protects all routes with `auth` middleware and implements `GET /api/todos`, `GET /api/todos/:id`, `POST /api/todos`, `PUT /api/todos/:id`, and `DELETE /api/todos/:id`.
- **`server.js`**: Loads `dotenv`, calls `connectDB()`, applies `express.json()` and `express.urlencoded({ extended: true })`, mounts `/api/auth` and `/api/todos`, exposes `GET /`, and listens on `PORT`.

---

## 8. Step-by-Step Implementation

1. **Configure `.env` and `config/db.js`**: Set MongoDB connection string, JWT secret, and port, and write `connectDB()`.
2. **Create `User` and `Todo` Models**: Implement schema validation, bcrypt password hashing hook, and `ObjectId` relationship.
3. **Create Auth Middleware (`middleware/auth.js`)**: Parse `Authorization` header (`Bearer <token>`) and attach `req.userId`.
4. **Build Auth Routes (`routes/auth.js`)**: Implement `/register` and `/login` returning signed JWTs.
5. **Build Protected Todo Routes (`routes/todos.js`)**: Filter every query by `user: req.userId` so users only access their own tasks.
6. **Wire Application in `server.js`**: Connect database, register body-parsing middleware, mount route modules, and start listening.

---

## 9. Complete Commands to Run the Experiment

### Step 1: Ensure MongoDB is Running

```powershell
Get-Service -Name MongoDB* -ErrorAction SilentlyContinue
```

### Step 2: Install Dependencies & Start Server

```powershell
cd "LAB\Experiment 13B"
npm install
npm start
```

Or with auto-reload during development:

```powershell
npm run dev
```

### Step 3: Test Endpoints with `curl.exe` (PowerShell)

```powershell
# 1. Health check
curl.exe http://localhost:3000/

# 2. Register a new user
curl.exe -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"anant\",\"email\":\"anant@example.com\",\"password\":\"secret123\"}"

# 3. Login to get JWT token
curl.exe -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"anant@example.com\",\"password\":\"secret123\"}"

# 4. Create a Todo (replace <TOKEN> with the JWT from login/register)
curl.exe -X POST http://localhost:3000/api/todos -H "Content-Type: application/json" -H "Authorization: Bearer <TOKEN>" -d "{\"title\":\"Finish Backend Lab\",\"description\":\"Document Exp 13B\",\"priority\":\"high\"}"

# 5. Get all Todos for logged-in user
curl.exe http://localhost:3000/api/todos -H "Authorization: Bearer <TOKEN>"

# 6. Update a Todo (replace <TODO_ID> and <TOKEN>)
curl.exe -X PUT http://localhost:3000/api/todos/<TODO_ID> -H "Content-Type: application/json" -H "Authorization: Bearer <TOKEN>" -d "{\"completed\":true}"

# 7. Delete a Todo
curl.exe -X DELETE http://localhost:3000/api/todos/<TODO_ID> -H "Authorization: Bearer <TOKEN>"
```

---

## 10. Expected Output (with examples)

### Server Startup Output

```text
🚀 Server running on port 3000
MongoDB Connected: localhost
```

### Sample API JSON Responses

- `GET /`:
  ```json
  { "message": "API is running..." }
  ```
- `POST /api/auth/register` (`201 Created`):
  ```json
  {
    "message": "User registered successfully",
    "token": "<jwt-token>",
    "user": { "id": "...", "username": "anant", "email": "anant@example.com" }
  }
  ```
- `GET /api/todos` without `Authorization` header (`401 Unauthorized`):
  ```json
  { "message": "No token, authorization denied" }
  ```
- `GET /api/todos` with valid Bearer token (`200 OK`):
  ```json
  {
    "count": 1,
    "todos": [
      {
        "_id": "...",
        "user": "...",
        "title": "Finish Backend Lab",
        "completed": false,
        "priority": "high"
      }
    ]
  }
  ```

---

## 11. Practical Features and Functionality

- Secure password storage using `bcryptjs` salted hashing (passwords are never stored in plain text).
- Stateless authentication using signed JWTs expiring in 7 days.
- Strict ownership checks (`_id: req.params.id, user: req.userId`) preventing one user from viewing, editing, or deleting another user's todos.
- Schema-level validation on usernames, email format, password length, priority enum (`low`, `medium`, `high`), and title/description lengths.

---

## 12. Important Code Explanations

- **Password Hashing Hook (`models/User.js`)**:
  ```javascript
  userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  });
  ```
  Automatically hashes `password` only when created or modified, preventing double-hashing when other user fields change.
- **JWT Verification (`middleware/auth.js`)**:
  ```javascript
  const token = req.header('Authorization')?.replace('Bearer ', '');
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.userId = decoded.userId;
  ```
  Extracts and verifies the bearer token, making `req.userId` available to downstream todo route handlers.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `Error: connect ECONNREFUSED 127.0.0.1:27017` and process exits | Local MongoDB server is not running | Start MongoDB service or set a MongoDB Atlas URI in `.env` (`MONGODB_URI`) |
| `401 No token, authorization denied` | Missing `Authorization` header on `/api/todos` | Add header `Authorization: Bearer <your_jwt_token>` |
| `401 Token is not valid` | Malformed token, expired token, or `JWT_SECRET` changed | Log in again via `POST /api/auth/login` to get a fresh token |
| Validation error on register (`500 Server error`) | `username` `< 3` chars, invalid `email`, or `password` `< 6` chars | Provide valid `username`, `email`, and `password` (>= 6 characters) |
| Mongoose `useNewUrlParser` / `useUnifiedTopology` console warnings | Mongoose 8 deprecates those legacy connection options in `config/db.js` | Informational warning only; database connection still works |

---

## 14. Result / Conclusion

A secure, modular RESTful API for User Authentication and Todo Management was built with Express.js, Mongoose, `bcryptjs`, `jsonwebtoken`, and `dotenv`. All todo routes are protected by JWT middleware and scoped to the authenticated user.

---

## 15. Viva Questions with Answers

1. **Q: Why do we hash passwords with `bcryptjs` instead of encrypting or storing them as plain text?**  
   **A:** Hashing is a one-way cryptographic process (combined with a random salt per user), so even if the database is leaked, attackers cannot easily recover original passwords.

2. **Q: What is a JSON Web Token (JWT), and what are its three parts?**  
   **A:** A JWT is a compact, URL-safe token used for stateless authentication, consisting of three Base64Url-encoded parts separated by dots: **Header**, **Payload** (claims like `userId` and expiry), and **Signature**.

3. **Q: Why does `Todo` store `user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }`?**  
   **A:** It creates a relationship between each `Todo` document and its owning `User` document, allowing the API to filter tasks per user (`Todo.find({ user: req.userId })`).

4. **Q: Why do we check `if (!this.isModified('password')) return next();` in `userSchema.pre('save')`?**  
   **A:** Without this check, updating any non-password field (such as `email`) and calling `save()` would re-hash the already-hashed password, breaking future logins.

5. **Q: Why should `JWT_SECRET` be stored in `.env` rather than hardcoded in JavaScript files?**  
   **A:** Keeping secrets in `.env` keeps sensitive credentials out of source control (Git) and allows different secrets for development, testing, and production environments.
