const pool = require("./database.js");

const realTimeModel = {};

// get all available tutors currently online
realTimeModel.getAvailableTutors = async (category, searchQuery, callback) => {
    let stmt = `SELECT tp.*, 
                CONCAT(u.firstName, ' ', u.lastName) as name,
                u.profileImage as imageUrl
                FROM tutorProfiles tp
                JOIN users u ON tp.tutorId = u.userId
                WHERE tp.verificationStatus = 'approved'`;
    
    let constraints = [];
    let params = [];

    if (category) {
        constraints.push("tp.major = ?");
        params.push(category);
    }

    if (searchQuery) {
        constraints.push("(tp.bio LIKE ?)");
        params.push("%" + searchQuery + "%");
    }

    if (constraints.length) {
        stmt += " AND " + constraints.join(" AND ");
    }

    stmt += " ORDER BY tp.ratingAverage DESC";
    pool.query(stmt, params, callback);
};

// get tutor info
realTimeModel.getTutorRealtimeInfo = async (tutorId, callback) => {
    let stmt = `SELECT tp.*, 
                CONCAT(u.firstName, ' ', u.lastName) as name,
                u.profileImage as imageUrl
                FROM tutorProfiles tp
                JOIN users u ON tp.tutorId = u.userId
                WHERE tp.tutorId = ?`;
    pool.query(stmt, [tutorId], callback);
};

// get session by ID
realTimeModel.getSessionById = async (sessionId, callback) => {
    let stmt = `SELECT s.*, 
                CONCAT(u1.firstName, ' ', u1.lastName) as studentName,
                CONCAT(u2.firstName, ' ', u2.lastName) as tutorName,
                tp.major as tutorCategory,
                sub.subjectName
                FROM sessions s
                JOIN users u1 ON s.studentId = u1.userId
                JOIN tutorProfiles tp ON s.tutorId = tp.tutorId
                JOIN users u2 ON tp.tutorId = u2.userId
                JOIN subjects sub ON s.subjectId = sub.subjectId
                WHERE s.sessionId = ?`;
    pool.query(stmt, [sessionId], callback);
};

module.exports = realTimeModel;

