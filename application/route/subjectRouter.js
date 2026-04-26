const express = require('express');
const router = express.Router();
const subjectController = require('../controller/subjectController');

// GET /api/subjects
// URL parameters: none
// Query parameters: none
// Response: JSON array of all subjects
router.get('/', subjectController.getAllSubjects);

module.exports = router;
