const pool = require("./database.js");

const subjectModel = {};

// get subject ID by subject name
subjectModel.getSubjectIdByName = (subjectName, callback) => {
	const stmt = "SELECT subjectId FROM subjects WHERE subjectName = ?";
	pool.query(stmt, [subjectName], callback);
};

// get all available subjects
subjectModel.getAllSubjects = (callback) => {
	const stmt = "SELECT subjectId, subjectName, department FROM subjects ORDER BY department, subjectName";
	pool.query(stmt, callback);
};

module.exports = subjectModel;
