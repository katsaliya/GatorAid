const express = require('express');
const router = express.Router();
const tutorController = require('../controller/tutorController');

// GET /api/tutors/profile/me (PROTECTED)
// URL parameters: none
// Query parameters: none
// Response: JSON with tutor's full profile data
router.get('/profile/me', tutorController.getOwnProfile);

// PATCH /api/tutors/profile/me (PROTECTED)
// URL parameters: none
// Body: bio, primarySubject, availability, subjects, fullName (optional)
// Response: JSON with success status
router.patch('/profile/me', tutorController.updateProfile);

// POST /api/tutors/apply (PROTECTED)
// URL parameters: none
// Body: bio, primarySubject, availability, subjects
// Response: JSON with success status and tutorId
router.post('/apply', tutorController.createProfile);

// GET /api/tutors
// URL parameters: none
// Query parameters: category (optional), q (optional), rating (optional)
// Response: JSON array of matching tutors
router.get('/', tutorController.searchTutors);

// GET /api/tutors/:id
// URL parameters: id
// Query parameters: none
// Response: JSON with tutor profile data
router.get('/:id', tutorController.getTutorProfile);

// POST /api/tutors/:id/approve
// URL parameters: id
// Query parameters: none
// Response: JSON with success status
router.post("/:id/approve", tutorController.approveProfile);

// GET /api/tutors/subjects
// URL parameters: none
// Query parameters: none
// Response: JSON with count and array of subjects
router.get('/subjects', tutorController.getAllSubjects);

module.exports = router;
