# MicroNotes

A simple MERN-style Notes application built using React and Express.

## Features

- Add notes with a title and content
- View all notes
- React frontend
- Express backend
- CORS enabled for frontend-backend communication

## Technologies Used

- React (Vite)
- JavaScript
- Express.js
- Node.js
- CORS

## Project Structure

```
Micronotes
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── server.js
│   └── package.json
│
├── warmup.js
├── .gitignore
└── README.md
```

## Installation

### Backend

```bash
cd server
npm install
node server.js
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## API Endpoints

### GET /api/notes

Returns all notes.

### POST /api/notes

Creates a new note.

Example:

```json
{
  "title": "Shopping",
  "content": "Buy milk"
}
```

## Author

Anamika Singh