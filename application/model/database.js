const mysql = require("mysql");
const credentials = require("../../credentials/database.json");

const dbName = credentials.databases[process.argv[2]];

if (!dbName) {
	throw "Usage: node server.js <production|develop>";
}

const pool = mysql.createPool({
	connectionLimit: 5,
	host: credentials.host,
	user: credentials.user,
	password: credentials.password,
	database: dbName
});

module.exports = pool;
