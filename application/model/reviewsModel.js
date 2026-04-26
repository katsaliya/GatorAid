const pool = require("./database.js");
const reviewsModel = {};

// create new review
reviewsModel.createReview = (studentId, tutorId, rating, comment, callback) => {
    const stmt = "INSERT INTO reviews (studentId, tutorId, rating, comment) VALUES (?, ?, ?, ?)";
    pool.query(stmt, [studentId, tutorId, rating, comment], callback);
};

// get all reviews for a tutor
reviewsModel.getReviewsByTutor = (tutorId, callback) => {
    const stmt = "SELECT * FROM reviews WHERE tutorId = ? ORDER BY timestamp DESC";
    pool.query(stmt, [tutorId], callback);
};

// get review by ID
reviewsModel.getReviewById = (reviewId, callback) => {
    const stmt = "SELECT tutorId FROM reviews WHERE reviewId = ?";
    pool.query(stmt, [reviewId], callback);
};

// update review
reviewsModel.updateReview = (reviewId, rating, comment, callback) => {
    const stmt = "UPDATE reviews SET rating = ?, comment = ? WHERE reviewId = ?";
    pool.query(stmt, [rating, comment, reviewId], callback);
};

// delete review
reviewsModel.deleteReview = (reviewId, callback) => {
    const stmt = "DELETE FROM reviews WHERE reviewId = ?";
    pool.query(stmt, [reviewId], callback);
};

module.exports = reviewsModel;