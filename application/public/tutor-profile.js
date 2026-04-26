console.log('Tutor Profile JS loaded!');

// Placeholder for image
const PLACEHOLDER = 'https://via.placeholder.com/500/64748b/ffffff?text=No+Photo';

// Get tutor ID from URL
const urlParams = new URLSearchParams(window.location.search);
const tutorId = urlParams.get('id');

// Global variables
let currentTutorId = null;
let currentTutorName = null;

// Load tutor data from localStorage or API
async function loadTutorProfile() {
    if (!tutorId) {
        alert('No tutor ID provided');
        window.history.back();
        return;
    }

    console.log('Loading tutor profile for ID:', tutorId);

    // Try to find tutor in localStorage first
    const localTutors = JSON.parse(localStorage.getItem('localTutors') || '[]');
    const localTutor = localTutors.find(t => 
        t.tutorId === tutorId || 
        t.email === tutorId || 
        t.id === tutorId
    );

    if (localTutor) {
        console.log('Found tutor in localStorage:', localTutor);
        displayTutorProfile(localTutor);
        return;
    }

    // Try to fetch from API
   try {
    const response = await fetch(`/api/tutors/${tutorId}`);
    if (response.ok) {
        const tutor = await response.json();
        console.log('Found tutor from API:', tutor);
        displayTutorProfile(tutor);
        return;
    }
} catch (error) {
    console.log('API unavailable:', error);
}

    // Fallback to placeholder data
    console.log('Using placeholder data');
    const placeholderData = {
        tutorId: tutorId,
        name: 'Dr. Jane Doe',
        major: 'Computer Science',
        university: 'Stanford University',
        title: 'PhD in Computer Science',
        bio: 'PhD in Computer Science with 8 years of teaching experience. Specializing in algorithms, data structures, and programming fundamentals. I believe in making complex concepts simple and accessible for all students.',
        profileImage: null,
        ratingAverage: 4.9,
        rate: 45,
        email: 'jane.doe@university.edu',
        availability: 'Mon-Fri, 2-8 PM',
        subjects: ['Computer Science', 'Python', 'Java', 'Data Structures', 'Algorithms']
    };
    displayTutorProfile(placeholderData);
}

// Display tutor data
function displayTutorProfile(tutor) {
    console.log('Displaying tutor:', tutor);
    
   const avatarSeed = tutorId;
const avatarUrl = `https://api.dicebear.com/7.x/big-ears/svg?seed=${avatarSeed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
const imgSrc = tutor.imageUrl || tutor.profileImage || tutor.profile_picture || tutor.photoUrl || avatarUrl; 
    document.getElementById('tutorImage').src = imgSrc;
    document.getElementById('tutorName').textContent = tutor.name || tutor.tutorName || 'Unknown Tutor';
    document.getElementById('tutorMajor').textContent = tutor.major || tutor.primarySubject || 'General';
    document.getElementById('tutorTitle').textContent = tutor.title || tutor.major || 'Tutor';
    document.getElementById('tutorBio').textContent = tutor.bio || 'No bio available';
   const emailEl = document.getElementById('tutorEmail');
if (emailEl) {
    emailEl.textContent = tutor.email || 'No email';
    emailEl.href = `mailto:${tutor.email || ''}`;
}

    // Load subjects
    const subjects = tutor.subjects || [];
    const subjectsEl = document.getElementById('subjectsList');
if (subjectsEl && subjects.length > 0) {
    const subjectsHTML = subjects.map(subject =>
        `<span class="subject-tag">${subject}</span>`
    ).join(' ');
    subjectsEl.innerHTML = subjectsHTML;
}

      const availabilityEl = document.getElementById('tutorAvailability');
    if (availabilityEl) {
        availabilityEl.textContent = tutor.availability || 'Contact for availability';
    }

    // Store for messaging
    currentTutorId = tutor.tutorId || tutor.id || tutor.email;
    currentTutorName = tutor.name || tutor.tutorName;
}

// Load and display tutor availability
function loadTutorAvailability(tutorEmail) {
    const availabilityElement = document.getElementById('tutorAvailability');
    if (!availabilityElement) {
        console.error('tutorAvailability element not found!');
        return;
    }
    
    console.log('Loading availability for:', tutorEmail);
    
    // Get saved availability from tutor dashboard
    const allAvailability = JSON.parse(localStorage.getItem('tutorAvailability') || '[]');
    console.log('Total availability records:', allAvailability.length);
    
    const tutorAvailability = allAvailability.find(a => 
        a.tutorEmail === tutorEmail || 
        a.tutorEmail === tutorEmail.toLowerCase()
    );
    
    console.log('Found availability:', tutorAvailability);
    
    if (tutorAvailability) {
        // Format the availability nicely
        const daysShort = {
            'Monday': 'Mon',
            'Tuesday': 'Tue',
            'Wednesday': 'Wed',
            'Thursday': 'Thu',
            'Friday': 'Fri',
            'Saturday': 'Sat',
            'Sunday': 'Sun'
        };
        
        const shortDays = tutorAvailability.days.map(day => daysShort[day] || day).join(', ');
        
        // Format time (remove seconds if present)
        const startTime = tutorAvailability.startTime.substring(0, 5);
        const endTime = tutorAvailability.endTime.substring(0, 5);
        
        // Convert to 12-hour format
        const formatTime = (time) => {
            let [hours, minutes] = time.split(':');
            hours = parseInt(hours);
            const period = hours >= 12 ? 'PM' : 'AM';
            hours = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
            return `${hours}:${minutes} ${period}`;
        };
        
        const displayText = `${shortDays}, ${formatTime(startTime)}-${formatTime(endTime)}`;
        availabilityElement.textContent = displayText;
        
        console.log('✅ Set availability to:', displayText);
    } else {
        // Fallback to profile availability or default
        const profile = JSON.parse(localStorage.getItem('tutorProfile') || 'null');
        if (profile && profile.email === tutorEmail && profile.availability) {
            availabilityElement.textContent = profile.availability;
            console.log('Using profile availability:', profile.availability);
        } else {
            availabilityElement.textContent = 'Contact for availability';
            console.log('No availability found, using default');
        }
    }
}

// Book Session
// Book session - CHECK AUTH FIRST
function bookSession() {
    // Check if user is logged in
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');
    
    if (!userEmail || !userName) {
        // NOT LOGGED IN - Show alert and redirect
        alert('🔒 Please log in to book a session');
        window.location.href = '/login';
        return;
    }
    
    // LOGGED IN - Proceed to booking page
    const urlParams = new URLSearchParams(window.location.search);
    const tutorId = urlParams.get('id');
    const tutorName = document.getElementById('tutorName')?.textContent || 'Tutor';
    
    if (tutorId) {
        window.location.href = `/book-session?tutorId=${tutorId}&tutorName=${encodeURIComponent(tutorName)}`;
    } else {
        alert('Error: Tutor information not found');
    }
}

// Message Tutor - ONLY OPENS MODAL WHEN CLICKED
function messageTutor() {
    console.log('Message button clicked!');
    const modal = document.getElementById('messageModal');
    const tutorName = document.getElementById('tutorName').textContent;
    
    // Update modal title
    document.getElementById('messageModalTitle').textContent = `Message ${tutorName}`;
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Focus on textarea
    setTimeout(() => {
        document.getElementById('messageBody').focus();
    }, 100);
}

// Close message modal
function closeMessageModal() {
    console.log('Closing modal...');
    const modal = document.getElementById('messageModal');
    modal.classList.add('hidden');
    document.getElementById('quickMessageForm').reset();
}
// Load reviews from API
async function loadReviews() {
    if (!tutorId) return;
    
    try {
        const response = await fetch(`/api/reviews/tutor/${tutorId}`);
        const data = await response.json();
        
        const reviewsList = document.getElementById('reviewsList');
        const reviewCount = document.getElementById('reviewCount');
        
        if (data.success && data.data.length > 0) {
            reviewCount.textContent = data.count;
            
            reviewsList.innerHTML = data.data.map(review => `
                <div class="border-b border-gray-200 pb-4">
                    <div class="flex items-center gap-2 mb-2">
                        <span class="text-yellow-500">${'⭐'.repeat(Math.round(review.rating))}</span>
                        <span class="text-gray-600 text-sm">${review.rating}/5</span>
                    </div>
                    <p class="text-gray-700">${review.comment || 'No comment'}</p>
                    <p class="text-gray-400 text-sm mt-1">${review.studentName || 'Student'} • ${new Date(review.timestamp).toLocaleDateString()}</p>
                </div>
            `).join('');
        } else {
            reviewCount.textContent = '0';
            reviewsList.innerHTML = '<p class="text-gray-500">No reviews yet.</p>';
        }
    } catch (error) {
        console.log('Could not load reviews:', error);
        document.getElementById('reviewsList').innerHTML = '<p class="text-gray-500">No reviews yet.</p>';
    }
}
// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM ready, initializing...');
    
    // Load tutor profile
    loadTutorProfile();
    loadReviews();
    // Handle message form submission
    document.getElementById('quickMessageForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const subject = document.getElementById('messageSubject').value.trim();
        const message = document.getElementById('messageBody').value.trim();
        
        if (!message) {
            alert('Please write a message');
            return;
        }

        // Get current user info (the student sending the message)
        const currentUserEmail = localStorage.getItem('userEmail') || 'anonymous@student.com';
        const currentUserName = localStorage.getItem('userName') || 'Student';

        console.log('Sending message to:', currentTutorName);
        console.log('From:', currentUserName, '(' + currentUserEmail + ')');
        console.log('Subject:', subject || '(No subject)');
        console.log('Message:', message);

        // Create message object
        const messageData = {
            id: Date.now().toString(),
            tutorId: currentTutorId,
            tutorName: currentTutorName,
            studentEmail: currentUserEmail,
            studentName: currentUserName,
            subject: subject || '(No subject)',
            message: message,
            timestamp: new Date().toISOString(),
            read: false
        };

        // Save message to localStorage
        const messages = JSON.parse(localStorage.getItem('tutorMessages') || '[]');
        messages.push(messageData);
        localStorage.setItem('tutorMessages', JSON.stringify(messages));

        console.log('✅ Message saved to localStorage');
        console.log('Total messages now:', messages.length);

        alert(`✅ Message sent to ${currentTutorName}!\n\nSubject: ${subject || '(No subject)'}\n\nYour message will appear in the tutor's Messages section.`);
        closeMessageModal();
    });
    
    // Close modal when clicking outside
    document.getElementById('messageModal').addEventListener('click', function(e) {
        if (e.target.id === 'messageModal') {
            closeMessageModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('messageModal');
            if (!modal.classList.contains('hidden')) {
                closeMessageModal();
            }
        }
    });
});