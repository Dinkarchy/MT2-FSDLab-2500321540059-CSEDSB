
const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {
    fs.readFile('index.html', 'utf8', (err, data) => {
        if (err) {
            res.send('Error reading HTML file');
        } else {
            res.send(data);
        }
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

