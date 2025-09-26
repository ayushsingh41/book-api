let books = require("../data/books");

// GET all books
const getBooks = (req, res) => {
  res.status(200).json({ success: true, data: books });
};

// GET a single book by ID
const getBookById = (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }
  res.json({ success: true, data: book });
};

// POST (Add new book)
const addBook = (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ success: false, message: "Title and Author are required" });
  }

  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json({ success: true, data: newBook });
};

// PUT (Update book by ID)
const updateBook = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  books[bookIndex] = { id, title: title || books[bookIndex].title, author: author || books[bookIndex].author };
  res.json({ success: true, data: books[bookIndex] });
};

// DELETE book by ID
const deleteBook = (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.json({ success: true, data: deletedBook[0] });
};

module.exports = { getBooks, getBookById, addBook, updateBook, deleteBook };
