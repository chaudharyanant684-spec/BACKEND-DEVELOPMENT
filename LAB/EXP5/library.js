
// 1. Create library array
const library = [];

// 2. Function to add a book
function addBook(title, author) {
    const book = {
        title: title,
        author: author
    };

    library.push(book);

    console.log("Book added successfully!");
}

// 3. Function to find a book
function findBook(title) {
    return library.find(book => book.title === title);
}

// 4. Add books
addBook("JavaScript Basics", "John");
addBook("Python Programming", "David");
addBook("Web Development", "Anant");

// Display all books
console.log("\nLibrary Books:");
console.log(library);

// 5. Search for a book
console.log("\nSearching for book:");

const result = findBook("Python Programming");

if (result) {
    console.log("Book Found:", result);
} else {
    console.log("Book Not Found");
}
