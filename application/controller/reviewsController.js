const reviewsModel = require('../model/reviewsModel.js');
const tutorModel = require('../model/tutorModel.js');
const userModel = require('../model/userModel.js');
const reviewsController = {};

// create new review
reviewsController.createReview = (req, res) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            error: 'authentication required'
        });
    }

	if (!req.body) {
        return res.status(400).json({ 
            success: false, 
            error: 'missing body'
        });
	}

    userModel.getUserByToken(token, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
        
        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                error: 'invalid token'
            });
        }

        const studentId = results[0].userId;
        const { tutorId, rating, comment } = req.body;

        // validate fields
        if (!tutorId || !rating) {
            return res.status(400).json({
                success: false,
                error: 'tutor ID and rating are required',
            });
        }

        // insert review into DB
        reviewsModel.createReview(studentId, tutorId, rating, comment, (error, results) => {
            if (error) {
                return res.status(500).json({
                    success: false, 
                    error: error.message
                });
            }

            // update tutor rating
            tutorModel.updateRating(tutorId, () => {});
            res.status(201).json({
                success: true,
                data: { reviewId: results.insertId }
            });
        });
    });
};

// get all reviews
reviewsController.getReviewsByTutor = (req, res) => {
    const tutorId = req.params.tutorId;
    reviewsModel.getReviewsByTutor(tutorId, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
};

// update review
reviewsController.updateReview = (req, res) => {
    const token = req.cookies?.token;
    const reviewId = req.params.id;

    if (!token) {
        return res.status(401).json({
            success: false,
            error: 'authentication required'        
        });
    }

	if (!req.body) {
        return res.status(400).json({ 
            success: false, 
            error: 'missing body'
        });
	}

    userModel.getUserByToken(token, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
        
        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                error: 'invalid token'
            });
        }

        const userId = results[0].userId;
        const { rating, comment } = req.body;

        // validate fields
        if (!rating || !comment) {
            return res.status(400).json({
                success: false,
                error: 'rating and comment are required',
            });
        }

        // get current review 
        reviewsModel.getReviewById(reviewId, (error, results) => {
            if (error) {
                return res.status(500).json({
                    success: false, 
                    error: error.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'review not found'
                });
            }

            const review = results[0];

            // verify ownerships
            if (review.studentId !== userId) {
                return res.status(403).json({
                    success: false,
                    error: 'you can only update your own reviews'
                });
            }

            const tutorId = review.tutorId;

            // update review
            reviewsModel.updateReview(reviewId, rating, comment, (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        error: error.message
                    });
                }

                tutorModel.updateRating(tutorId, () => {});
                res.json({
                    success: true,
                });
            });
  
        });
    });
};

// delete review
reviewsController.deleteReview = (req, res) => {
    const token = req.cookies?.token;
    const reviewId = req.params.id;

    if (!token) {
        return res.status(401).json({
            success: false,
            error: 'authentication required'        
        });
    }

    userModel.getUserByToken(token, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                error: 'invalid token'
            });
        }

        const userId = results[0].userId;

        // get tutorId first
        reviewsModel.getReviewById(reviewId, (error, results) => {
            if (error) {
                return res.status(500).json({
                    success: false,
                    error: error.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'review not found',
                });
            }

            const review = results[0];

            // verify ownership
            if (review.studentId !== userId) {
                return res.status(403).json({
                    success: false,
                    error: 'you can only delete your own reviews'
                });
            }

            const tutorId = review.tutorId;

            // delete review
            reviewsModel.deleteReview(reviewId, (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        error: error.message
                    });
                }

                // update tutor rating
                tutorModel.updateRating(tutorId, () => {});
                res.json({
                success: true,
                });
            });
        });
    });
};

module.exports = reviewsController;
