const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.get('/status', (req, res) => {
    res.json({status: 'up'});
});

app.listen(PORT, () => console.log(`backend running ${PORT}`));