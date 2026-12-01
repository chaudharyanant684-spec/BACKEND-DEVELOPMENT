# Lab Experiment 05: JavaScript Arrays, Objects and Functions

## Objective

To demonstrate JavaScript arrays, objects, and functions, and to
practise manipulating strings, arrays, and objects. This experiment also
includes a simple library book management utility.

## Project Structure

``` text
EXP5/
├── script.js
├── script2.js
├── index.html
├── library.js
└── README.md
```

## Requirements

-   Node.js installed
-   Visual Studio Code or another code editor
-   A web browser
-   Live Server extension (optional, for opening the HTML page)

Check that Node.js is installed:

``` bash
node --version
```

## Task 1: Basic JavaScript (`script.js`)

This program demonstrates:

-   **Array:** Stores multiple values in one variable.
-   **`push()`:** Adds an element to the end of an array.
-   **Object:** Stores related information as key-value pairs.
-   **Function:** A reusable block of code that performs a task.

Run the program:

``` bash
node script.js
```

## Task 2: Advanced JavaScript Methods (`script2.js`)

This program demonstrates:

### String methods

-   `toUpperCase()` -- converts a string to uppercase.
-   `toLowerCase()` -- converts a string to lowercase.
-   `split(" ")` -- splits a string into an array using spaces as the
    separator.

### Array operations

-   **Add:** `push()` adds an element.
-   **Read:** `items[0]` accesses the first element.
-   **Update:** `items[0] = 'Node.js'` changes the first element.

### Object operations

-   **Add:** `user.age = 25` adds a property.
-   **Read:** `user.name` accesses a property.
-   **Update:** `user.role = 'Senior Dev'` changes a property.

Run the program:

``` bash
node script2.js
```

## Task 3: HTML Integration (`index.html`)

The HTML page displays a heading and connects the basic JavaScript
program using:

``` html
<script src="script.js"></script>
```

To view the page:

1.  Open `index.html` in a browser, or use the VS Code Live Server
    extension.
2.  Open the browser developer tools by pressing `F12`.
3.  Select the **Console** tab to view the output from `script.js`.

## Task 4: Node.js Execution

Run both JavaScript files from the `EXP5` directory:

``` bash
node script.js
node script2.js
```

The programs should display their array, object, function,
string-method, and manipulation results in the terminal.

## PBL Activity: Library Book Management (`library.js`)

The PBL activity manages a list of library books in memory.

Each book is represented as an object containing:

-   `title`
-   `author`

The program uses:

-   `library` -- an array that stores book objects.
-   `addBook(title, author)` -- creates a book object and adds it to the
    array.
-   `findBook(title)` -- searches the array for a book with the matching
    title.

Run the program:

``` bash
node library.js
```

The example program adds three books, displays the library, and searches
for `Python Programming`. To test the not-found case, change the search
title to a title that is not in the array, such as `Java`.

## How to Run the Experiment

1.  Open the `EXP5` folder in VS Code.
2.  Open the integrated terminal.
3.  Make sure the terminal is in the `EXP5` directory.
4.  Run `node script.js`.
5.  Run `node script2.js`.
6.  Open `index.html` in a browser and check the Console.
7.  Run `node library.js`.

## Key Learnings

-   Arrays store ordered collections of values.
-   Objects store structured information as key-value pairs.
-   Functions organize reusable logic.
-   JavaScript string, array, and object methods support data
    manipulation.
-   Arrays of objects can be managed using functions to add and search
    records.

## Experiment Outcome

The experiment demonstrates JavaScript arrays, objects, functions,
common string and data manipulation methods, HTML integration, and
execution using Node.js. The PBL activity applies these concepts to a
simple library book management utility.
