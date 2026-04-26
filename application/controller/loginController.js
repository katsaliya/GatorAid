const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../../credentials/secrets.json");

const userModel = require('../model/userModel');
const loginController = {}

// user login
loginController.login = (req, res) => {
	if (!req.body) {
        return res.status(400).json({ 
            success: false, 
            error: 'missing body'
        });
	}

    const { email, password } = req.body;

    // validate required fields
    if (!email || !password) {
        return res.status(400).json({ 
            success: false, 
            error: 'missing fields'
        });
    }
    // get user by email
    userModel.getUserByEmail(email, (error, results) => {
        if (error) {
            return res.status(500).json({ 
                success: false, 
                error: 'database error'
            });
        }
        if (results.length === 0) {
            return res.status(401).json({ 
                success: false, 
                error: 'invalid credentials'
            });
        }
        const user = results[0];

        // check if user is suspended
        if (user.activeStatus === 'suspended') {
            return res.status(403).json({ 
                success: false, 
                error: 'account suspended'
            });
       }
        // validate password
        userModel.validatePassword(password, user.password, (error, isValid) => {
            if (error) {
                return res.status(500).json({ 
                    success: false, 
                    error: 'password not valid'
                });
            }
            if (!isValid) {
                return res.status(401).json({ 
                    success: false, 
                    error: 'invalid credentials'
                });
            }

			const token = jwt.sign({
				userId: user.userId,
				role: user.role
			}, JWT_SECRET, { expiresIn: "12h" });

			res.cookie("token", token);

            res.json({
                success: true,
                user: {
                    id: user.userId,
                    name: `${user.firstName} ${user.lastName}`,
                    email: user.email,
                    role: user.role,
                    imageUrl: user.profileImage,
                    activeStatus: user.activeStatus
                }
            });
        });
    });
};

module.exports = loginController;
