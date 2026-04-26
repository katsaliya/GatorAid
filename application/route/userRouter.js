const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');

// GET /api/users/me (PROTECTED)
// URL parameters: none
// Query parameters: none
// Response: JSON with current user info
router.get('/me', userController.getCurrentUser);

// GET /api/users/:id
// URL parameters: id
// Query parameters: none
// Response: JSON with user profile data
router.get('/:id', userController.getUserById);

// PATCH /api/users/me (PROTECTED)
// URL parameters: none
// Body: fullName (optional), email (optional)
// Response: JSON with success status
router.patch('/me', userController.updateProfile);

// PATCH /api/users/me/password (PROTECTED)
// URL parameters: none
// Body: currentPassword, newPassword
// Response: JSON with success status
router.patch('/me/password', userController.updatePassword);

// PATCH /api/users/me/image (PROTECTED)
// URL parameters: none
// Body: imageUrl
// Response: JSON with success status and imageUrl
router.patch('/me/image', userController.updateProfileImage);

module.exports = router;
