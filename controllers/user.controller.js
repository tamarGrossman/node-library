const { users } = require('../db');

exports.signUp = (req, res) => {
    const newUser = { id: users.length + 1, ...req.body, borrowedBooks: [] };
    users.push(newUser);
    res.status(201).json(newUser);
};

exports.signIn = (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return res.status(401).send("אימייל או סיסמה שגויים");
    res.json({ message: "התחברת בהצלחה", user });
};

exports.getAllUsers = (req, res) => res.json(users);