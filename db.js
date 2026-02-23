// db.js
let books = [
    { 
        id: 1, 
        name: "מסביב לעולם", 
        category: "מתח", 
        price: 80, 
        isBorrowed: false, 
        borrowingHistory: [] 
    },
    { 
        id: 2, 
        name: "התנקשות", 
        category: "מתח", 
        price: 95, 
        isBorrowed: true, 
        borrowingHistory: [{ date: "2024-01-01", userId: 101 }] 
    }
];

// הוספת users כדי לעמוד בדרישות סעיף 1
let users = [
    { id: 101, name: "משה כהן" },
    { id: 102, name: "שרה לוי" }
];

module.exports = { books, users };