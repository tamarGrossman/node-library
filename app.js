require('dotenv').config();
const express = require('express');
const app = express();
const bookRoutes = require('./routes/book.route');
const userRoutes = require('./routes/user.route');

app.use(express.json());

app.use('/books', bookRoutes);
app.use('/users', userRoutes);

app.all('/', (req, res) => res.send("Library API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));