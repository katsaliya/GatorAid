console.log('Tutor Dashboard JS loaded!');

// Notification system
function showNotification(message, type = 'info') {
    const colors = {
        success: 'bg-green-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500',
        error: 'bg-red-500'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-xl shadow-xl z-50 animate-slide-in`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Load tutor profile
function loadTutorProfile() {
    const savedProfile = localStorage.getItem('tutorProfile');
    if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        
        // Update welcome message
        const welcomeElement = document.getElementById('welcomeMessage');
        if (welcomeElement && profile.fullName) {
            welcomeElement.textContent = `Welcome back, ${profile.fullName}! 👋`;
        }
        
        return profile;
    }
    return null;
}

// Load student bookings
function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('studentBookings') || '[]');
    const tutorProfile = loadTutorProfile();
    if (!tutorProfile) return [];
    
    const tutorEmail = tutorProfile.email;
    return bookings.filter(b => b.tutorId === tutorEmail || b.tutorName === tutorProfile.fullName);
}

// Render today's schedule
function renderTodaySchedule() {
    const container = document.getElementById('todaySchedule');
    const bookings = loadBookings();
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(b => b.sessionDate === today);
    
    if (todayBookings.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-slate-500">
                <div class="text-4xl mb-2">📭</div>
                <div class="text-sm">No sessions scheduled for today</div>
            </div>
        `;
        return;
    }
    
    todayBookings.sort((a, b) => a.sessionTime.localeCompare(b.sessionTime));
    const colors = ['blue', 'green', 'purple', 'indigo', 'pink'];
    
    container.innerHTML = todayBookings.map((booking, index) => {
        const color = colors[index % colors.length];
        const [hour, minute] = booking.sessionTime.split(':');
        const hourNum = parseInt(hour);
        const period = hourNum >= 12 ? 'PM' : 'AM';
        const displayHour = hourNum > 12 ? hourNum - 12 : (hourNum === 0 ? 12 : hourNum);
        
        return `
            <div class="flex items-start gap-4 p-4 bg-${color}-50 border-l-4 border-${color}-500 rounded-lg">
                <div class="text-center">
                    <div class="text-2xl font-bold text-${color}-600">${displayHour}:${minute}</div>
                    <div class="text-xs text-slate-600">${period}</div>
                </div>
                <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                        <h3 class="font-bold text-slate-900">Student Booking</h3>
                        <span class="px-2 py-1 bg-${color}-100 text-${color}-700 text-xs rounded-full">
                            ${booking.learningPreference === 'virtual' ? '💻 Virtual' : '🏫 In-Person'}
                        </span>
                    </div>
                    <p class="text-sm text-slate-600">${booking.subject}</p>
                    ${booking.additionalInfo ? `<p class="text-xs text-slate-500 mt-1">Notes: ${booking.additionalInfo}</p>` : ''}
                </div>
                <button onclick="startSession('${booking.timestamp}')" class="bg-${color}-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-${color}-700 transition">
                    Start Session
                </button>
            </div>
        `;
    }).join('');
}

// Render completed sessions
function renderCompletedSessions() {
    const tbody = document.querySelector('tbody');
    if (!tbody) return;
    
    const bookings = loadBookings();
    const today = new Date().toISOString().split('T')[0];
    const pastBookings = bookings.filter(b => b.sessionDate < today).slice(0, 5);
    
    if (pastBookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="py-8 text-center text-slate-500">No completed sessions yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = pastBookings.map(booking => {
        const date = new Date(booking.sessionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        return `
            <tr class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 text-sm text-slate-900">Student</td>
                <td class="py-3 text-sm text-slate-600">${booking.subject}</td>
                <td class="py-3 text-sm text-slate-600">${date}</td>
                <td class="py-3 text-sm text-slate-600">1 hr</td>
            </tr>
        `;
    }).join('');
}

// Render pending requests
function renderPendingRequests() {
    const container = document.getElementById('pendingRequests');
    const badge = document.querySelector('.bg-red-500');
    const bookings = loadBookings();
    const today = new Date().toISOString().split('T')[0];
    const futureBookings = bookings.filter(b => b.sessionDate > today).slice(0, 3);
    
    if (badge) {
        badge.textContent = futureBookings.length;
        badge.classList.toggle('hidden', futureBookings.length === 0);
    }
    
    if (futureBookings.length === 0) {
        container.innerHTML = '<div class="text-center py-8 text-slate-500"><div class="text-4xl mb-2">✓</div><div class="text-sm">No pending requests</div></div>';
        return;
    }
    
    container.innerHTML = futureBookings.map((booking, index) => {
        const date = new Date(booking.sessionDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        const [hour, minute] = booking.sessionTime.split(':');
        const hourNum = parseInt(hour);
        const period = hourNum >= 12 ? 'PM' : 'AM';
        const displayHour = hourNum > 12 ? hourNum - 12 : (hourNum === 0 ? 12 : hourNum);
        
        return `
            <div id="request-${index + 1}" class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">S</div>
                    <h3 class="font-bold text-slate-900 text-sm">Student</h3>
                </div>
                <p class="text-xs text-slate-600 mb-1"><strong>Subject:</strong> ${booking.subject}</p>
                <p class="text-xs text-slate-600 mb-3"><strong>Time:</strong> ${date} at ${displayHour}:${minute} ${period}</p>
                <div class="flex gap-2">
                    <button onclick="acceptRequest(${index + 1}, 'Student', '${booking.timestamp}')" class="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-green-700 transition">Accept</button>
                    <button onclick="declineRequest(${index + 1}, 'Student', '${booking.timestamp}')" class="flex-1 bg-gray-200 text-slate-700 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-gray-300 transition">Decline</button>
                </div>
            </div>
        `;
    }).join('');
}

// Render messages
function renderMessages() {
    const messagesSection = Array.from(document.querySelectorAll('h2')).find(h2 => h2.textContent.includes('Recent Messages'));
    if (!messagesSection) return;
    
    const container = messagesSection.closest('.bg-white').querySelector('.space-y-4');
    if (!container) return;
    
    const tutorProfile = loadTutorProfile();
    if (!tutorProfile) {
        container.innerHTML = '<div class="text-center py-8 text-slate-500"><div class="text-4xl mb-2">💬</div><div class="text-sm">Please complete your profile first</div></div>';
        return;
    }
    
    const allMessages = JSON.parse(localStorage.getItem('tutorMessages') || '[]');
    const myMessages = allMessages.filter(msg => 
        msg.tutorId === tutorProfile.email || 
        msg.tutorName === tutorProfile.fullName ||
        msg.tutorId === localStorage.getItem('userEmail')
    );
    
    console.log('My messages:', myMessages.length);
    
    if (myMessages.length === 0) {
        container.innerHTML = '<div class="text-center py-8 text-slate-500"><div class="text-4xl mb-2">💬</div><div class="text-sm">No messages yet</div></div>';
        return;
    }
    
    myMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const recentMessages = myMessages.slice(0, 5);
    const colors = ['blue', 'green', 'purple', 'indigo', 'pink', 'orange'];
    
    container.innerHTML = recentMessages.map((msg, index) => {
        const color = colors[index % colors.length];
        const timeAgo = getTimeAgo(new Date(msg.timestamp));
        const initials = getInitials(msg.studentName);
        
        return `
            <div class="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition cursor-pointer" onclick="openMessageDetail('${msg.id}')">
                <div class="w-12 h-12 bg-${color}-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">${initials}</div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between mb-1">
                        <h3 class="font-bold text-slate-900">${msg.studentName}</h3>
                        <span class="text-xs text-slate-500">${timeAgo}</span>
                    </div>
                    <p class="text-sm font-semibold text-slate-700 mb-1">${msg.subject}</p>
                    <p class="text-sm text-slate-600 truncate">${msg.message}</p>
                </div>
                ${!msg.read ? `<div class="w-2 h-2 bg-${color}-500 rounded-full flex-shrink-0"></div>` : ''}
            </div>
        `;
    }).join('');
}

// Helper functions
function getInitials(name) {
    if (!name) return 'S';
    const parts = name.split(' ');
    return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.substring(0, 2).toUpperCase();
}

function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
}

// Open message detail - THIS IS THE CORRECT ONE
function openMessageDetail(messageId) {
    const allMessages = JSON.parse(localStorage.getItem('tutorMessages') || '[]');
    const messageIndex = allMessages.findIndex(m => m.id === messageId);
    
    if (messageIndex >= 0) {
        const message = allMessages[messageIndex];
        message.read = true;
        allMessages[messageIndex] = message;
        localStorage.setItem('tutorMessages', JSON.stringify(allMessages));
        
        showMessageModal(message);
        renderMessages();
    }
}

// Show message modal
function showMessageModal(message) {
    const modalHTML = `
        <div id="messageDetailModal" class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 sticky top-0 z-10">
                    <div class="flex items-center justify-between mb-2">
                        <h2 class="text-2xl font-bold">Message from ${message.studentName}</h2>
                        <button onclick="closeMessageDetailModal()" class="text-white hover:text-gray-200 text-4xl font-bold leading-none">&times;</button>
                    </div>
                    <p class="text-blue-100 text-sm">${message.studentEmail}</p>
                    <p class="text-blue-200 text-xs mt-1">${new Date(message.timestamp).toLocaleString()}</p>
                </div>
                
                <div class="p-6">
                    <div class="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg mb-6">
                        <h3 class="font-bold text-slate-900 mb-2 text-lg">${message.subject}</h3>
                        <p class="text-slate-700 whitespace-pre-wrap">${message.message}</p>
                    </div>
                    
                    <div class="border-t pt-6">
                        <h3 class="font-bold text-slate-900 mb-4">↩️ Reply to ${message.studentName}</h3>
                        <form onsubmit="handleReplySubmit(event, '${message.id}')" class="space-y-4">
                            <textarea id="replyMessage" required rows="6" placeholder="Write your reply here..." class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition resize-none"></textarea>
                            <div class="flex gap-3">
                                <button type="button" onclick="closeMessageDetailModal()" class="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold">Cancel</button>
                                <button type="submit" class="flex-[2] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition">📤 Send Reply</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    setTimeout(() => document.getElementById('replyMessage')?.focus(), 100);
}

// Handle reply
function handleReplySubmit(event, originalMessageId) {
    event.preventDefault();
    
    const allMessages = JSON.parse(localStorage.getItem('tutorMessages') || '[]');
    const originalMessage = allMessages.find(m => m.id === originalMessageId);
    if (!originalMessage) return;
    
    const replyText = document.getElementById('replyMessage').value.trim();
    if (!replyText) return;
    
    const tutorProfile = loadTutorProfile();
    const tutorEmail = localStorage.getItem('userEmail');
    const tutorName = localStorage.getItem('userName') || tutorProfile?.fullName || 'Tutor';
    
    const replyMessage = {
        id: Date.now().toString(),
        studentId: originalMessage.studentEmail,
        studentEmail: originalMessage.studentEmail,
        studentName: originalMessage.studentName,
        tutorId: tutorEmail,
        tutorName: tutorName,
        subject: 'Re: ' + originalMessage.subject,
        message: replyText,
        timestamp: new Date().toISOString(),
        read: false,
        isFromTutor: true
    };
    
    const studentMessages = JSON.parse(localStorage.getItem('studentMessages') || '[]');
    studentMessages.push(replyMessage);
    localStorage.setItem('studentMessages', JSON.stringify(studentMessages));
    
    console.log('✅ Reply sent!', replyMessage);
    showNotification('✅ Reply sent successfully!', 'success');
    closeMessageDetailModal();
}

function closeMessageDetailModal() {
    document.getElementById('messageDetailModal')?.remove();
}

// Action functions
function startSession(sessionId) { showNotification('Starting session... Opening Zoom link!', 'success'); }
function acceptRequest(requestId, studentName, timestamp) {
    const requestEl = document.getElementById(`request-${requestId}`);
    if (requestEl) {
        requestEl.innerHTML = '<div class="p-4 bg-green-50 border border-green-200 rounded-lg text-center"><div class="text-green-600 font-bold mb-1">✓ Accepted!</div></div>';
        setTimeout(() => { requestEl.remove(); renderPendingRequests(); }, 2000);
    }
    showNotification(`Booking accepted!`, 'success');
}

function declineRequest(requestId, studentName, timestamp) {
    const bookings = JSON.parse(localStorage.getItem('studentBookings') || '[]');
    localStorage.setItem('studentBookings', JSON.stringify(bookings.filter(b => b.timestamp !== timestamp)));
    document.getElementById(`request-${requestId}`)?.remove();
    renderPendingRequests();
    showNotification(`Booking declined`, 'info');
}

function addAvailability() { 
    showAddAvailabilityModal() 
};
function viewCalendar() {
    showCalendarView() 
};

// Initialize
window.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing tutor dashboard...');
    loadTutorProfile();
    renderTodaySchedule();
    renderCompletedSessions();
    renderPendingRequests();
    renderMessages();
    console.log('Dashboard initialized!');
});