console.log('Signup JS loaded!');

// Handle signup
document.getElementById('signupForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('fullName')?.value.trim();
    const email = document.getElementById('email')?.value.trim().toLowerCase();
    const password = document.getElementById('password')?.value;
    const confirmPassword = document.getElementById('confirmPassword')?.value;
    
    console.log('Signup attempt:', { name, email });
    
    // Validation
    if (!name || !email || !password) {
        alert('❌ Please fill in all required fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('❌ Passwords do not match!');
        return;
    }
    
    if (password.length < 8) {
        alert('❌ Password must be at least 8 characters');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    console.log('Existing users:', users.length);
    
    // Check if user already exists
    const existingUser = users.find(u => u.email.toLowerCase() === email);
    if (existingUser) {
        alert('❌ An account with this email already exists!\n\nPlease login instead.');
        return;
    }
    
    // Create new user - EVERYONE starts as a student
    const newUser = {
        name,
        email,
        password,
        is_tutor: false,           // Not a tutor by default
        tutor_status: 'none',      // No application yet
        createdAt: new Date().toISOString()
    };
    
    // Add to users array
    users.push(newUser);
    
    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));
    
    console.log('✅ User created:', newUser);
    console.log('Total users now:', users.length);
    
    // Set session data for immediate login
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', name);
    
    alert(`✅ Account created successfully!\n\nWelcome, ${name}!\n\nYou can apply to become a tutor from the homepage.`);
    
    // Always redirect to student dashboard
    window.location.href = '/student-dashboard';
});