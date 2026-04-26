const subjectModel = require("../model/subjectModel");

const subjectController = {};

// HELPER ENDPOINTS
// GET /api/subjects (get all subjects for dropdowns)
subjectController.getAllSubjects = (req, res) => {
	subjectModel.getAllSubjects((error, results) => {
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

module.exports = subjectController
