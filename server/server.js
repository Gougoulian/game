
// Express server for Final Jump Pro v3
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static(__dirname + '/../public'));

// API endpoints
app.get('/api/profile', (req, res) => {
    res.json({ coins: 500, ownedSkins: ["classic", "blue_bolt"], ownedTrails: ["none", "spark"], achievements: [] });
});

app.listen(3000, () => console.log('Final Jump Pro v3 running on http://localhost:3000'));
