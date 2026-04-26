const pool = require("./database.js");

const messageModel = {};

// get recent messages for a user (student or tutor)
messageModel.getRecentMessages = (userId, limit, callback) => {
	const stmt = `
		SELECT 
			m.messageId as id,
			m.senderId,
			CONCAT(u.firstName, ' ', u.lastName) as fromName,
			u.profileImage as fromImageUrl,
			CONCAT(UPPER(LEFT(u.firstName, 1)), UPPER(LEFT(u.lastName, 1))) as fromInitials,
			SUBSTRING(m.messageBody, 1, 50) as preview,
			m.timestamp,
			FALSE as unread
		FROM messages m
		JOIN users u ON m.senderId = u.userId
		WHERE m.receiverId = ?
		ORDER BY m.timestamp DESC
		LIMIT ?
	`;
	
	pool.query(stmt, [userId, limit || 5], (error, results) => {
		if (error) return callback(error);
		
		// Format results to match API spec
		const messages = results.map(msg => ({
			id: msg.id,
			from: {
				id: msg.senderId,
				name: msg.fromName,
				imageUrl: msg.fromImageUrl,
				initials: msg.fromInitials
			},
			preview: msg.preview,
			timestamp: msg.timestamp,
			unread: msg.unread
		}));
		
		callback(null, messages);
	});
};

// send a message
messageModel.sendMessage = (senderId, receiverId, subject, body, callback) => {
	// Generate or get threadId (simplified - combines user IDs)
	const threadId = Math.min(senderId, receiverId) * 10000 + Math.max(senderId, receiverId);
	
	const stmt = `
		INSERT INTO messages (threadId, senderId, receiverId, messageBody)
		VALUES (?, ?, ?, ?)
	`;
	
	pool.query(stmt, [threadId, senderId, receiverId, body], callback);
};

// get conversation between two users
messageModel.getConversation = (userId1, userId2, callback) => {
	const threadId = Math.min(userId1, userId2) * 10000 + Math.max(userId1, userId2);
	
	const stmt = `
		SELECT 
			m.messageId,
			m.senderId,
			m.receiverId,
			m.messageBody,
			m.timestamp,
			CONCAT(u.firstName, ' ', u.lastName) as senderName,
			u.profileImage as senderImage
		FROM messages m
		JOIN users u ON m.senderId = u.userId
		WHERE m.threadId = ?
		ORDER BY m.timestamp ASC
	`;
	
	pool.query(stmt, [threadId], callback);
};

// get all conversations for a user (threads)
messageModel.getUserThreads = (userId, callback) => {
	const stmt = `
		SELECT DISTINCT
			m.threadId,
			CASE 
				WHEN m.senderId = ? THEN m.receiverId
				ELSE m.senderId
			END as otherUserId,
			CONCAT(u.firstName, ' ', u.lastName) as otherUserName,
			u.profileImage as otherUserImage,
			(SELECT messageBody FROM messages 
			 WHERE threadId = m.threadId 
			 ORDER BY timestamp DESC LIMIT 1) as lastMessage,
			(SELECT timestamp FROM messages 
			 WHERE threadId = m.threadId 
			 ORDER BY timestamp DESC LIMIT 1) as lastMessageTime
		FROM messages m
		JOIN users u ON (
			CASE 
				WHEN m.senderId = ? THEN m.receiverId
				ELSE m.senderId
			END = u.userId
		)
		WHERE m.senderId = ? OR m.receiverId = ?
		GROUP BY m.threadId
		ORDER BY lastMessageTime DESC
	`;
	
	pool.query(stmt, [userId, userId, userId, userId], callback);
};

// mark message as read
messageModel.markAsRead = (messageId, callback) => {
	// note: We don't currently have a 'read' column in messages table
	// placeholder
	const stmt = `
		UPDATE messages 
		SET readStatus = TRUE
		WHERE messageId = ?
	`;
	
	// for now, just callback success since column doesn't exist
	callback(null, { success: true });
};

// get unread message count
messageModel.getUnreadCount = (userId, callback) => {
	// this requires a 'readStatus' column which doesn't exist yet
	// return 0 for now
	callback(null, { count: 0 });
};

// delete a message
messageModel.deleteMessage = (messageId, callback) => {
	const stmt = "DELETE FROM messages WHERE messageId = ?";
	pool.query(stmt, [messageId], callback);
};

module.exports = messageModel;
