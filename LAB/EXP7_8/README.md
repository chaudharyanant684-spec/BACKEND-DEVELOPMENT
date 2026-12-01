# Experiment 07 & 08: ES6, DOM Manipulation, and Event Handling

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 07 & 08:** ES6 Features, DOM Manipulation, and Event Handling (Interactive To-Do List Application)

---

## 2. Objective

To understand modern JavaScript (ES6) features, DOM manipulation techniques, and JavaScript event handling (including event delegation) by developing an interactive client-side To-Do List web application.

---

## 3. Aim of the Experiment

To build a browser-based To-Do List application (`index.html` and `app.js`) that allows users to add tasks (via button click or `Enter` key), toggle task completion status, and delete tasks dynamically without reloading the page.

---

## 4. Software and Technologies Required

- **HTML5** (`index.html`) – Semantic page layout and embedded styling
- **CSS3** – Embedded styles for layout, `.done` strikethrough state, and `.delete-btn`
- **JavaScript (ES6)** (`app.js`) – Classes, arrow functions, destructuring, spread operator, array methods
- **Visual Studio Code** (or any code editor)
- **Web Browser** (Google Chrome, Edge, or Firefox)
- **VS Code Live Server Extension** (optional, for local hosting)

---

## 5. Concepts Covered

| Concept | Usage in This Experiment |
|---|---|
| `let` & `const` | Mutable `tasks` state array (`let`) and fixed DOM references (`const`) |
| ES6 `class` | `class Task` constructs `{ id, title, completed }` objects |
| Arrow Functions | Concise callbacks for `renderTasks`, `addTask`, `forEach`, `filter`, `map`, and event listeners |
| Object Destructuring | `tasks.forEach(({ id, title, completed }) => ...)` extracts task properties directly |
| Spread Operator (`...`) | `[...tasks, new Task(title)]` and `{ ...task, completed: !task.completed }` for immutable updates |
| Array Methods | `forEach()`, `filter()` (delete), and `map()` (toggle completed) |
| DOM Manipulation | `getElementById()`, `createElement()`, `textContent`, `classList.add()`, `dataset`, `append()`, `innerHTML` |
| Event Handling & Delegation | `addEventListener()` for `click` and `keydown`, plus `event.target.closest("li")` on `#taskList` |

---

## 6. Complete Folder Structure

```text
EXP7_8/
├── app.js       # ES6 Task class, state management, DOM rendering, and event listeners
├── index.html   # To-Do List UI and embedded CSS
└── README.md    # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`index.html`**: Defines the page title (`ES6 To-Do App`), embedded CSS (centering the 500px container, `.done` strikethrough styling, red `.delete-btn`), input box (`#taskInput`), **Add** button (`#addBtn`), empty `<ul id="taskList">`, and includes `<script src="app.js"></script>`.
- **`app.js`**:
  - Maintains `let tasks = []` in memory.
  - Defines `class Task` with `id: Date.now()`, `title`, and `completed: false`.
  - Implements `renderTasks()` to clear `#taskList` and rebuild `<li>` items with `data-id`, a `<span>` for the title, and a **Delete** `<button>`.
  - Implements `addTask()` with `.trim()` validation to ignore empty tasks.
  - Attaches listeners for `#addBtn` click, `#taskInput` `keydown` (`Enter`), and delegated clicks on `#taskList`.

---

## 8. Step-by-Step Implementation

1. **Create the HTML UI (`index.html`)**:
   - Add `<input type="text" id="taskInput" placeholder="Enter a task...">`, `<button id="addBtn">Add</button>`, and `<ul id="taskList"></ul>`.
   - Style `.done` with `text-decoration: line-through; color: gray;` and `.delete-btn` with red background and white text.
2. **Initialize State and DOM References (`app.js`)**:
   - Declare `let tasks = []` and select `#taskInput`, `#addBtn`, and `#taskList` using `document.getElementById()`.
3. **Create the `Task` Class**:
   - Assign `this.id = Date.now()`, `this.title = title`, and `this.completed = false`.
4. **Write `renderTasks()`**:
   - Reset `list.innerHTML = ""`, loop over `tasks` using destructuring, create `<li>`, `<span>`, and `<button class="delete-btn">`, apply `.done` if `completed` is `true`, and append to `#taskList`.
5. **Write `addTask()`**:
   - Trim input value, return early if empty, append a new `Task` using spread syntax `[...tasks, new Task(title)]`, clear input, and call `renderTasks()`.
6. **Attach Event Listeners & Event Delegation**:
   - Trigger `addTask` on `#addBtn` click and on `Enter` key press inside `#taskInput`.
   - Listen to `click` on `#taskList`, locate the clicked `<li>` via `event.target.closest("li")`, read `Number(li.dataset.id)`, and either filter out the task (if `.delete-btn` was clicked) or toggle `completed` with `map()`.

---

## 9. Complete Commands to Run the Experiment

No Node.js packages are needed because this app runs directly in the browser.

### Option 1: Open directly in Browser (PowerShell)

```powershell
cd "LAB\EXP7_8"
Start-Process "index.html"
```

### Option 2: Run with a Local HTTP Server

```powershell
cd "LAB\EXP7_8"
python -m http.server 5500
```

Then open `http://localhost:5500/index.html` in your browser (or right-click `index.html` in VS Code and choose **Open with Live Server**).

---

## 10. Expected Output (with examples)

1. **Initial Page Load**:
   - Heading **"My To-Do List"**, an input box (`Enter a task...`), an **Add** button, and an empty list.
   - Browser Console (`F12`) shows:
     ```text
     ES6 To-Do App Loaded Successfully
     Total Tasks: 0
     ```
2. **Adding Tasks**:
   - Typing `"Complete Lab Record"` and clicking **Add** (or pressing `Enter`) adds a row displaying `"Complete Lab Record"` with a red **Delete** button on the right, and clears the input box.
   - Clicking **Add** with only spaces or an empty box does nothing.
3. **Completing / Deleting Tasks**:
   - Clicking the task text toggles the `.done` class (gray strikethrough text) on and off.
   - Clicking **Delete** immediately removes that task from the list.

---

## 11. Practical Features and Functionality

- Add tasks using either the **Add** button or the `Enter` keyboard shortcut.
- Input whitespace trimming prevents blank or space-only tasks from being added.
- Toggle task completion on click (mark done and undo back to active).
- Delete individual tasks using the inline **Delete** button.
- Single delegated click listener handles all dynamic list items efficiently.

---

## 12. Important Code Explanations

- **Immutable State Update in `addTask()`**:
  ```javascript
  tasks = [...tasks, new Task(title)];
  ```
  Creates a new array containing all existing tasks plus the newly created `Task` instance without mutating the old array directly.
- **Event Delegation on `#taskList`**:
  ```javascript
  list.addEventListener("click", (event) => {
      const li = event.target.closest("li");
      if (!li) return;
      const id = Number(li.dataset.id);

      if (event.target.classList.contains("delete-btn")) {
          tasks = tasks.filter(task => task.id !== id);
      } else {
          tasks = tasks.map(task =>
              task.id === id ? { ...task, completed: !task.completed } : task
          );
      }
      renderTasks();
  });
  ```
  Instead of attaching separate click listeners to every `<li>` and delete button, a single listener on `<ul>` checks whether the click came from `.delete-btn` or elsewhere inside `<li>`, then updates `tasks` and re-renders.

---

## 13. Common Errors and Troubleshooting

| Issue | Possible Cause | Solution |
|---|---|---|
| Clicking **Add** does nothing | Input box is empty or contains only spaces (`if (!title) return;`) | Type a non-empty task title before clicking **Add** |
| Tasks disappear after refreshing the page | Tasks are stored in an in-memory array (`let tasks = []`), not `localStorage` | This is expected in this experiment; optionally extend with `localStorage` |
| Clicking Delete or Task text fails | `app.js` failed to load or is not in the same folder as `index.html` | Ensure `app.js` is in `EXP7_8/` alongside `index.html` and check the browser Console for errors |
| Two tasks added in the same millisecond share an `id` | `Date.now()` returns millisecond timestamps | Avoid programmatic rapid batch insertion within `< 1 ms` (normal user clicks are unaffected) |

---

## 14. Result / Conclusion

In this experiment, modern ES6 syntax, DOM manipulation APIs, and event delegation were applied to build a working, interactive To-Do List application using HTML5, CSS3, and JavaScript.

---

## 15. Viva Questions with Answers

1. **Q: What is Event Delegation, and why is it used in `app.js`?**  
   **A:** Event delegation attaches a single event listener to a parent element (`#taskList`) instead of adding listeners to every child `<li>` and `<button>`. Because events bubble up, the parent handles clicks for dynamically created elements and uses less memory.

2. **Q: Why does `app.js` convert `li.dataset.id` using `Number(...)`?**  
   **A:** HTML `data-*` attributes are always stored as strings. Since `Task.id` is a number (`Date.now()`), converting `li.dataset.id` with `Number()` ensures strict equality (`===` and `!==`) works accurately.

3. **Q: What is the role of `event.target.closest("li")`?**  
   **A:** `closest("li")` traverses upward from the clicked element (`event.target`, such as `<span>` or `<button>`) to find its enclosing `<li>` element, returning `null` if the click occurred outside any `<li>`.

4. **Q: How does object destructuring simplify `renderTasks()`?**  
   **A:** Writing `({ id, title, completed })` in the `forEach` parameter unpacks each task object's properties directly into local variables instead of repeating `task.id`, `task.title`, and `task.completed`.

5. **Q: Why do we use `[...tasks, new Task(title)]` instead of `tasks.push(...)`?**  
   **A:** Using the spread operator (`...`) follows an immutable update pattern by creating a new array reference, which pairs cleanly with `filter()` and `map()` reassignments.
