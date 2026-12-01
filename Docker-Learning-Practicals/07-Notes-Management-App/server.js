
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://mongo:27017";

const client = new MongoClient(MONGO_URL);
let notesCollection;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home - show all notes
app.get("/", async (req, res) => {
    const notes = await notesCollection.find().toArray();
    res.render("index", { notes });
});

// Add note page
app.get("/notes/new", (req, res) => {
    res.render("new");
});


// Show edit form
app.get("/notes/:id/edit", async (req, res) => {
    const note = await notesCollection.findOne({
        _id: new ObjectId(req.params.id)
    });

    if (!note) {
        return res.status(404).send("Note not found");
    }

    res.render("edit", { note });
});

// Update note
app.post("/notes/:id/edit", async (req, res) => {
    const { title, content, category } = req.body;

    await notesCollection.updateOne(
        { _id: new ObjectId(req.params.id) },
        {
            $set: {
                title,
                content,
                category
            }
        }
    );

    res.redirect("/");
});


// Add note
app.post("/notes", async (req, res) => {
    const { title, content, category } = req.body;

    if (!title || !content) {
        return res.send("Title and Content are required");
    }

    await notesCollection.insertOne({
        title,
        content,
        category,
        createdAt: new Date()
    });

    res.redirect("/");
});

// Delete note
app.post("/notes/:id/delete", async (req, res) => {
    await notesCollection.deleteOne({
        _id: new ObjectId(req.params.id)
    });

    res.redirect("/");
});

// Connect MongoDB and start server
async function startServer() {
    try {
        await client.connect();

        const db = client.db("notes_lab");
        notesCollection = db.collection("notes");

        console.log("Connected to MongoDB");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
}

startServer();
