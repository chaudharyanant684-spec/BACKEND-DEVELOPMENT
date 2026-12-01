# Experiment 13A: Express.js and Mongoose User Management System

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 13A:** MongoDB Integration with Express.js and Mongoose (User Registration, Login, and User Listing)

---

## 2. Objective

To connect a Node.js and Express.js application to a MongoDB database using Mongoose ODM, define a schema and model with validation constraints, and perform database create and read operations through HTML forms.

---

## 3. Aim of the Experiment

To develop a User Management System (`server.js`) using Express.js and Mongoose that connects to MongoDB (`userdb`), registers new users (`POST /signup`), authenticates existing users (`POST /login`), and lists all registered users (`GET /users`).

---

## 4. Software and Technologies Required

- **Node.js** – Server-side JavaScript runtime
- **Express.js (`^4.19.2`)** – Web framework and routing
- **Mongoose (`^8.3.1`)** – MongoDB Object Data Modeling (ODM) library
- **MongoDB** – Local MongoDB Server (`mongodb://localhost:27017/userdb`) or MongoDB Atlas
- **Web Browser** (Google Chrome / Edge / Firefox)

---

## 5. Concepts Covered

- **MongoDB Connection:** Connecting asynchronously via `mongoose.connect(DB_URL)` with `.then()` / `.catch()`
- **Mongoose Schema & Model:** Defining field types (`String`, `Date`), `required`, `unique`, and `default: Date.now`, and compiling `mongoose.model('User', userSchema)`
- **HTML Form Submission with Express:** Parsing `application/x-www-form-urlencoded` bodies via `express.urlencoded({ extended: true })`
- **Database CRUD Operations (Create & Read):** `new User({...}).save()`, `User.findOne({ username })`, and `User.find()`
- **Error Handling:** Catching MongoDB duplicate key errors (`error.code === 11000`) for unique `username` and `email` fields

---

## 6. Complete Folder Structure

```text
Experiment 13A/
├── node_modules/        # Installed npm dependencies
├── package.json         # Project metadata, start script, and dependencies
├── package-lock.json    # Locked dependency tree
├── server.js            # Express app, Mongoose User schema/model, and HTML routes
└── README.md            # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`package.json`**: Configures `"start": "node server.js"` and lists `express` and `mongoose` as dependencies.
- **`server.js`**:
  - Connects to `mongodb://localhost:27017/userdb` using Mongoose.
  - Defines `userSchema` (`username`, `email`, `password`, `createdAt`) and creates the `User` model.
  - Serves an HTML interface on `GET /` with three sections: **Register New User**, **Login**, and **View All Users**.
  - Implements `POST /signup` (creates and saves a `User` document, handling duplicate errors), `POST /login` (looks up user by `username` and checks `password`), and `GET /users` (fetches all users and renders an HTML `<ul>`).

---

## 8. Step-by-Step Implementation

1. **Install Dependencies**: Ensure `express` and `mongoose` are installed.
2. **Start MongoDB Service**: Make sure local MongoDB is running on `localhost:27017` (or update `DB_URL` in `server.js` with a MongoDB Atlas URI).
3. **Connect Mongoose (`server.js`)**: Call `mongoose.connect(DB_URL)` and log connection status.
4. **Define `userSchema` & `User` Model**: Set `username` and `email` as `required: true, unique: true`, `password` as `required: true`, and `createdAt` with `default: Date.now`.
5. **Create Home UI Route (`GET /`)**: Return an HTML page containing `/signup`, `/login`, and `/users` forms.
6. **Implement Signup, Login, and Users Routes**:
   - `POST /signup`: Instantiate `new User({ username, email, password })`, call `await newUser.save()`, and catch `error.code === 11000`.
   - `POST /login`: Query `await User.findOne({ username })`, verify existence and password match, and respond with user details.
   - `GET /users`: Query `await User.find()` and render all registered users or a `"No users registered yet"` message.

---

## 9. Complete Commands to Run the Experiment

### Step 1: Ensure MongoDB is Running

Check if MongoDB service is running on Windows (if using local MongoDB):

```powershell
Get-Service -Name MongoDB* -ErrorAction SilentlyContinue
```

### Step 2: Navigate to Project and Run Server

```powershell
cd "LAB\Experiment 13A"
npm install
npm start
```

### Step 3: Open in Browser

Open:

```text
http://localhost:3000/
```

---

## 10. Expected Output (with examples)

### Terminal Output (when MongoDB is running)

```text
Server running on http://localhost:3000
Connected to MongoDB successfully
```

### Browser Workflow Examples

1. **Home Page (`GET /`)**: Displays three forms: **Register New User**, **Login**, and **View All Users**.
2. **Signup (`POST /signup`)**:
   - New user -> `User registered successfully!` with Username, Email, and a link back home.
   - Duplicate username/email -> `Error: Username or email already exists`.
3. **Login (`POST /login`)**:
   - Valid credentials -> `Login successful!`, `Welcome back, <username>!`, Email, and Account created date.
   - Wrong username -> `User not found`; wrong password -> `Incorrect password`.
4. **Show All Users (`GET /users`)**:
   - Lists each user's `Username`, `Email`, and `Joined` date, or `No users registered yet` when empty.

---

## 11. Practical Features and Functionality

- Persistent user storage in MongoDB (`userdb` database, `users` collection).
- Schema-level enforcement of required and unique fields (`username`, `email`).
- Server-rendered HTML forms and dynamic status/error feedback pages without needing a separate frontend framework.
- Automatic timestamping (`createdAt`) for newly registered accounts.

---

## 12. Important Code Explanations

- **Duplicate Key Error Handling (`POST /signup`)**:
  ```javascript
  if (error.code === 11000) {
    res.send(`
      <h2 class="error">Error: Username or email already exists</h2>
      <a href="/">Go back and try again</a>
    `);
  }
  ```
  MongoDB throws error code `11000` when inserting a document that violates a `unique: true` index (`username` or `email`), allowing a friendly error response.
- **Note on Password Storage in Experiment 13A**:
  In this introductory experiment, `password` is stored and compared directly (`user.password !== password`). Password hashing with `bcryptjs` and JWT tokens are introduced in **Experiment 13B**.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `MongoDB connection error: connect ECONNREFUSED 127.0.0.1:27017` | Local MongoDB server (`mongod`) is not running | Start the MongoDB service locally or switch `DB_URL` to a valid MongoDB Atlas connection string |
| `Error: Username or email already exists` | A document with the same `username` or `email` is already in `userdb.users` | Register with a different username and email |
| `EADDRINUSE: address already in use :::3000` | Another lab server is already occupying port `3000` | Stop the other server (`Ctrl + C`) before running `npm start` |
| `Cannot find module 'mongoose'` | Dependencies not installed | Run `npm install` inside `LAB\Experiment 13A` |

---

## 14. Result / Conclusion

A functional Express.js and Mongoose User Management System was built and integrated with MongoDB. The experiment demonstrates defining Mongoose schemas, enforcing unique constraints, persisting form submissions, and querying user records.

---

## 15. Viva Questions with Answers

1. **Q: What is Mongoose, and how does it differ from the native MongoDB driver?**  
   **A:** Mongoose is an Object Data Modeling (ODM) library built on top of the native MongoDB driver. It adds schemas, data type validation, defaults, middleware hooks, and model methods (`save()`, `findOne()`, `find()`).

2. **Q: What is the difference between a Mongoose Schema and a Mongoose Model?**  
   **A:** A Schema defines the structure, data types, and validation rules of documents in a collection, whereas a Model is the compiled constructor/interface created from the Schema (`mongoose.model('User', userSchema)`) used to query and modify documents.

3. **Q: What does MongoDB error code `11000` indicate?**  
   **A:** Error `11000` is a duplicate key error triggered when attempting to insert or update a value that already exists in a field marked `unique: true`.

4. **Q: What is the difference between `User.find()` and `User.findOne()`?**  
   **A:** `User.find()` returns an array of all matching documents (empty array `[]` if none match), while `User.findOne()` returns the first matching document object or `null` if none match.

5. **Q: Why is `async/await` used inside the `/signup`, `/login`, and `/users` route handlers?**  
   **A:** Database operations (`save()`, `findOne()`, `find()`) are asynchronous I/O calls that return Promises. Using `async/await` with `try/catch` lets the server pause cleanly for database results and catch errors.
