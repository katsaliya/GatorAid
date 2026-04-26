console.log('Dashboard Switcher JS loaded!');

// ===== DASHBOARD SWITCHER FUNCTIONALITY =====

// DOM Elements
const dashboardSwitcher = document.getElementById('dashboardSwitcher');
const dashboardSwitcherBtn = document.getElementById('dashboardSwitcherBtn');
const dashboardDropdown = document.getElementById('dashboardDropdown');
const dashboardLabel = document.getElementById('dashboardLabel');
const dashboardIcon = document.getElementById('dashboardIcon');
const studentCheck = document.getElementById('studentCheck');
const tutorCheck = document.getElementById('tutorCheck');
const mobileDashboardSwitcher = document.getElementById('mobileDashboardSwitcher');

// Check if user is an approved tutor and show/hide switcher
function initDashboardSwitcher() {
    
    const userRole = localStorage.getItem('userRole');
    const isTutor = userRole === 'tutor';
    
    if (isTutor) {
        // Show the dashboard switcher
        if (dashboardSwitcher) {
            dashboardSwitcher.classList.remove('hidden');
        }
        if (mobileDashboardSwitcher) {
            mobileDashboardSwitcher.classList.remove('hidden');
        }
        
        // Set current dashboard based on URL
        updateCurrentDashboard();
    }
    
    // LATER: Uncomment this code when backend is ready
    /*
    const tutorStatus = localStorage.getItem('userTutorStatus');
    let isApprovedTutor = tutorStatus === 'approved';
    
    try {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        if (userData.is_tutor === true || userData.isTutor === true) {
            isApprovedTutor = true;
        }
    } catch (e) {}
    
    if (isApprovedTutor) {
        if (dashboardSwitcher) dashboardSwitcher.classList.remove('hidden');
        if (mobileDashboardSwitcher) mobileDashboardSwitcher.classList.remove('hidden');
        updateCurrentDashboard();
    }
    */
}

// Update the switcher to show current dashboard
function updateCurrentDashboard() {
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('tutor-dashboard') || currentPath.includes('tutor-')) {
        // On tutor dashboard
        if (dashboardLabel) dashboardLabel.textContent = 'Tutor';
        if (dashboardIcon) {
            dashboardIcon.classList.remove('fa-th-large');
            dashboardIcon.classList.add('fa-chalkboard-teacher');
        }
        if (studentCheck) studentCheck.classList.add('hidden');
        if (tutorCheck) tutorCheck.classList.remove('hidden');
    } else {
        // On student dashboard or other pages
        if (dashboardLabel) dashboardLabel.textContent = 'Student';
        if (dashboardIcon) {
            dashboardIcon.classList.remove('fa-chalkboard-teacher');
            dashboardIcon.classList.add('fa-th-large');
        }
        if (studentCheck) studentCheck.classList.remove('hidden');
        if (tutorCheck) tutorCheck.classList.add('hidden');
    }
}

// Toggle dropdown visibility
function toggleDashboardDropdown() {
    if (dashboardDropdown) {
        dashboardDropdown.classList.toggle('hidden');
    }
}

// Close dropdown when clicking outside
function handleOutsideClick(event) {
    if (dashboardSwitcher && !dashboardSwitcher.contains(event.target)) {
        if (dashboardDropdown) {
            dashboardDropdown.classList.add('hidden');
        }
    }
}

// Event Listeners
if (dashboardSwitcherBtn) {
    dashboardSwitcherBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDashboardDropdown();
    });
}

document.addEventListener('click', handleOutsideClick);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dashboardDropdown) {
        dashboardDropdown.classList.add('hidden');
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', initDashboardSwitcher);

// Also run immediately in case DOM is already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initDashboardSwitcher();
}

// ===== HELPER FUNCTIONS FOR TESTING =====

// Simulate becoming an approved tutor (for testing)
window.becomeTutor = function() {
    localStorage.setItem('userTutorStatus', 'approved');
    console.log('You are now an approved tutor! Refresh to see the dashboard switcher.');
    location.reload();
};

// Remove tutor status (for testing)
window.removeTutorStatus = function() {
    localStorage.removeItem('userTutorStatus');
    console.log('Tutor status removed. Refresh to hide the dashboard switcher.');
    location.reload();
};

// Check current status
window.checkTutorStatus = function() {
    const status = localStorage.getItem('userTutorStatus');
    console.log('Current tutor status:', status || 'none');
    return status;
};

console.log('Dashboard Switcher Debug Commands:');
console.log('  becomeTutor() - Simulate approved tutor');
console.log('  removeTutorStatus() - Remove tutor status');
console.log('  checkTutorStatus() - Check current status');