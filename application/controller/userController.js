const userModel = require('../model/userModel');
const userController = {};

// GET CURRENT USER
// GET /api/users/me
userController.getCurrentUser = (req, res) => {
	// const userId = req.user?.userId;
    const token = req.cookies?.token;
	
	if (!token) {
		return res.status(401).json({
			success: false,
			error: error.message
		});
	}
	
	userModel.getUserByToken(token, (error, results) => {
		if (error) {
			return res.status(500).json({
				success: false,
				message: error.message
			});
		}
		
		if (results.length === 0) {
			return res.status(404).json({
				success: false,
				error: error.message
			});
		}
		
        const user = results[0];
        res.json({
            id: user.userId,
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
            role: user.role,
            imageUrl: user.profileImage,
            activeStatus: user.activeStatus
        });
	});
};

// GET user by id (public profile)
// GET /api/users/:id
userController.getUserById = (req, res) => {
	const userId = req.params.id;
	
	// validate user ID
	if (!userId || isNaN(userId)) {
		return res.status(400).json({
			success: false,
			error: error.message
		});
	}
	
	userModel.getUserById(userId, (error, results) => {
		if (error) {
			return res.status(500).json({
				success: false,
				message: error.message
			});
		}
		
		if (results.length === 0) {
			return res.status(404).json({
				success: false,
				error: error.message
			});
		}
		
		// Return user profile (already API-formatted)
		res.json(results[0]);
	});
};

// UPDATE USER PROFILE
// PATCH /api/users/me
userController.updateProfile = (req, res) => {
	//const userId = req.user?.userId;
    const token = req.cookies?.token;

	if (!token) {
        return res.status(401).json({ 
            success: false, 
	    error: error.message
        });
	}

    if (!req.body) {
        return res.status(400).json({
            success: false,
	    error: error.message
        });
    };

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
		error: error.message
            });
        }

        const userId = results[0].userId;
        const { fullName, email } = req.body;

        if(!fullName && !email) {
            return res.status(400).json({
                success: false,
		error: error.message
            });
        }

        if (fullName) {
            userModel.updateUserName(userId, fullName, (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
			error: error.message
                    });
                }

                res.json({
                    success: true,
                    message: 'profile updated successfully'
                });
            });
        } else {
            res.json({
                success: true,
                message: 'profile updated successfully'
            });
        }
    })
};

// UPDATE PASSWORD
// PATCH /api/users/me/password
userController.updatePassword = (req, res) => {
	// const userId = req.user?.userId;
    const token = req.cookies?.token;

	if (!token) {
        return res.status(401).json({ 
            success: false, 
	    error: error.message
        });
	}

    if (!req.body) {
        return res.status(400).json({
            success: false,
	    error: error.message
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
		error: error.message
            });
        }

        const userId = results[0].userId;
        const { currentPassword, newPassword } = req.body;

	    // Validation
	    if (!currentPassword || !newPassword) {
		    return res.status(400).json({
			    success: false,
			    error: error.message
		    }); 
	    }
	
	    if (newPassword.length < 8) {
		    return res.status(400).json({
			    success: false,
			    error: error.message
		    });
	    }

        userModel.updatePassword(userId, newPassword, (error) => {
            if (error) {
                return res.status(500).json({
                    success: false,
                    message: error.message
                });
            }

            res.json({
                success: true,
                message: 'password updated successfully'
            });
		});
	});
};

// UPDATE PROFILE IMAGE
// PATCH /api/users/me/image
userController.updateProfileImage = (req, res) => {
	const token = req.cookies?.token;

	if (!token) {
        return res.status(401).json({ 
            success: false, 
	    error: error.message
        });
	}
	
	if (!req.body) {
		return res.status(400).json({
			success: false,
			error: error.message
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
		error: error.message
            });
        }

        const userId = results[0].userId;
        const { imageUrl } = req.body;
        
        // Validation
	    if (!imageUrl) {
		    return res.status(400).json({
			    success: false,
			    error: error.message
		    });
	    }
	
	    userModel.updateProfileImage(userId, imageUrl, (error) => {
		    if (error) {
			    return res.status(500).json({
				    success: false,
				    message: error.message
			    });
		    }
		
		    res.json({
			    success: true,
			    message: 'Profile image updated successfully',
			    imageUrl: imageUrl
		    });
	    });
    });
};

module.exports = userController;
