const pool = require("./database.js");

const sessionModel = {};

// get upcoming sessions for a student
sessionModel.getUpcomingSessions = (studentId, callback) => {
	const stmt = `
		SELECT 
			s.sessionId as id,
			s.startDate as date,
			DATE_FORMAT(s.startDate, '%h:%i %p') as time,
			TIMESTAMPDIFF(MINUTE, s.startDate, s.endDate) as duration,
			sub.subjectName as subject,
			s.sessionStatus as status,
			'Virtual' as location,
			tp.tutorId,
			CONCAT(u.firstName, ' ', u.lastName) as tutorName,
			u.profileImage as tutorImageUrl
		FROM sessions s
		JOIN tutorProfiles tp ON s.tutorId = tp.tutorId
		JOIN users u ON tp.tutorId = u.userId
		JOIN subjects sub ON s.subjectId = sub.subjectId
		WHERE s.studentId = ? 
		AND s.sessionStatus = 'ongoing'
		AND s.startDate > NOW()
		ORDER BY s.startDate ASC
	`;
	
	pool.query(stmt, [studentId], (error, results) => {
		if (error) return callback(error);
		
		// format results to match API spec
		const sessions = results.map(session => ({
			id: session.id,
			tutor: {
				id: session.tutorId,
				name: session.tutorName,
				imageUrl: session.tutorImageUrl
			},
			subject: session.subject,
			date: session.date,
			time: session.time,
			duration: session.duration,
			location: session.location,
			status: session.status
		}));
		
		callback(null, sessions);
	});
};

// get today's sessions for a tutor
sessionModel.getTodaySessions = (tutorId, callback) => {
	const stmt = `
		SELECT 
			s.sessionId as id,
			DATE_FORMAT(s.startDate, '%h:%i %p') as time,
			TIMESTAMPDIFF(MINUTE, s.startDate, s.endDate) as duration,
			sub.subjectName as subject,
			'Binary Trees' as topic,
			s.sessionStatus as status,
			'virtual' as type,
			'https://zoom.us/j/123456789' as meetingLink,
			'Library Room 204' as location,
			s.studentId,
			CONCAT(u.firstName, ' ', u.lastName) as studentName,
			CONCAT(UPPER(LEFT(u.firstName, 1)), UPPER(LEFT(u.lastName, 1))) as studentInitials
		FROM sessions s
		JOIN users u ON s.studentId = u.userId
		JOIN subjects sub ON s.subjectId = sub.subjectId
		WHERE s.tutorId = ?
		AND s.sessionStatus = 'ongoing'
		AND DATE(s.startDate) = CURDATE()
		ORDER BY s.startDate ASC
	`;
	
	pool.query(stmt, [tutorId], (error, results) => {
		if (error) return callback(error);
		
		// Format results to match API spec
		const sessions = results.map(session => ({
			id: session.id,
			student: {
				id: session.studentId,
				name: session.studentName,
				initials: session.studentInitials
			},
			subject: session.subject,
			topic: session.topic,
			time: session.time,
			duration: session.duration,
			type: session.type,
			status: session.status,
			meetingLink: session.meetingLink,
			location: session.location
		}));
		
		callback(null, sessions);
	});
};

// get completed sessions for tutor
sessionModel.getCompletedSessions = (tutorId, limit, callback) => {
	const stmt = `
		SELECT 
			s.sessionId as id,
			CONCAT(u.firstName, ' ', u.lastName) as studentName,
			s.studentId,
			sub.subjectName as subject,
			DATE_FORMAT(s.startDate, '%Y-%m-%d') as date,
			TIMESTAMPDIFF(MINUTE, s.startDate, s.endDate) as duration
		FROM sessions s
		JOIN users u ON s.studentId = u.userId
		JOIN subjects sub ON s.subjectId = sub.subjectId
		WHERE s.tutorId = ?
		AND s.sessionStatus = 'completed'
		ORDER BY s.startDate DESC
		LIMIT ?
	`;
	
	pool.query(stmt, [tutorId, limit || 10], callback);
};

// get single session by ID
sessionModel.getSessionById = (sessionId, callback) => {
	const stmt = `
		SELECT 
			s.*,
			sub.subjectName,
			CONCAT(stu.firstName, ' ', stu.lastName) as studentName,
			CONCAT(tut.firstName, ' ', tut.lastName) as tutorName
		FROM sessions s
		JOIN subjects sub ON s.subjectId = sub.subjectId
		JOIN users stu ON s.studentId = stu.userId
		JOIN users tut ON s.tutorId = tut.userId
		WHERE s.sessionId = ?
	`;
	
	pool.query(stmt, [sessionId], callback);
};

// create a new session (from booking)
sessionModel.createSession = (studentId, tutorId, subjectId, startDate, endDate, callback) => {
	const stmt = `
		INSERT INTO sessions (studentId, tutorId, subjectId, startDate, endDate, sessionStatus)
		VALUES (?, ?, ?, ?, ?, 'ongoing')
	`;
	
	pool.query(stmt, [studentId, tutorId, subjectId, startDate, endDate], callback);
};

// start a session (change status)
sessionModel.startSession = (sessionId, callback) => {
	const stmt = `
		UPDATE sessions 
		SET sessionStatus = 'ongoing'
		WHERE sessionId = ?
	`;
	
	pool.query(stmt, [sessionId], callback);
};

// complete a session
sessionModel.completeSession = (sessionId, callback) => {
	const stmt = `
		UPDATE sessions 
		SET sessionStatus = 'completed',
			endDate = NOW()
		WHERE sessionId = ?
	`;
	
	pool.query(stmt, [sessionId], callback);
};

// cancel a session
sessionModel.cancelSession = (sessionId, callback) => {
	const stmt = `
		UPDATE sessions 
		SET sessionStatus = 'canceled'
		WHERE sessionId = ?
	`;
	
	pool.query(stmt, [sessionId], callback);
};

// get sessions for a specific date (for availability checking)
sessionModel.getSessionsByDate = (tutorId, date, callback) => {
	const stmt = `
		SELECT sessionId, startDate, endDate
		FROM sessions
		WHERE tutorId = ?
		AND DATE(startDate) = DATE(?)
		AND sessionStatus IN ('ongoing', 'confirmed')
	`;
	
	pool.query(stmt, [tutorId, date], callback);
};

module.exports = sessionModel;
