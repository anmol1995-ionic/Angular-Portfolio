const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

app.post('/login', (req, res) => {
    const token = jwt.sign({ user: "demo" }, "secret");
    res.json({ token });
});

app.get('/', (req, res) => {
    res.send("Node.js Auth API Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
