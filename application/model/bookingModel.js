const pool = require("./database.js");

const bookingModel = {};

// get tutor info by id
bookingModel.getTutorById = async (tutorId, callback) => {
    let stmt = `SELECT tp.*, CONCAT(u.firstName, ' ', u.lastName) as name, u.email 
                FROM tutorProfiles tp 
                JOIN users u ON tp.tutorId = u.userId 
                WHERE tp.tutorId = ?`;
    pool.query(stmt, [tutorId], callback);
};

// get tutor availability for specific days
bookingModel.getTutorAvailability = async (tutorId, callback) => {
    let stmt = `SELECT * FROM tutorAvailability 
                WHERE tutorId = ? 
                ORDER BY FIELD(dayOfWeek, 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'), startTime ASC`;
    pool.query(stmt, [tutorId], callback);
};

// create a booking request
bookingModel.createBooking = async (bookingData, callback) => {
    let stmt = `INSERT INTO bookings
                (studentId, tutorId, subjectId, dateTime, bookingStatus) 
                VALUES (?, ?, ?, ?, 'pending')`;
    let params = [
        bookingData.studentId,
        bookingData.tutorId,
        bookingData.subjectId,
        bookingData.dateTime
    ];
    pool.query(stmt, params, callback);
};

// get booking request by id
bookingModel.getBookingById = async (bookingId, callback) => {
    let stmt = `SELECT b.*,
                CONCAT(u1.firstName, ' ', u1.lastName) as studentName, u1.email as studentEmail,
                CONCAT(u2.firstName, ' ', u2.lastName) as tutorName, u2.email as tutorEmail,
                s.subjectName
                FROM bookings b
                JOIN users u1 ON b.studentId = u1.userId
                JOIN tutorProfiles tp ON b.tutorId = tp.tutorId
                JOIN users u2 ON tp.tutorId = u2.userId
                JOIN subjects s ON b.subjectId = s.subjectId
                WHERE b.bookingId = ?`;
    pool.query(stmt, [bookingId], callback);
};

// update booking status 
bookingModel.updateBookingStatus = async (bookingId, status, callback) => {
    let stmt = "UPDATE bookings SET bookingStatus = ? WHERE bookingId = ?";
    pool.query(stmt, [status, bookingId], callback);
};

// cancel a booking
bookingModel.cancelBooking = async (bookingId, userId, callback) => {
    let stmt = "UPDATE bookings SET bookingStatus = 'canceled' WHERE bookingId = ? AND studentId = ?";
    pool.query(stmt, [bookingId, userId], callback);
};

// get student's bookings
bookingModel.getStudentBookings = async (studentId, callback) => {
    let stmt = `SELECT b.*,
                CONCAT(u.firstName, ' ', u.lastName) as tutorName, tp.major,
                s.subjectName
                FROM bookings b
                JOIN tutorProfiles tp ON b.tutorId = tp.tutorId
                JOIN users u ON tp.tutorId = u.userId
                JOIN subjects s ON b.subjectId = s.subjectId
                WHERE b.studentId = ?
                ORDER BY b.dateTime DESC`;
    pool.query(stmt, [studentId], callback);
};

// get tutor's booking
bookingModel.getTutorBookings = async (tutorId, callback) => {
    let stmt = `SELECT b.*, 
                CONCAT(u.firstName, ' ', u.lastName) as studentName, u.email as studentEmail,
                s.subjectName
                FROM bookings b
                JOIN users u ON b.studentId = u.userId
                JOIN subjects s ON b.subjectId = s.subjectId
                WHERE b.tutorId = ?
                ORDER BY b.dateTime DESC`;
    pool.query(stmt, [tutorId], callback);
};

module.exports = bookingModel;
