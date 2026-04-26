const messageModel = require("../model/messageModel");
const userModel = require("../model/userModel");
const messageController = {};


messageController.getRecentMessages = (req, res) => {
	const token = req.cookies?.token;
	const limit = req.query.limit || 5;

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
		console.log("Get recent messages:", { userId, limit });

		messageModel.getRecentMessages(userId, limit, (err, data) => {
			if (err) {
				return res.status(500).json({
					success: false,
					error: err.message 
				});
			}

			res.json({
				success: true,
				count: data.length,
				data: data
			});	
		});
	});
};

messageController.sendMessage = (req, res) => {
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

		const senderId = results[0].userId;
		const { receiverId, subject, body } = req.body;

		if (!receiverId) {
			return res.status(400).json({
				success: false,
				error: error.message 
			});
		}

		const messageSubject = subject || "";
		const messageBody = body || "";

		messageModel.sendMessage(senderId, receiverId, messageSubject, messageBody, (err) => {
			if (err) {
				return res.status(500).json({
					success: false,
					error: err.message
				});
			}

			res.json({
				success: true
			});	
		});
	});
};

messageController.getConversation = (req, res) => {
	const token = req.cookies?.token;
	const userId2 = req.query.userId2;

	if (!token) {
		return res.status(401).json({
			success: false,
			error: "authentication required"
		});
	}

	if (!userId2) {
		return res.status(400).json({
			success: false,
			error: "other user ID required"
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
                error: "invalid token"
            });
        }
        
        const userId1 = results[0].userId;

		messageModel.getConversation(userId1, userId2, (err, data) => {
			if (err) {
				return res.status(500).json({
					success: false,
					error: err.message
				});
			}

			res.json({
				success: true,
				count: data.length,
				data: data
			});
		});
	});
};

messageController.markAsRead = (req, res) => {
	res.status(500).json({
		success: false,
		error: "Unimplemented"
	});
};

messageController.getUnreadCount = (req, res) => {
	res.status(500).json({
		success: false,
		error: "Unimplemented"
	});
};

messageController.deleteMessage = (req, res) => {
	const token = req.cookies?.token;
	const messageId = req.query.messageId;

	if (!token) {
		return res.status(401).json({
			success: false,
			error: "authentication required"
		});
	}

	if (!messageId) {
		return res.status(400).json({
			success: false,
			error: "message ID specified"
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
				error: "invalid token"
			});
		}
		
		// TODO: verify user owns this message before deleting
		messageModel.deleteMessage(messageId, (err) => {
			if (err) {
				return res.status(500).json({
					success: false,
					error: err.message
				});
			}

			res.json({
				success: true
			});
		});
	});
};

module.exports = messageController;
