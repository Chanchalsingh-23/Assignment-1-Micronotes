
// Assignment 1 - JavaScript Basics

// A1. Variables and Data Types

const noteTitle = "My First Note";
const pinned = false;
const noteTags = ["personal", "todo"];

// Display values and their data types
console.log(noteTitle, typeof noteTitle);
console.log(pinned, typeof pinned);
console.log(noteTags, typeof noteTags);



// A2. Function to Create a Note


function createNote(title, text) {
    return {
        title: title,
        content: text,
        createdAt: new Date()
    };
}

const newNote = createNote("Groceries", "Milk, Eggs, Bread");
console.log(newNote);



// A3. Working with Arrays


const notes = [
    {
        title: "Groceries",
        content: "Milk, Eggs"
    },
    {
        title: "Workout",
        content: "Leg Day"
    },
    {
        title: "Reading",
        content: "Finish Chapter 3"
    }
];

// Store only the titles in a new array
const noteTitles = notes.map(function (note) {
    return note.title;
});

console.log(noteTitles);



// A4. Destructuring and Template Literals


const firstNote = notes[0];
const { title, content } = firstNote;

console.log(`Title: ${title}`);
console.log(`Content: ${content}`);



// A5. Async / Await Example


async function fetchTodo() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

        const todo = await response.json();

        console.log(todo);
    } catch (error) {
        console.log("Something went wrong:", error);
    }
}

fetchTodo();

// cd client
// npm.cmd run dev