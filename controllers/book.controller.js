const { books, users } = require('../db');

exports.getAllBooks = (req, res) => {
    let { page = 1, limit = 5, search = "" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    let filteredBooks = books.filter(book => book.name.includes(search));
    const startIndex = (page - 1) * limit;
    const paginatedBooks = filteredBooks.slice(startIndex, startIndex + limit);

    res.json({
        totalItems: filteredBooks.length,
        currentPage: page,
        data: paginatedBooks
    });
};

// קבלת ספר לפי ID
exports.getBookById = (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");
    res.json(book);
};

// הוספת ספר
exports.addBook = (req, res) => {
    const newBook = { id: books.length + 1, ...req.body, isBorrowed: false, borrowingHistory: [] };
    books.push(newBook);
    res.status(201).json(newBook);
};

// עדכון ספר
exports.updateBook = (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");
    Object.assign(book, req.body);
    res.json(book);
};

exports.borrowBook = (req, res) => {
    const { id } = req.params; 
    const { userId } = req.body; 

    const book = books.find(b => b.id === parseInt(id));
    const user = users.find(u => u.id === parseInt(userId));

    if (!book || !user) return res.status(404).send("ספר או משתמש לא נמצאו");
    if (book.isBorrowed) return res.status(400).send("הספר כבר מושאל");

    book.isBorrowed = true;
    book.borrowingHistory.push({ date: new Date(), userId });
    user.borrowedBooks.push(book.id); // עדכון המשתמש

    res.json({ message: "השאלה בוצעה", book, user });
};

exports.deleteBook = (req, res) => {
    const index = books.findIndex(b => b.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("הספר לא נמצא");
    books.splice(index, 1);
    res.send("הספר נמחק");
};

exports.returnBook = (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send("הספר לא נמצא");

    book.isBorrowed = false;
    res.json({ message: "הספר הוחזר בהצלחה", book });
};