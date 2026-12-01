
// --- String Methods ---
const str = "Backend Development";

console.log("--- String Methods ---");
console.log("Original:", str);

// Convert to uppercase
console.log("Upper Case:", str.toUpperCase());

// Convert to lowercase
console.log("Lower Case:", str.toLowerCase());

// Split string into array
const words = str.split(" ");
console.log("Split by space:", words);


// --- Array Methods (Add, Read, Update) ---
console.log("\n--- Array Methods ---");

let items = ['Node', 'Express'];

// Add
items.push('MongoDB');
console.log("After Adding:", items);

// Read
console.log("First Item (Read):", items[0]);

// Update
items[0] = 'Node.js';
console.log("After Updating:", items);


// --- Object Methods (Add, Read, Update) ---
console.log("\n--- Object Methods ---");

let user = {
    name: "John",
    role: "Dev"
};

// Add new property
user.age = 25;
console.log("After Adding Key:", user);

// Read property
console.log("User Name (Read):", user.name);

// Update property
user.role = "Senior Dev";
console.log("After Updating Role:", user);
