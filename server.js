const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        return res.send('<h2>Invalid input</h2><a href="/">Back</a>');
    }

    const bmi = weight / (height * height);
    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'orange';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 29.9) {
        category = 'Overweight';
        color = 'yellow';
    } else {
        category = 'Obese';
        color = 'red';
    }

    res.send(`
    <html>
    <head><link rel="stylesheet" href="/style.css"></head>
    <body>
      <h1>Your BMI: ${bmi.toFixed(2)}</h1>
      <h2 style="color:${color}">${category}</h2>
      <a href="/">Calculate again</a>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
