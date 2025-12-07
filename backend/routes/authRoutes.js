// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const {
  login,
  register,
  submitProofAuth,
  getSubmissions
} = require('../controllers/authController');

router.post('/login', login);
router.post('/register', register);
router.post('/submit-proof', submitProofAuth);
router.get('/submissions/:name', getSubmissions);

module.exports = router;