// Mobile menu toggle
document.getElementById('mobile-menu-btn')?.addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// Profile dropdown toggle
const profileButton = document.getElementById('profileButton');
const profileDropdown = document.getElementById('profileDropdown');

profileButton?.addEventListener('click', function(e) {
    e.stopPropagation();
    profileDropdown.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    if (!profileButton?.contains(e.target)) {
        profileDropdown?.classList.remove('show');
    }
});

// Populate dropdown based on login state
document.addEventListener('DOMContentLoaded', function() {
    const userRole = localStorage.getItem('userRole');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');
    
    const profileDropdown = document.getElementById('profileDropdown');
    const mobileProfileMenu = document.getElementById('mobileProfileMenu');
    const profileIcon = document.getElementById('profileIcon');
    
    if (isLoggedIn === 'true') {
        // User is logged in
        
        const userImage = localStorage.getItem('userImage');
const firstLetter = userName ? userName.charAt(0).toUpperCase() : 'U';

if (profileIcon) {
    if (userImage) {
        profileIcon.innerHTML = `<img src="/${userImage}" class="w-10 h-10 rounded-full object-cover" alt="${userName}">`;
    } else {
        profileIcon.innerHTML = `<span class="text-xl">${firstLetter}</span>`;
    }
}
        
        // Determine dashboard link based on role
        let dashboardLink = '/student-dashboard';
        let dashboardText = 'Student Dashboard';
        let dashboardIcon = 'fa-user';
        let roleText = 'Student';
        
        if (userRole === 'tutor') {
            dashboardLink = '/tutor-dashboard';
            dashboardText = 'Tutor Dashboard';
            dashboardIcon = 'fa-chalkboard-teacher';
            roleText = 'Tutor';
        }
        
        // Desktop dropdown content
        if (profileDropdown) {
            profileDropdown.innerHTML = `
                <div class="profile-dropdown-header">
                    <div class="user-name">${userName || 'User'}</div>
                    <div class="user-role">${roleText}</div>
                </div>
                <a href="${dashboardLink}" class="profile-dropdown-item">
                    <i class="fas ${dashboardIcon}"></i>
                    ${dashboardText}
                </a>
             
                <div class="profile-dropdown-divider"></div>
                <a onclick="logout()" class="profile-dropdown-item logout-item">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </a>
            `;
        }
        
        // Mobile menu content
        if (mobileProfileMenu) {
            mobileProfileMenu.innerHTML = `
                <div class="text-slate-100 font-bold mb-2">${userName || 'User'}</div>
                <div class="text-slate-400 text-sm mb-3">${roleText}</div>
                <a href="${dashboardLink}" class="block text-slate-100 hover:text-indigo-400 font-medium py-2">
                    <i class="fas ${dashboardIcon} mr-2"></i> ${dashboardText}
                </a>
                <a href="/settings" class="block text-slate-100 hover:text-indigo-400 font-medium py-2">
                    <i class="fas fa-cog mr-2"></i> Settings
                </a>
                <button onclick="logout()" class="block w-full text-left text-red-400 hover:text-red-300 font-medium py-2">
                    <i class="fas fa-sign-out-alt mr-2"></i> Logout
                </button>
            `;
        }
        
    } else {
        // User is NOT logged in
        
        // Desktop dropdown content
        if (profileDropdown) {
            profileDropdown.innerHTML = `
                <div class="profile-dropdown-header">
                    <div class="user-name">Welcome!</div>
                    <div class="user-role">Join Gator Aid</div>
                </div>
                <a href="/login" class="profile-dropdown-item">
                    <i class="fas fa-sign-in-alt"></i>
                    Login
                </a>
                <a href="/signup" class="profile-dropdown-item">
                    <i class="fas fa-user-plus"></i>
                    Sign Up
                </a>
            `;
        }
        
        // Mobile menu content
        if (mobileProfileMenu) {
            mobileProfileMenu.innerHTML = `
                <a href="/login" class="block text-slate-100 hover:text-indigo-400 font-medium py-2">
                    <i class="fas fa-sign-in-alt mr-2"></i> Login
                </a>
                <a href="/signup" class="block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 text-center mt-2">
                    <i class="fas fa-user-plus mr-2"></i> Sign Up
                </a>
            `;
        }
    }
});

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Only clear login status, keep account data
        localStorage.removeItem('isLoggedIn');
        
        alert('✅ Logged out successfully!');
        window.location.href = '/';
    }
}