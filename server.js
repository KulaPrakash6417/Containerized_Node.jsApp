// server.js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

// CPU-intensive task
app.get('/cpu-intensive', (req, res) => {
    const start = Date.now();
    let result = 0;
    for (let i = 0; i < 1e8; i++) {
        result += i;
    }
    const end = Date.now();
    res.send(`CPU-intensive task completed in ${end - start} ms with result: ${result}`);
});

// Memory-intensive task
app.get('/memory-intensive', (req, res) => {
    const start = Date.now();
    const memoryHog = new Array(1e7).fill('Memory Intensive Task');
    const end = Date.now();
    res.send(`Memory-intensive task completed in ${end - start} ms. Allocated memory size: ${memoryHog.length * 4 / (1024 * 1024)} MB`);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
