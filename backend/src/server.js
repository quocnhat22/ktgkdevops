require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error("DB error:", err);
    } else {
        console.log("Connected DB");
    }
});

// health
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

// about
app.get('/about', (req, res) => {
    res.json({
        name: "Trần QUốc Nhật",
        studentId: "2251220046",
        class: "CNTT"
    });
});

// get users
app.get('/users', (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

// add user
app.post('/users', (req, res) => {
    const { name } = req.body;
    db.query("INSERT INTO users(name) VALUES(?)", [name], (err) => {
        if (err) return res.status(500).send(err);
        res.send("OK");
    });
});

app.listen(process.env.PORT, () => {
    console.log("Server running");
});