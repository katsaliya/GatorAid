console.log('Become a Tutor JS loaded!');

// DOM Elements
const form = document.getElementById('tutorApplicationForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');
const requirementsCard = document.querySelector('.requirements-card');
const applicationCard = document.querySelector('.application-card');

// Form fields
const gpaInput = document.getElementById('gpa');
const experienceInput = document.getElementById('experience');
const whyTutorInput = document.getElementById('whyTutor');
const subjectCheckboxes = document.querySelectorAll('input[name="subjects"]');
const otherCheckbox = document.querySelector('input[value="Other"]');
const otherSubjectContainer = document.getElementById('otherSubjectContainer');
const otherSubjectInput = document.getElementById('otherSubject');

otherCheckbox.addEventListener('change', function() {
    if (this.checked) {
        otherSubjectContainer.style.display = 'block';
        otherSubjectInput.required = true;
    } else {
        otherSubjectContainer.style.display = 'none';
        otherSubjectInput.required = false;
        otherSubjectInput.value = '';
    }
});
// Validation functions
function validateGPA() {
    const gpa = parseFloat(gpaInput.value);
    if (isNaN(gpa)) {
        showError(gpaInput, 'Please enter your GPA');
        return false;
    }
    if (gpa < 3.0) {
        showError(gpaInput, 'Minimum GPA of 3.0 is required');
        return false;
    }
    if (gpa > 4.0) {
        showError(gpaInput, 'GPA cannot exceed 4.0');
        return false;
    }
    clearError(gpaInput);
    return true;
}

function validateSubjects() {
    const checked = document.querySelectorAll('input[name="subjects"]:checked');
    const subjectsGrid = document.querySelector('.subjects-grid');
    
    if (checked.length === 0) {
        // Add error styling to the grid
        subjectsGrid.style.border = '2px solid #ef4444';
        subjectsGrid.style.borderRadius = '12px';
        subjectsGrid.style.padding = '8px';
        
        // Show error message if not already there
        let errorEl = subjectsGrid.parentNode.querySelector('.error-message');
        if (!errorEl) {
            errorEl = document.createElement('span');
            errorEl.className = 'error-message';
            errorEl.textContent = 'Please select at least one subject';
            subjectsGrid.parentNode.appendChild(errorEl);
        }
        return false;
    }
    
    // Check if "Other" is selected but no subject specified
    const otherCheckbox = document.querySelector('input[value="Other"]');
    const otherSubjectInput = document.getElementById('otherSubject');
    
    if (otherCheckbox.checked && otherSubjectInput.value.trim() === '') {
        showError(otherSubjectInput, 'Please specify the subject');
        return false;
    }
    
    // Clear errors
    subjectsGrid.style.border = 'none';
    subjectsGrid.style.padding = '0';
    const errorEl = subjectsGrid.parentNode.querySelector('.error-message');
    if (errorEl) errorEl.remove();
    
    if (otherSubjectInput) {
        clearError(otherSubjectInput);
    }
    
    return true;
}
function validateTextarea(input, minLength, fieldName) {
    const value = input.value.trim();
    if (value.length === 0) {
        showError(input, `Please fill out this field`);
        return false;
    }
    if (value.length < minLength) {
        showError(input, `Please write at least ${minLength} characters (currently ${value.length})`);
        return false;
    }
    clearError(input);
    return true;
}

function showError(input, message) {
    input.classList.add('error');
    
    // Remove existing error message
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) existingError.remove();
    
    // Add new error message
    const errorEl = document.createElement('span');
    errorEl.className = 'error-message';
    errorEl.textContent = message;
    input.parentNode.appendChild(errorEl);
}

function clearError(input) {
    input.classList.remove('error');
    const errorEl = input.parentNode.querySelector('.error-message');
    if (errorEl) errorEl.remove();
}

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isGPAValid = validateGPA();
    const isSubjectsValid = validateSubjects();
    const isExperienceValid = validateTextarea(experienceInput, 50, 'experience');
    const isWhyTutorValid = validateTextarea(whyTutorInput, 50, 'reason');
    
    if (!isGPAValid || !isSubjectsValid || !isExperienceValid || !isWhyTutorValid) {
        // Scroll to first error
        const firstError = document.querySelector('.error, .error-message');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }
    
    // Gather form data
   // Gather form data
const selectedSubjects = Array.from(document.querySelectorAll('input[name="subjects"]:checked'))
    .map(cb => {
        // If "Other" is selected, use the custom input value instead
        if (cb.value === 'Other') {
            return otherSubjectInput.value.trim();
        }
        return cb.value;
    });
    
    const applicationData = {
        gpa: parseFloat(gpaInput.value),
        subjects: selectedSubjects,
        experience: experienceInput.value.trim(),
        whyTutor: whyTutorInput.value.trim(),
        status: 'pending',
        submittedAt: new Date().toISOString()
    };
    
    console.log('Application Data:', applicationData);
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    
    try {
        // Try to submit to backend API
        const response = await fetch('/api/tutor-application', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(applicationData)
        });
        
        if (response.ok) {
            console.log('Application submitted to server successfully!');
        } else {
            // If API fails, store in localStorage as fallback
            throw new Error('API not available');
        }
    } catch (error) {
        console.log('API not available, storing in localStorage for now');
        
        // Store in localStorage (temporary for frontend demo)
        const existingApplications = JSON.parse(localStorage.getItem('tutorApplications') || '[]');
        applicationData.id = Date.now();
        existingApplications.push(applicationData);
        localStorage.setItem('tutorApplications', JSON.stringify(existingApplications));
        
        // Also store that current user has applied
        localStorage.setItem('userTutorStatus', 'pending');
    }
    
    // Show success message
    requirementsCard.style.display = 'none';
    applicationCard.style.display = 'none';
    successMessage.style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Real-time validation on blur
gpaInput.addEventListener('blur', validateGPA);
experienceInput.addEventListener('blur', () => validateTextarea(experienceInput, 50, 'experience'));
whyTutorInput.addEventListener('blur', () => validateTextarea(whyTutorInput, 50, 'reason'));

// Clear error on focus
[gpaInput, experienceInput, whyTutorInput].forEach(input => {
    input.addEventListener('focus', () => clearError(input));
});

// Check if user already has pending application
function checkExistingApplication() {
    const status = localStorage.getItem('userTutorStatus');
    
    if (status === 'pending') {
        // Show pending message instead of form
        requirementsCard.innerHTML = `
            <h2 class="requirements-title">⏳ Application Pending</h2>
            <p style="color: #64748b; font-size: 1rem; line-height: 1.6;">
                You have already submitted a tutor application. It is currently under review.
            </p>
            <p style="color: #64748b; font-size: 0.9375rem; margin-top: 1rem;">
                You'll receive an email notification once an admin has reviewed your application.
            </p>
            <a href="/" class="back-home-btn" style="display: inline-block; margin-top: 1.5rem; background: #1e293b; color: white; padding: 12px 24px; border-radius: 10px; text-decoration: none;">
                Back to Home
            </a>
        `;
        requirementsCard.style.background = '#fef3c7';
        requirementsCard.style.borderColor = '#fcd34d';
        applicationCard.style.display = 'none';
    }
    
    if (status === 'approved') {
        // Redirect to tutor dashboard or show message
        requirementsCard.innerHTML = `
            <h2 class="requirements-title">✅ You're Already a Tutor!</h2>
            <p style="color: #64748b; font-size: 1rem; line-height: 1.6;">
                Your tutor application has been approved. You can access your tutor dashboard now.
            </p>
            <a href="/tutor-dashboard" class="back-home-btn" style="display: inline-block; margin-top: 1.5rem; background: #059669; color: white; padding: 12px 24px; border-radius: 10px; text-decoration: none;">
                Go to Tutor Dashboard
            </a>
        `;
        requirementsCard.style.background = '#d1fae5';
        requirementsCard.style.borderColor = '#6ee7b7';
        applicationCard.style.display = 'none';
    }
}

// Run on page load
checkExistingApplication();

// Helper functions for testing (accessible from console)
window.resetTutorApplication = function() {
    localStorage.removeItem('userTutorStatus');
    localStorage.removeItem('tutorApplications');
    location.reload();
};

window.viewTutorApplications = function() {
    return JSON.parse(localStorage.getItem('tutorApplications') || '[]');
};

window.approveApplication = function() {
    localStorage.setItem('userTutorStatus', 'approved');
    location.reload();
};

console.log('Debug helpers available: resetTutorApplication(), viewTutorApplications(), approveApplication()');