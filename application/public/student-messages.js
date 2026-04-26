console.log('Student Dashboard JS loaded!');

// Load student name
function loadStudentName() {
    const studentName = localStorage.getItem('userName');
    const displayElement = document.getElementById('studentNameDisplay');
    if (displayElement && studentName) {
        displayElement.textContent = studentName;
    }
}

// Load dashboard messages - MATCHING TUTOR STYLE
function loadDashboardMessages() {
    const container = document.getElementById('dashboardMessages');
    
    if (!container) {
        console.error('❌ Dashboard messages container not found!');
        return;
    }
    
    const studentEmail = localStorage.getItem('userEmail');
    
    console.log('Loading dashboard messages for:', studentEmail);
    
    if (!studentEmail) {
        console.log('No student logged in');
        container.innerHTML = `
            <div class="text-center py-8 text-slate-500">
                <div class="text-4xl mb-2">🔒</div>
                <div class="text-sm">Please log in to view messages</div>
            </div>
        `;
        return;
    }
    
    // Get all messages from studentMessages
    const allMessages = JSON.parse(localStorage.getItem('studentMessages') || '[]');
    console.log('Total messages in storage:', allMessages.length);
    
    // Filter messages for this student
    const myMessages = allMessages.filter(msg => 
        msg.studentId === studentEmail || msg.studentEmail === studentEmail
    );
    
    console.log('Dashboard - My messages:', myMessages.length);
    
    if (myMessages.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-slate-500">
                <div class="text-4xl mb-2">📭</div>
                <div class="text-sm">No messages yet</div>
            </div>
        `;
        return;
    }
    
    // Sort by timestamp (newest first) and take only 3
    myMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const recentMessages = myMessages.slice(0, 3);
    
    const colors = ['blue', 'green', 'purple'];
    
    container.innerHTML = recentMessages.map((msg, index) => {
        const color = colors[index % colors.length];
        const timeAgo = getTimeAgo(new Date(msg.timestamp));
        const initials = getInitials(msg.tutorName);
        
        return `
            <div class="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition cursor-pointer" 
                 onclick="window.location.href='/student-messages'">
                <div class="w-12 h-12 bg-${color}-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    ${initials}
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between mb-1">
                        <h3 class="font-bold text-slate-900">${msg.tutorName}</h3>
                        <span class="text-xs text-slate-500">${timeAgo}</span>
                    </div>
                    <p class="text-sm font-semibold text-slate-700 mb-1">${msg.subject || '(No subject)'}</p>
                    <p class="text-sm text-slate-600 truncate">${msg.message}</p>
                </div>
                ${!msg.read ? `<div class="w-2 h-2 bg-${color}-500 rounded-full flex-shrink-0"></div>` : ''}
            </div>
        `;
    }).join('');
    
    console.log('✅ Dashboard messages rendered:', recentMessages.length);
}

// Load reminders
function loadDashboardReminders() {
    const container = document.getElementById('dashboardReminders');
    if (!container) {
        console.error('❌ Reminders container not found');
        return;
    }
    
    const studentEmail = localStorage.getItem('userEmail');
    if (!studentEmail) return;
    
    // Get unread message count
    const allMessages = JSON.parse(localStorage.getItem('studentMessages') || '[]');
    const myMessages = allMessages.filter(msg => 
        (msg.studentId === studentEmail || msg.studentEmail === studentEmail) && !msg.read
    );
    
    const reminders = [];
    
    // Add unread messages reminder
    if (myMessages.length > 0) {
        reminders.push({
            color: 'green',
            title: `${myMessages.length} unread message${myMessages.length > 1 ? 's' : ''}`,
            subtitle: 'From your tutors'
        });
    }
    
    // Add upcoming session reminder (if any)
    const bookings = JSON.parse(localStorage.getItem('studentBookings') || '[]');
    const today = new Date().toISOString().split('T')[0];
    const upcomingBookings = bookings.filter(b => 
        b.studentEmail === studentEmail && b.sessionDate >= today
    );
    
    if (upcomingBookings.length > 0) {
        reminders.push({
            color: 'blue',
            title: 'Upcoming session',
            subtitle: upcomingBookings[0].subject
        });
    }
    
    // Default reminder if nothing
    if (reminders.length === 0) {
        reminders.push({
            color: 'orange',
            title: 'Find a tutor',
            subtitle: 'Get help with your courses'
        });
    }
    
    container.innerHTML = reminders.map(reminder => `
        <div class="bg-white rounded-lg p-3 border border-yellow-200">
            <div class="flex items-start gap-2">
                <div class="w-2 h-2 bg-${reminder.color}-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                    <p class="text-sm font-semibold text-slate-900">${reminder.title}</p>
                    <p class="text-xs text-slate-600">${reminder.subtitle}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Helper functions
function getInitials(name) {
    if (!name) return 'T';
    const parts = name.split(' ');
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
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

// Initialize dashboard
window.addEventListener('DOMContentLoaded', function() {
    console.log('=== Initializing student dashboard ===');
    loadStudentName();
    loadDashboardMessages();
    loadDashboardReminders();
    console.log('=== Student dashboard initialized ===');
});