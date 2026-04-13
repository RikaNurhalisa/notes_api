const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Data sementara
let notes = [
  { id: 1, title: "Belajar", content: "Belajar Node.js" },
  { id: 2, title: "Tugas", content: "Mengerjakan CRUD API" }
];

// GET ALL
app.get('/notes', (req, res) => {
  res.json(notes);
});

// GET BY ID
app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id == req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Catatan tidak ditemukan" });
  }

  res.json(note);
});

// POST
app.post('/notes', (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title dan content wajib diisi" });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    content
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

// PUT
app.put('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id == req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Catatan tidak ditemukan" });
  }

  const { title, content } = req.body;

  note.title = title || note.title;
  note.content = content || note.content;

  res.json(note);
});

// DELETE
app.delete('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id == req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Catatan tidak ditemukan" });
  }

  notes = notes.filter(n => n.id != req.params.id);

  res.json({ message: "Catatan berhasil dihapus" });
});

// ROOT
app.get('/', (req, res) => {
  res.send("API Notes berjalan 🚀");
});

// RUN SERVER
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});