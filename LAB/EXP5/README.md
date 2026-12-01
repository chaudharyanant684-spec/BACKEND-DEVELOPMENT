# Experiment 05: JavaScript Arrays, Objects, Functions, and Library Book Management

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 05:** JavaScript Arrays, Objects, Functions, String/Data Manipulation, and Library Book Management Utility

---

## 2. Objective

To demonstrate JavaScript arrays, objects, and functions, practise manipulating strings, arrays, and objects, connect JavaScript to an HTML page, execute scripts with Node.js, and build a simple in-memory library book management utility.

---

## 3. Aim of the Experiment

To implement and run modular JavaScript programs (`script.js`, `script2.js`, and `library.js`) using Node.js and a web browser (`index.html`) to perform array, object, string, and function operations.

---

## 4. Software and Technologies Required

- **Node.js** (JavaScript runtime for terminal execution)
- **JavaScript (ES6)** – Arrays, Objects, Functions, Template Literals, Arrow Functions
- **HTML5** (`index.html`) – Browser-based JavaScript integration
- **Visual Studio Code** (or any code editor)
- **Web Browser** (Google Chrome / Edge / Firefox)
- **Live Server Extension** (optional, for opening `index.html`)

---

## 5. Concepts Covered

- **Arrays:** Declaration, indexing (`items[0]`), updating elements (`items[0] = 'Node.js'`), adding elements with `push()`, and searching with `find()`
- **Objects:** Creating key-value pairs, dot-notation property access (`student.name`), adding new keys (`user.age = 25`), and updating properties (`user.role = "Senior Dev"`)
- **Functions & Arrow Functions:** Defining reusable functions (`greet(name)`, `addBook(title, author)`, `findBook(title)`) and ES6 arrow callbacks (`book => book.title === title`)
- **Template Literals:** String interpolation using backticks (`` `Hello, ${name}!` ``)
- **String Methods:** `toUpperCase()`, `toLowerCase()`, and `split(" ")`
- **HTML + JS Integration & Node.js CLI:** Linking external scripts with `<script src="script.js"></script>` and running `.js` files via `node`

---

## 6. Complete Folder Structure

```text
EXP5/
├── index.html       # HTML page loading script.js for browser console testing
├── library.js       # PBL activity: in-memory library book management utility
├── script.js        # Task 1: basic arrays, objects, and functions demo
├── script2.js       # Task 2: string, array, and object manipulation methods
└── README.md        # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`script.js`**: Demonstrates creating a `fruits` array and appending `'Orange'` with `push()`, creating a `student` object and reading `student.name`, and defining a `greet(name)` function using template literals.
- **`script2.js`**: Demonstrates string methods (`toUpperCase()`, `toLowerCase()`, `split(" ")` on `"Backend Development"`), array Create/Read/Update operations on `items`, and object Create/Read/Update operations on `user`.
- **`index.html`**: Minimal HTML5 page displaying a heading (`Exp 5: JavaScript Demo`), instructions to open the browser console (`F12`), and loading `script.js` via `<script src="script.js"></script>`.
- **`library.js`**: Implements a Problem-Based Learning (PBL) library book manager using an in-memory `library` array, `addBook(title, author)` to push book objects `{ title, author }`, and `findBook(title)` using `Array.prototype.find()` to search by exact title.

---

## 8. Step-by-Step Implementation

1. **Verify Node.js Installation**: Check that Node.js is available in the terminal using `node --version`.
2. **Task 1 — Basic JavaScript (`script.js`)**:
   - Declare `fruits`, log it, and add `'Orange'` with `fruits.push('Orange')`.
   - Declare `student` with `name`, `age`, and `course` properties and log `student.name`.
   - Define `greet(name)` and print `greet('Student')`.
3. **Task 2 — String, Array, and Object Methods (`script2.js`)**:
   - Transform `str = "Backend Development"` using `toUpperCase()`, `toLowerCase()`, and `split(" ")`.
   - Add `'MongoDB'`, read index `0`, and update index `0` to `'Node.js'` in `items`.
   - Add `user.age = 25`, read `user.name`, and update `user.role = "Senior Dev"`.
4. **Task 3 — HTML Integration (`index.html`)**:
   - Create a standard HTML5 document and include `<script src="script.js"></script>` before `</body>`.
5. **Task 4 — PBL Activity (`library.js`)**:
   - Initialize `const library = []`.
   - Implement `addBook(title, author)` and `findBook(title)`.
   - Add three sample books (`"JavaScript Basics"`, `"Python Programming"`, `"Web Development"`), display the full array, and search for `"Python Programming"`.

---

## 9. Complete Commands to Run the Experiment

Open a terminal inside the `LAB\EXP5` folder:

```powershell
cd "LAB\EXP5"
node --version
```

### Run Task 1 (`script.js`)

```powershell
node script.js
```

### Run Task 2 (`script2.js`)

```powershell
node script2.js
```

### Run PBL Activity (`library.js`)

```powershell
node library.js
```

### Run Task 3 (`index.html` in Browser)

```powershell
Start-Process "index.html"
```

Press `F12` in the browser and open the **Console** tab to view the output of `script.js`.

---

## 10. Expected Output (with examples)

### Output of `node script.js`

```text
--- Array Demonstration ---
Fruits array: [ 'Apple', 'Banana', 'Mango' ]
After push: [ 'Apple', 'Banana', 'Mango', 'Orange' ]

--- Object Demonstration ---
Student object: { name: 'John Doe', age: 20, course: 'Backend Development' }
Student Name: John Doe

--- Function Demonstration ---
Hello, Student! Welcome to Backend Development Lab.
```

### Output of `node script2.js`

```text
--- String Methods ---
Original: Backend Development
Upper Case: BACKEND DEVELOPMENT
Lower Case: backend development
Split by space: [ 'Backend', 'Development' ]

--- Array Methods ---
After Adding: [ 'Node', 'Express', 'MongoDB' ]
First Item (Read): Node
After Updating: [ 'Node.js', 'Express', 'MongoDB' ]

--- Object Methods ---
After Adding Key: { name: 'John', role: 'Dev', age: 25 }
User Name (Read): John
After Updating Role: { name: 'John', role: 'Senior Dev', age: 25 }
```

### Output of `node library.js`

```text
Book added successfully!
Book added successfully!
Book added successfully!

Library Books:
[
  { title: 'JavaScript Basics', author: 'John' },
  { title: 'Python Programming', author: 'David' },
  { title: 'Web Development', author: 'Anant' }
]

Searching for book:
Book Found: { title: 'Python Programming', author: 'David' }
```

---

## 11. Practical Features and Functionality

- Demonstrates fundamental JavaScript data structures (`Array` and `Object`) in both browser and Node.js environments.
- Shows immutable vs. in-place operations (`split` returns a new array while `push` mutates the array).
- Implements structured record storage (array of book objects) and exact-match lookup in `library.js`.
- Handles both found and not-found search results cleanly with an `if (result) ... else ...` block.

---

## 12. Important Code Explanations

- **`addBook(title, author)` in `library.js`**:
  ```javascript
  function addBook(title, author) {
      const book = {
          title: title,
          author: author
      };
      library.push(book);
      console.log("Book added successfully!");
  }
  ```
  Constructs a new book object and appends it to the `library` array.
- **`findBook(title)` in `library.js`**:
  ```javascript
  function findBook(title) {
      return library.find(book => book.title === title);
  }
  ```
  Uses `Array.prototype.find()` to return the first book object whose `title` strictly equals (`===`) the search string, or `undefined` if no match exists.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `node` is not recognized as a command | Node.js is not installed or not in system `PATH` | Install Node.js LTS and restart your terminal/VS Code |
| `Cannot find module '...script.js'` | Terminal is not inside the `LAB\EXP5` folder | Run `cd "LAB\EXP5"` before executing `node script.js` |
| Browser page looks blank with no output | Output is logged to the console, not rendered in HTML | Press `F12` -> **Console** tab to view `console.log()` output |
| `findBook()` returns `"Book Not Found"` unexpectedly | Title comparison is case-sensitive (`===`) | Pass the exact casing, e.g. `"Python Programming"` |

---

## 14. Result / Conclusion

All four tasks of Experiment 05 were successfully executed and verified using Node.js. The experiment demonstrates JavaScript arrays, objects, functions, string and data manipulation methods, HTML `<script>` integration, and an in-memory library book management utility.

---

## 15. Viva Questions with Answers

1. **Q: Why can we modify elements inside a `const` array (`fruits.push('Orange')`) or `const` object (`library.push(book)`)?**  
   **A:** `const` prevents reassigning the variable reference itself, not mutating the contents of the array or object it points to.

2. **Q: What does `Array.prototype.find()` return when no matching element is found?**  
   **A:** It returns `undefined`, which is falsy in JavaScript, allowing `if (result)` to branch to the `"Book Not Found"` case.

3. **Q: What is the difference between `==` and `===` in JavaScript?**  
   **A:** `==` performs type coercion before comparing values, whereas `===` (strict equality) compares both value and data type without coercion.

4. **Q: What does `str.split(" ")` do on `"Backend Development"`?**  
   **A:** It splits the string wherever a space `" "` occurs and returns an array of substrings: `['Backend', 'Development']`.

5. **Q: What is the difference between running JavaScript in a browser (`index.html`) vs. running it in Node.js?**  
   **A:** Browsers provide Web APIs like `document` and `window` for manipulating web pages, whereas Node.js runs JavaScript outside the browser and provides server-side APIs (like file system and networking), while `console.log` works in both.
