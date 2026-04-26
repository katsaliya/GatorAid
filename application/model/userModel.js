const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { JWT_SECRET } = require("../../credentials/secrets.json");

const pool = require("./database.js");

const userModel = {};

// PUBLIC FUNCTIONS

// create new user (for signup)
userModel.createUser = (fullName, email, password, callback) => {
	// split fullName into firstName and lastName
	const nameParts = fullName.trim().split(' ');
	const firstName = nameParts[0];
	const lastName = nameParts.slice(1).join(' ') || nameParts[0];
	
	// hash password before storing
	bcrypt.hash(password, 10, (err, hash) => {
		if (err) return callback(err);
		
		const stmt = "INSERT INTO users (firstName, lastName, email, password, role) VALUES (?, ?, ?, ?, 'student')";
		pool.query(stmt, [firstName, lastName, email, hash], callback);
	});
};

// get user by ID (for dashboards - returns API-formatted fields)
userModel.getUserById = (userId, callback) => {
	const stmt = `
		SELECT 
			userId as id,
			CONCAT(firstName, ' ', lastName) as name,
			email,
			role,
			profileImage as imageUrl,
			activeStatus
		FROM users 
		WHERE userId = ?
	`;
	pool.query(stmt, [userId], callback);
};

// get user by email (for login - returns raw fields for authentication)
userModel.getUserByEmail = (email, callback) => {
	const stmt = `
		SELECT 
			userId,
			firstName,
			lastName,
			email,
			password,
			role,
			profileImage,
			activeStatus
		FROM users 
		WHERE email = ?
	`;
	pool.query(stmt, [email], callback);
};

// get user by session token
userModel.getUserByToken = (token, callback) => {
	jwt.verify(token, JWT_SECRET, (err, user) => {
		if (err) return callback(err);

		const stmt = `
			SELECT 
				userId,
				firstName,
				lastName,
				email,
				password,
				role,
				profileImage,
				activeStatus
			FROM users 
			WHERE userId = ?
		`;
		pool.query(stmt, [user.userId], callback);
	});
};

// check if email exists (for signup validation)
userModel.emailExists = (email, callback) => {
	const stmt = "SELECT userId FROM users WHERE email = ?";
	pool.query(stmt, [email], (error, results) => {
		if (error) return callback(error);
		callback(null, results.length > 0);
	});
};

// Update user password
userModel.updatePassword = (userId, newPassword, callback) => {
	bcrypt.hash(newPassword, 10, (err, hash) => {
		if (err) return callback(err);
		
		const stmt = "UPDATE users SET password = ? WHERE userId = ?";
		pool.query(stmt, [hash, userId], callback);
	});
};

// validate password
userModel.validatePassword = (plainPassword, hashedPassword, callback) => {
	bcrypt.compare(plainPassword, hashedPassword, callback);
};

// update user profile image
userModel.updateProfileImage = (userId, imagePath, callback) => {
	const stmt = "UPDATE users SET profileImage = ? WHERE userId = ?";
	pool.query(stmt, [imagePath, userId], callback);
};

// update user name
userModel.updateUserName = (userId, fullName, callback) => {
	const nameParts = fullName.trim().split(' ');
	const firstName = nameParts[0];
	const lastName = nameParts.slice(1).join(' ') || nameParts[0];
	
	const stmt = "UPDATE users SET firstName = ?, lastName = ? WHERE userId = ?";
	pool.query(stmt, [firstName, lastName, userId], callback);
};

// update user status (admin function)
userModel.updateUserStatus = (userId, status, callback) => {
	const stmt = "UPDATE users SET activeStatus = ? WHERE userId = ?";
	pool.query(stmt, [status, userId], callback);
};

// get all users (admin function - with API-formatted fields)
userModel.getAllUsers = (callback) => {
	const stmt = `
		SELECT 
			userId as id,
			CONCAT(firstName, ' ', lastName) as name,
			email,
			role,
			profileImage as imageUrl,
			activeStatus
		FROM users 
		ORDER BY userId ASC
	`;
	pool.query(stmt, callback);
};

// get users by role (with API-formatted fields)
userModel.getUsersByRole = (role, callback) => {
	const stmt = `
		SELECT 
			userId as id,
			CONCAT(firstName, ' ', lastName) as name,
			email,
			role,
			profileImage as imageUrl,
			activeStatus
		FROM users 
		WHERE role = ?
		ORDER BY userId ASC
	`;
	pool.query(stmt, [role], callback);
};

module.exports = userModel;
