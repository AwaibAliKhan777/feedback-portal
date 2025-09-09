const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 3000;
const FILE = 'feedback.json';

app.use(cors());
app.use(express.json());

// Ensure feedback.json exists
if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([], null, 2));
}

// Get all feedbacks
app.get('/feedbacks', (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

// POST new feedback
app.post('/feedbacks', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const data = JSON.parse(fs.readFileSync(FILE));
    data.push({ name, email, message, createdAt: new Date().toISOString() });
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.json({ success: true });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
