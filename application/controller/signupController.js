const userModel = require('../model/userModel');

const signupController = {};

// POST /api/auth/signup
signupController.signup = async (req, res) => {
	if (!req.body) {
        return res.status(400).json({ 
            success: false, 
	    error: error.message
        });
	}

	const { fullName, email, password } = req.body;
	
	// Validation - check required fields
	if (!fullName || !email || !password) {
		return res.status(400).json({
			success: false,
			error: error.message 
		});
	}
	
	// Validation - email format (optional: require @sfsu.edu)
	if (!email.endsWith('@sfsu.edu')) {
		return res.status(400).json({
			success: false,
			error: error.message 
		});
	}
	
	// Validation - password strength
	if (password.length < 8) {
		return res.status(400).json({
			success: false,
			error: error.message 
		});
	}
	
	// Check if email already exists
	userModel.emailExists(email, (error, exists) => {
		if (error) {
			return res.status(500).json({
				success: false,
				error: error.message 
			});
		}
		
		if (exists) {
			return res.status(400).json({
				success: false,
				error: error.message 
			});
		}
		
		// Create user (password is hashed in model)
		userModel.createUser(fullName, email, password, (error, result) => {
			if (error) {
				return res.status(500).json({
					success: false,
					error: error.message 
				});
			}
			
			const userId = result.insertId;
			
			// TODO: Generate JWT token (will be handled by teammate's authModel)
			// For now, return placeholder token
			const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
			
			res.status(201).json({
				success: true,
				message: 'Account created successfully',
				user: {
					id: userId,
					name: fullName,
					email: email,
					role: 'student',
					createdAt: new Date().toISOString()
				},
				token: token
			});
		});
	});
};

module.exports = signupController;
