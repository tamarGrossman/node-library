// db.js
let books = [
    { id: 1, name: "מסביב לעולם", category: "מתח", price: 80, isBorrowed: false, borrowingHistory: [] },
    { id: 2, name: "התנקשות", category: "מתח", price: 95, isBorrowed: false, borrowingHistory: [] }
];

let users = [
    { 
        id: 101, 
        username: "user1", 
        email: "a@a.com", 
        password: "123", 
        borrowedBooks: [] 
    }
];

module.exports = { books, users };