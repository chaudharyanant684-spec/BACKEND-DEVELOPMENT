# Notes Management App (Express.js + EJS + Native MongoDB Driver)

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Lab Mini-Project / Experiment:** Notes Management App Using Node.js, Express.js, EJS, and Native MongoDB Driver

---

## 2. Objective

To build a server-rendered Notes Management web application using Express.js, EJS templates, and the official MongoDB Node.js Driver (`mongodb`) without an ODM like Mongoose, supporting creating, viewing, and deleting notes.

---

## 3. Aim of the Experiment

To implement a full-stack Notes Management App (`server.js`, `views/index.ejs`, `views/new.ejs`, and `public/style.css`) connected to a local MongoDB database (`notes_lab`) where users can add categorized notes, view all saved notes in a grid, and delete notes by `ObjectId`.

---

## 4. Software and Technologies Required

- **Node.js** and **npm**
- **Express.js (`^5.2.1`)** – Web server and routing
- **EJS (`^6.0.1`)** – Server-side HTML templating engine
- **MongoDB Driver (`mongodb ^7.6.0`)** – Official native MongoDB client (`MongoClient`, `ObjectId`)
- **MongoDB** – Local MongoDB Server running on `mongodb://127.0.0.1:27017`
- **HTML5 & CSS3** (`public/style.css`) – Responsive grid layout and form styling
- **Web Browser** (Google Chrome / Edge / Firefox)

---

## 5. Concepts Covered

- **Native MongoDB Driver (`MongoClient` & `ObjectId`):** Connecting asynchronously with `await client.connect()`, selecting `client.db("notes_lab")` and `db.collection("notes")`, querying with `.find().toArray()`, inserting with `insertOne()`, and deleting with `deleteOne({ _id: new ObjectId(req.params.id) })`
- **Startup Sequencing:** Connecting to MongoDB inside `startServer()` before calling `app.listen(PORT)`
- **Express Routing & Form Handling:** `GET /`, `GET /notes/new`, `POST /notes`, `POST /notes/:id/delete`, and `express.urlencoded({ extended: true })`
- **EJS Server-Side Rendering:** Displaying empty state vs. notes grid, fallback category (`note.category || "General"`), and formatted timestamps (`toLocaleString()`)
- **Responsive CSS Grid:** Two-column desktop layout switching to single-column under `700px` in `public/style.css`

---

## 6. Complete Folder Structure

```text
Notes Management App/
├── node_modules/        # Installed npm dependencies
├── public/
│   └── style.css        # Responsive UI stylesheet for notes grid and add-note form
├── views/
│   ├── index.ejs        # Home page listing all notes (or empty state) + delete forms
│   └── new.ejs          # Form page to create a new note
├── .gitignore
├── package.json         # Project metadata and dependencies
├── package-lock.json    # Locked dependency tree
├── server.js            # Express server, MongoClient setup, and CRUD routes
└── README.md            # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`package.json`**: Declares CommonJS module type and dependencies (`ejs`, `express`, `mongodb`). *(Note: No `"start"` script is defined; run directly with `node server.js`.)*
- **`server.js`**:
  - Connects `MongoClient` to `mongodb://127.0.0.1:27017` (`notes_lab` database, `notes` collection) inside `startServer()`.
  - Configures `app.set("view engine", "ejs")` and `app.use(express.urlencoded({ extended: true }))`.
  - `GET /`: Fetches all documents from `notesCollection` and renders `views/index.ejs`.
  - `GET /notes/new`: Renders `views/new.ejs`.
  - `POST /notes`: Validates non-empty `title` and `content`, inserts document with `createdAt: new Date()`, and redirects to `/`.
  - `POST /notes/:id/delete`: Deletes the matching note using `new ObjectId(req.params.id)` and redirects to `/`.
- **`views/index.ejs`**: Displays the **"My Notes"** header, **"+ Add Note"** button, empty-state block when `notes.length === 0`, a `.notes-grid` rendering each note's title, category badge (default `"General"`), content, formatted creation date, and delete button, plus a student details footer.
- **`views/new.ejs`**: Displays a POST form to `/notes` with `title` (required), `content` (required textarea), and optional `category`, plus a link back to `/`.
- **`public/style.css`**: Styles the container, header, Indigo buttons (`#4f46e5`), 2-column `.notes-grid`, hover card animation, red delete buttons, form inputs, and footer. *(Note: Currently `server.js` does not include `app.use(express.static("public"))`, so `/style.css` will return 404 unless static middleware is enabled; see Section 13.)*

---

## 8. Step-by-Step Implementation

1. **Initialize Node.js Project**: Install `express`, `ejs`, and `mongodb`.
2. **Connect Native MongoDB Client (`server.js`)**: Instantiate `new MongoClient("mongodb://127.0.0.1:27017")` and initialize `notesCollection` in `startServer()` before starting `app.listen(3000)`.
3. **Create Routes (`server.js`)**: Implement `GET /`, `GET /notes/new`, `POST /notes`, and `POST /notes/:id/delete`.
4. **Create EJS Views (`views/index.ejs`, `views/new.ejs`)**: Build the notes listing grid, empty-state message, creation form, and student footer.
5. **Create Stylesheet (`public/style.css`)**: Add card, grid, button, form, and mobile responsive CSS rules.

---

## 9. Complete Commands to Run the Experiment

### Step 1: Ensure MongoDB is Running Locally on `127.0.0.1:27017`

```powershell
Get-Service -Name MongoDB* -ErrorAction SilentlyContinue
```

### Step 2: Navigate to the App Folder and Start the Server

```powershell
cd "LAB\Notes Management App"
npm install
node server.js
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
Connected to MongoDB
Server running at http://localhost:3000
```

### Browser Behavior

1. **Initial Visit (`GET /`)**: Shows **"My Notes"** and an empty-state prompt (**"No Notes Yet — Start by creating your first note."**) with a **"Create Your First Note"** link.
2. **Adding a Note (`GET /notes/new` -> `POST /notes`)**:
   - Fill **Title** (e.g., `"Backend Lab"`), **Content** (e.g., `"Prepare README files"`), and **Category** (e.g., `"College"`), then click **+ Add Note**.
   - Redirects to `/` where the newly saved note appears with its timestamp and category.
3. **Deleting a Note (`POST /notes/:id/delete`)**:
   - Clicking **Delete** removes that note from MongoDB (`notes_lab.notes`) and refreshes `/`.

---

## 11. Practical Features and Functionality

- Create, Read, and Delete (CRD) notes stored persistently in MongoDB (`notes_lab` database).
- Server-side validation ensuring `title` and `content` are not empty (`"Title and Content are required"`).
- Default category fallback (`"General"`) when `category` is left blank.
- Automatic `createdAt` timestamp generation and readable date formatting.
- Safe database-first startup (`await client.connect()` completes before `app.listen()`).

---

## 12. Important Code Explanations

- **Deleting by MongoDB `ObjectId` (`server.js`)**:
  ```javascript
  app.post("/notes/:id/delete", async (req, res) => {
      await notesCollection.deleteOne({
          _id: new ObjectId(req.params.id)
      });
      res.redirect("/");
  });
  ```
  URL route parameters (`req.params.id`) are plain strings, whereas MongoDB `_id` fields are stored as BSON `ObjectId` instances; wrapping with `new ObjectId(...)` ensures the query matches the document.
- **Database-First Startup (`server.js`)**:
  ```javascript
  async function startServer() {
      await client.connect();
      const db = client.db("notes_lab");
      notesCollection = db.collection("notes");
      app.listen(PORT, () => ...);
  }
  ```
  Guarantees `notesCollection` is initialized before any HTTP request arrives.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017` | Local MongoDB server is stopped | Start the local MongoDB service (`mongod`) before running `node server.js` |
| Page renders without CSS styling (`GET /style.css 404`) | `server.js` currently omits `app.use(express.static("public"))`, even though `public/style.css` exists and views link `/style.css` | Add `app.use(express.static("public"));` in `server.js` if you want Express to serve `public/style.css` |
| `npm start` fails with `Missing script: "start"` | `package.json` only defines `"test"`, not `"start"` | Run the server using `node server.js` |
| `EADDRINUSE: address already in use :::3000` | Another Express server is running on port `3000` | Stop the other server (`Ctrl + C`) before starting this app |

---

## 14. Result / Conclusion

The Notes Management App was implemented using Express.js, EJS, and the native MongoDB driver (`mongodb`). It demonstrates connecting directly to MongoDB via `MongoClient`, inserting and deleting BSON documents with `ObjectId`, and rendering dynamic server-side pages with EJS.

---

## 15. Viva Questions with Answers

1. **Q: What is the difference between using the native `mongodb` driver vs. `mongoose`?**  
   **A:** The native `mongodb` driver interacts directly with MongoDB databases and collections without schemas (`insertOne`, `find`, `deleteOne`), while Mongoose adds an ODM layer with schemas, validation rules, defaults, and middleware hooks.

2. **Q: Why must `req.params.id` be converted using `new ObjectId(req.params.id)` before calling `deleteOne()`?**  
   **A:** MongoDB automatically assigns each document an `_id` of type BSON `ObjectId`. Comparing a plain string directly against `_id` will not match the `ObjectId` value unless converted.

3. **Q: Why does `server.js` call `app.listen(PORT)` inside `startServer()` after `await client.connect()`?**  
   **A:** Because `notesCollection` is assigned only after the MongoDB connection succeeds. Starting the HTTP server afterwards ensures no request hits an `undefined` collection.

4. **Q: Why does deleting a note use `POST /notes/:id/delete` instead of an HTTP `DELETE` route directly from the HTML `<form>`?**  
   **A:** Standard HTML `<form>` elements natively support only `GET` and `POST` methods, so server-rendered apps commonly use `POST` routes for destructive actions like deletion.

5. **Q: How does `<%= note.category || "General" %>` work in `views/index.ejs`?**  
   **A:** It uses JavaScript's logical OR (`||`) operator as a fallback: if `note.category` is an empty string or undefined, EJS renders `"General"` instead.
