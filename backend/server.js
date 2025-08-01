// server.js const express = require('express'); const cors = require('cors'); const app = express(); const port = 3000;

app.use(cors());

// Dummy user data const user = { name: "Keerthi Martha", referralCode: "keerthi2025", donations: 7235 };

// Dummy leaderboard data const leaderboard = [ { name: "Keerthi Martha", donations: 7235 }, { name: "Anil Reddy", donations: 6450 }, { name: "Megha Rao", donations: 6100 } ];

app.get('/api/user', (req, res) => { res.json(user); });

app.get('/api/leaderboard', (req, res) => { res.json(leaderboard); });

app.listen(port, () => { console.log('Server running at http://localhost:${port}'); 
});