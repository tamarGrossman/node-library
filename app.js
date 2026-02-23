const express = require('express');
const { books, users } = require('./db');
const app = express();
const PORT = 5000;

app.use(express.json()); 

app.all('/', (req, res) => {
    res.send("ברוכים הבאים לשרת הספרייה שלנו!");
});

app.get('/books', (req, res) => {
    let { page = 1, limit = 5, search = "" } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    let filteredBooks = books.filter(book => 
        book.name.includes(search)
    );

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

    res.json({
        totalItems: filteredBooks.length,
        currentPage: page,
        totalPages: Math.ceil(filteredBooks.length / limit),
        data: paginatedBooks
    });
});

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");
    res.json(book);
});

app.post('/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        ...req.body,
        isBorrowed: false,
        borrowingHistory: []
    };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");

    const { name, category, price } = req.body;
    book.name = name || book.name;
    book.category = category || book.category;
    book.price = price || book.price;

    res.json(book);
});

app.patch('/books/borrow/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");
    if (book.isBorrowed) return res.status(400).send("הספר כבר מושאל");

    book.isBorrowed = true;
    book.borrowingHistory.push({
        date: new Date().toISOString().split('T')[0],
        userId: req.body.userId
    });
    res.json(book);
});

app.patch('/books/return/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");

    book.isBorrowed = false;
    res.json({ message: "הספר הוחזר בהצלחה", book });
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("הספר לא נמצא");

    const deletedBook = books.splice(index, 1);
    res.json(deletedBook);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});