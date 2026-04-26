const express = require('express');
const router = express.Router();
const loginController = require('../controller/loginController');

// POST /api/login
// URL parameters: none
// Body: email, password
// Response: JSON with success status and user info
router.post('/', loginController.login);

module.exports = router;
