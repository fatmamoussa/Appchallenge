// routes/challengeRoutes.js
const express = require('express');
const router = express.Router();
const {
  getChallenges,
  addChallenge,
  updateChallenge,
  archiveChallenge,
  approveChallenge,
  participate,
  submitProof
} = require('../controllers/challengeController');

// Routes correspondantes
router.get('/', getChallenges);               // GET /api/challenges
router.post('/', addChallenge);               // POST /api/challenges
router.put('/:id', updateChallenge);          // PUT /api/challenges/:id
router.put('/:id/archive', archiveChallenge); // PUT /api/challenges/:id/archive
router.put('/:id/approve', approveChallenge); // PUT /api/challenges/:id/approve
router.post('/:id/participate', participate); // POST /api/challenges/:id/participate
router.post('/submit-proof', submitProof);    // POST /api/challenges/submit-proof

module.exports = router;