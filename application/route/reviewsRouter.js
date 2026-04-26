const express = require('express');
const router = express.Router();
const reviewsController = require('../controller/reviewsController');

// POST /api/reviews
// URL parameters: none
// Body: tutorId, rating, comment
// Response: JSON with success status and reviewId
router.post('/', reviewsController.createReview);

// GET /api/reviews/tutor/:tutorId
// URL parameters: tutorId
// Query parameters: none
// Response: JSON array of reviews for the tutor
router.get('/tutor/:tutorId', reviewsController.getReviewsByTutor);

// PUT /api/reviews/:id
// URL parameters: id
// Body: rating, comment
// Response: JSON with success status
router.put('/:id', reviewsController.updateReview);

// DELETE /api/reviews/:id
// URL parameters: id
// Body: none
// Response: JSON with success status
router.delete('/:id', reviewsController.deleteReview);

module.exports = router;
