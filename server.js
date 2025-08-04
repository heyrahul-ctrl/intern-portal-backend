const express = require('express');
const cors = require('cors'); // 👈 IMPORT CORS

const app = express();
app.use(cors()); // 👈 ENABLE CORS FOR ALL ORIGINS

app.get('/api/intern', (req, res) => {
  res.json({
    name: 'Rahul',
    referralCode: 'Rahul2025',
    donationsRaised: 8200,
    rewards: ['Certificate', 'LinkedIn Badge', 'Amazon Coupon']
  });
});

app.listen(5000, () => {
  console.log('✅ Backend running at http://localhost:5000');
});
