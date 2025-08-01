const express = require('express');
const app = express();
const port = 3000;

app.use(express.static(__dirname));
app.use(express.json());

app.post('/submit', (req, res) => {
  console.log('Feedback Received:', req.body);
  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
