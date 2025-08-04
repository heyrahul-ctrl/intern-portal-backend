const express = require('express');
const router = express.Router();
const userData = require('../data/user.json');

// GET /api/user → return dummy user data
router.get('/user', (req, res) => {
  res.json(userData);
});

module.exports = router;
