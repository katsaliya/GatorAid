console.log('LOGIN.JS LOADED!');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (!loginForm) {
        console.error('Login form not found!');
        return;
    }
    
    console.log('Login form found!');
    
   loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    console.log('Login attempt:', email);

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            console.log('✅ LOGIN SUCCESSFUL!');
            
            // Store session data
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            localStorage.setItem('userEmail', data.user.email);
            localStorage.setItem('userName', data.user.name);
            localStorage.setItem('userId', data.user.id);
            localStorage.setItem('userRole', data.user.role);
            localStorage.setItem('userImage', data.user.imageUrl);

            if (data.user.role === 'tutor') {
                localStorage.setItem('userTutorStatus', 'approved');
            }

            alert(`✅ Welcome back, ${data.user.name}!`);
            window.location.href = '/student-dashboard';
        } else {
            console.log('❌ LOGIN FAILED:', data.error);
            alert('❌ Login failed: ' + (data.error || 'Invalid credentials'));
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('❌ Login failed. Server error.');
    }
});
});