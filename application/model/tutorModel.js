const pool = require("./database.js");

const tutorModel = {};

// PRIVATE HELPER FUNCTIONS

const _getTutorSubjects = (tutorId, callback) => {
	const stmt = `
		SELECT 
			s1.subjectName as subject1Name,
			s2.subjectName as subject2Name,
			s3.subjectName as subject3Name,
			s4.subjectName as subject4Name,
			s5.subjectName as subject5Name
		FROM tutorProfiles tp
		LEFT JOIN subjects s1 ON tp.subject1 = s1.subjectId
		LEFT JOIN subjects s2 ON tp.subject2 = s2.subjectId
		LEFT JOIN subjects s3 ON tp.subject3 = s3.subjectId
		LEFT JOIN subjects s4 ON tp.subject4 = s4.subjectId
		LEFT JOIN subjects s5 ON tp.subject5 = s5.subjectId
		WHERE tp.tutorId = ?
	`;
	
	pool.query(stmt, [tutorId], (error, results) => {
		if (error) return callback(error);
		
		if (results.length === 0) {
			return callback(null, []);
		}
		
		// convert subject columns to array, filtering out nulls
		const subjects = [
			results[0].subject1Name,
			results[0].subject2Name,
			results[0].subject3Name,
			results[0].subject4Name,
			results[0].subject5Name
		].filter(subject => subject !== null);
		
		callback(null, subjects);
	});
};

const _getTutorProfileData = (tutorId, includeUnverified, nameField, imageField, callback) => {
	let stmt = `
		SELECT 
			tp.tutorId as id,
			CONCAT(u.firstName, ' ', u.lastName) as ${nameField},
			u.email,
			u.profileImage as ${imageField},
			tp.major,
			tp.bio,
			tp.ratingAverage as rating,
			tp.totalReviews as reviewCount,
			tp.availability,
			tp.verificationStatus
		FROM tutorProfiles tp
		JOIN users u ON tp.tutorId = u.userId
		WHERE tp.tutorId = ?
	`;
	 
	// only filter by verification status if not including unverified
	if (!includeUnverified) {
		stmt += " AND tp.verificationStatus = 'approved'";
	}
	
	pool.query(stmt, [tutorId], (error, results) => {
		if (error) return callback(error);
		
		if (results.length === 0) {
			return callback(null, []);
		}
		
		// get subjects for this tutor
		_getTutorSubjects(tutorId, (error, subjects) => {
			if (error) return callback(error);
			
			// add subjects to result
			results[0].subjects = subjects;
			callback(null, results);
		});
	});
};

// PUBLIC FUNCTIONS

// search tutors with filters (for search page)
tutorModel.searchTutors = (category, query, rating, callback) => {
	let stmt = `
		SELECT 
			tp.tutorId as id,
			CONCAT(u.firstName, ' ', u.lastName) as name,
			tp.bio,
			tp.major as category,
			tp.ratingAverage as rating,
			tp.totalReviews as reviewCount,
			u.profileImage as imageUrl
		FROM tutorProfiles tp
		JOIN users u ON tp.tutorId = u.userId
		WHERE tp.verificationStatus = 'approved'
	`;
	console.log('=== SEARCH TUTORS CALLED ===');
    console.log('SQL:', stmt);
	let params = [];
	
	if (category && category.trim() !== '') {
		stmt += " AND tp.major = ?";
		params.push(category);
	}
	
	if (query && query.trim() !== '') {
		stmt += " AND (tp.bio LIKE ? OR CONCAT(u.firstName, ' ', u.lastName) LIKE ?)";
		params.push(`%${query}%`, `%${query}%`);
	}
	
	if (rating) {
		stmt += " AND tp.ratingAverage >= ?";
		params.push(rating);
	}
	
	stmt += " ORDER BY tp.ratingAverage DESC, tp.totalReviews DESC";
	
	pool.query(stmt, params, callback);
};

// get single tutor by ID (for public profile view)
tutorModel.getTutorById = (tutorId, callback) => {
	// Pass 'name' and 'imageUrl' as field names for public view
	_getTutorProfileData(tutorId, false, 'name', 'imageUrl', callback);
};

// get tutor's own profile (for editing)
tutorModel.getTutorProfileForEdit = (tutorId, callback) => {
	// pass 'fullName' and 'photoUrl' as field names for edit view
	_getTutorProfileData(tutorId, true, 'fullName', 'photoUrl', (error, results) => {
		if (error) return callback(error);
		
		if (results.length === 0) {
			return callback(null, []);
		}
		
		// for edit view, rename 'major' to 'primarySubject'
		const tutor = results[0];
		tutor.primarySubject = tutor.major;
		delete tutor.major;
		
		callback(null, results);
	});
};

// update tutor profile
tutorModel.updateTutorProfile = (tutorId, data, callback) => {
	// only update fields that exist in your schema
	const stmt = `
		UPDATE tutorProfiles 
		SET bio = ?,
			major = ?,
			availability = ?
		WHERE tutorId = ?
	`;
	
	const params = [
		data.bio,
		data.primarySubject || data.major,
		data.availability,
		tutorId
	];
	
	pool.query(stmt, params, (error, result) => {
		if (error) return callback(error);
		
		// if subjects array is provided, update subject columns
		if (data.subjects && Array.isArray(data.subjects)) {
			tutorModel.updateTutorSubjects(tutorId, data.subjects, callback);
		} else {
			callback(null, result);
		}
	});
};

// approve tutor profile
tutorModel.approveTutorProfile = (tutorId, callback) => {
	// only update fields that exist in your schema
	const stmt = `
		UPDATE tutorProfiles 
		SET verificationStatus = 'approved'
		WHERE tutorId = ?
	`;
	
	pool.query(stmt, [tutorId], callback);
};

// update tutor subjects (subject1-subject5 columns)
tutorModel.updateTutorSubjects = (tutorId, subjectsArray, callback) => {
	// subjectsArray should be array of subject IDs
	// pad with nulls if less than 5 subjects
	const subjects = [
		subjectsArray[0] || null,
		subjectsArray[1] || null,
		subjectsArray[2] || null,
		subjectsArray[3] || null,
		subjectsArray[4] || null
	];
	
	const stmt = `
		UPDATE tutorProfiles 
		SET subject1 = ?,
			subject2 = ?,
			subject3 = ?,
			subject4 = ?,
			subject5 = ?
		WHERE tutorId = ?
	`;
	
	pool.query(stmt, [...subjects, tutorId], callback);
};

// update user's full name (helper for profile edit)
tutorModel.updateUserName = (userId, fullName, callback) => {
	const nameParts = fullName.trim().split(' ');
	const firstName = nameParts[0];
	const lastName = nameParts.slice(1).join(' ') || nameParts[0];
	
	const stmt = "UPDATE users SET firstName = ?, lastName = ? WHERE userId = ?";
	pool.query(stmt, [firstName, lastName, userId], callback);
};

// create tutor profile (unapproved)
tutorModel.createTutorProfile = (userId, data, callback) => {
	// data.subjects should be array of subject IDs
	const subjects = data.subjects || [];
	
	const stmt = `
		INSERT INTO tutorProfiles 
		(tutorId, major, availability, verificationStatus, bio, subject1, subject2, subject3, subject4, subject5)
		VALUES (?, ?, ?, 'unapproved', ?, ?, ?, ?, ?, ?)
	`;
	
	const params = [
		userId,
		data.primarySubject || data.major,
		data.availability,
		data.bio,
		subjects[0] || null,
		subjects[1] || null,
		subjects[2] || null,
		subjects[3] || null,
		subjects[4] || null
	];
	
	pool.query(stmt, params, callback);
};

// update tutor rating (called after new review)
tutorModel.updateRating = (tutorId, callback) => {
	const stmt = `
		UPDATE tutorProfiles tp
		SET 
			totalReviews = (SELECT COUNT(*) FROM reviews WHERE tutorId = ?),
			ratingAverage = (SELECT AVG(rating) FROM reviews WHERE tutorId = ?)
		WHERE tp.tutorId = ?
	`;
	pool.query(stmt, [tutorId, tutorId, tutorId], callback);
};

module.exports = tutorModel;
