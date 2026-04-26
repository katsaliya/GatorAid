const tutorModel = require('../model/tutorModel');
const userModel = require('../model/userModel');

const tutorController = {};

// SEARCH TUTORS
// GET /api/tutors (search)
tutorController.searchTutors = (req, res) => {
	// extract query parameters
	const category = req.query.category || '';
	const query = req.query.q || '';  // note: API uses 'q', not 'query'
	const rating = req.query.rating ? parseFloat(req.query.rating) : null;
	
	console.log('Searching tutors:', { category, query, rating });
	
	// delegate to model
	tutorModel.searchTutors(category, query, rating, (error, results) => {
		if (error) {
			return res.status(500).json({
				success: false,
				error: 'search failed'
			});
		}
		
		// return formatted response
		res.json({
			count: results.length,
			tutors: results
		});
	});
};

// VIEW TUTOR PROFILE (PUBLIC)
// GET /api/tutors/:id
tutorController.getTutorProfile = (req, res) => {
	const tutorId = req.params.id;
	
	// validate tutor ID
	if (!tutorId || isNaN(tutorId)) {
		return res.status(400).json({
			success: false,
			error: 'invalid tutor ID'
		});
	}
	
	// get tutor profile from model
	tutorModel.getTutorById(tutorId, (error, results) => {
		if (error) {
			return res.status(500).json({
				success: false,
				error: 'dataase error' 
			});
		}
		
		if (results.length === 0) {
			return res.status(404).json({
				success: false,
				error: 'Tutor not found'
			});
		}
		
		// return tutor profile (already formatted by model)
		res.json(results[0]);
	});
};

// EDIT TUTOR PROFILE (OWN PROFILE)
// GET /api/tutors/profile/me
tutorController.getOwnProfile = (req, res) => {
	// get tutor ID from JWT token (set by auth middleware)
	// for testing without auth: const tutorId = req.query.userId || req.user?.userId;
	const token = req.cookies?.token;
	
	if (!token) {
		return res.status(401).json({
			success: false,
			error: 'Authentication required'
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

        const tutorId = results[0].userId;

        // get profile for editing
	    tutorModel.getTutorProfileForEdit(tutorId, (error, results) => {
		    if (error) {
			    return res.status(500).json({
				    success: false,
				    error: "Failed to perform edit"
			    });
		    }

            if (results.length === 0) {
			    return res.status(404).json({
				    success: false,
				    error: 'Profile not found'
			    });
		    }

            // return profile (already formatted by model)
		    res.json(results[0])
        });
	});
};

// PATCH /api/tutors/profile/me
tutorController.updateProfile = (req, res) => {
	// get tutor ID from JWT token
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

        const tutorId = results[0].userId;
        const data = req.body;

        // validation - check required fields
	    if (!data.bio || !data.primarySubject) {
		    return res.status(400).json({
			    success: false,
			    error: 'Bio and primary subject are required'
		    });
	    }

        // update user name if provided
	    if (data.fullName) {
		    tutorModel.updateUserName(tutorId, data.fullName, (error) => {
			    if (error) {
				    console.error('Error updating name:', error);
				    // Continue anyway - name update is not critical
			    }
		    });
	    }

        // update tutor profile
	    tutorModel.updateTutorProfile(tutorId, data, (error) => {
		    if (error) {
			    return res.status(500).json({
				    success: false,
				    error: error.message
			    });
		    }

            res.json({
                success: true
            });
        });
	});
};

// CREATE TUTOR PROFILE (UNAPPROVED)
// POST /api/tutors/apply
tutorController.createProfile = (req, res) => {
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

        const userId = results[0].userId;
        const data = req.body;

        // validation - check required fields
	    if (!data.bio || !data.primarySubject || !data.availability) {
		    return res.status(400).json({
			    success: false,
			    error: 'Bio, primary subject, and availability are required'
		    });
	    }
	
	    // create tutor profile
	    tutorModel.createTutorProfile(userId, data, (error, result) => {
		    if (error) {
			    // check for duplicate key error (user already has tutor profile)
			    if (error.code === 'ER_DUP_ENTRY') {
				    return res.status(400).json({
					    success: false,
					    error: 'Tutor profile already exists'
				    });
			    }
			
			    return res.status(500).json({
				    success: false,
				    error: error.message
			    });
		    }  
		
		    res.status(201).json({
			    success: true,
			    tutorId: userId
		    });
	    });
    });
};

// APPROVE TUTOR PROFILE
// POST /api/tutors/:id/approve
tutorController.approveProfile = (req, res) => {
	const tutorId = req.params.id;

	// get tutor ID from JWT token
	const token = req.cookies?.token;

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

        if (results[0].role != "admin") {
			return res.status(401).json({
				success: false,
				error: "unauthorized"
			});
		}

	    tutorModel.approveTutorProfile(tutorId, (error) => {
		    if (error) {
				return res.status(500).json({
					success: false,
					error: error.message
				});
		    }

			res.json({
				success: true
			});
	    });
	});
};

// HELPER ENDPOINTS
// GET /api/subjects (get all subjects for dropdowns)
tutorController.getAllSubjects = (req, res) => {
	tutorModel.getAllSubjects((error, results) => {
		if (error) {
			return res.status(500).json({
				success: false,
				error: error.message
			});
		}
		
		res.json({
			count: results.length,
			subjects: results
		});
	});
};

module.exports = tutorController;
