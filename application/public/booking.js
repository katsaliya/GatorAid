console.log('Booking JS loaded!');

// ===== IMMEDIATE AUTHENTICATION CHECK =====
(function checkAuthImmediately() {
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');
    
    if (!userEmail || !userName) {
        // Not logged in - show login prompt and stop everything
        document.body.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center p-4">
                <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
                    <div class="text-6xl mb-4">🔒</div>
                    <h2 class="text-3xl font-bold text-slate-900 mb-4">Login Required</h2>
                    <p class="text-slate-600 mb-6">
                        You need to be logged in to book a tutoring session.
                    </p>
                    <div class="space-y-3">
                        <button onclick="window.location.href='/login'" 
                                class="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition">
                            Log In
                        </button>
                        <button onclick="window.location.href='/signup'" 
                                class="w-full border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition">
                            Sign Up
                        </button>
                        <button onclick="window.history.back()" 
                                class="w-full text-slate-600 px-6 py-2 rounded-xl hover:bg-slate-100 transition">
                            ← Go Back
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Stop all script execution
        throw new Error('Authentication required - page blocked');
    }
    
    console.log('✅ User authenticated:', userName);
})();
// ===== END IMMEDIATE AUTHENTICATION CHECK =====

// Get tutor info from URL
const urlParams = new URLSearchParams(window.location.search);
const tutorId = urlParams.get('tutorId');
const tutorName = urlParams.get('tutorName');

console.log('Loading booking for:', tutorId, tutorName);

let currentTutor = null;
let selectedTimeSlot = null;

// Load tutor info
function loadTutorInfo() {
    if (!tutorId) {
        alert('No tutor selected');
        window.location.href = '/search';
        return;
    }

    // Try to find tutor in different storage locations
    const tutors = JSON.parse(localStorage.getItem('tutors') || '[]');
    const localTutors = JSON.parse(localStorage.getItem('localTutors') || '[]');
    const allTutors = [...tutors, ...localTutors];

    currentTutor = allTutors.find(t => 
        t.tutorId === tutorId || 
        t.email === tutorId || 
        t.id === tutorId ||
        t.slug === tutorId
    );

    console.log('Found tutor:', currentTutor);

    if (currentTutor) {
        displayTutorInfo(currentTutor);
    } else {
        console.error('Tutor not found');
        // Use URL params as fallback
        document.getElementById('sidebarTutorName').textContent = decodeURIComponent(tutorName || 'Tutor');
        document.getElementById('summaryTutor').textContent = decodeURIComponent(tutorName || 'Tutor');
        document.getElementById('breadcrumbTutor').textContent = decodeURIComponent(tutorName || 'Tutor');
    }
}

// Display tutor information
function displayTutorInfo(tutor) {
    const name = tutor.fullName || tutor.name || tutor.tutorName || 'Tutor';
    const subject = tutor.primarySubject || tutor.major || tutor.subjects?.[0] || 'General';

    // Update sidebar
    document.getElementById('sidebarTutorName').textContent = name;
    document.getElementById('sidebarTutorSubject').textContent = subject;

    // Update summary
    document.getElementById('summaryTutor').textContent = name;

    // Update breadcrumb
    document.getElementById('breadcrumbTutor').textContent = name;

    // Update profile link
    const profileLink = document.getElementById('profileLink');
    if (profileLink) {
        profileLink.href = `/tutor-profile?id=${tutor.tutorId || tutor.email || tutorId}`;
    }

    // Load subjects
    loadSubjects(tutor);

    // Show availability info
    if (tutor.availability) {
        showAvailabilityInfo(tutor.availability);
    }
}

// Load subjects dropdown
function loadSubjects(tutor) {
    const subjectSelect = document.getElementById('subject');
    if (!subjectSelect) return;

    subjectSelect.innerHTML = '<option value="">Select subject...</option>';

    let subjects = [];
    
    if (tutor.subjects && Array.isArray(tutor.subjects)) {
        subjects = tutor.subjects;
    } else if (tutor.primarySubject) {
        subjects = [tutor.primarySubject];
    } else if (tutor.major) {
        subjects = [tutor.major];
    }

    subjects.forEach(subject => {
        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        subjectSelect.appendChild(option);
    });
}

// Show availability info
function showAvailabilityInfo(availability) {
    const availabilityInfo = document.getElementById('availabilityInfo');
    if (!availabilityInfo) return;

    // Count available days
    const availableDays = Object.keys(availability).filter(day => 
        availability[day] && availability[day].length > 0
    );

    if (availableDays.length === 0) {
        availabilityInfo.innerHTML = `
            <div class="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-6">
                <h3 class="font-bold text-yellow-900 mb-2">⚠️ Limited Availability</h3>
                <p class="text-sm text-yellow-800">
                    This tutor hasn't set specific availability yet. You can still book and they will confirm.
                </p>
            </div>
        `;
        return;
    }

    const dayNames = availableDays.map(day => day.charAt(0).toUpperCase() + day.slice(1)).join(', ');

    availabilityInfo.innerHTML = `
        <div class="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6">
            <h3 class="font-bold text-green-900 mb-2">✅ Tutor Availability</h3>
            <p class="text-sm text-green-800">
                <strong>Available Days:</strong> ${dayNames}
            </p>
            <p class="text-xs text-green-700 mt-2">📅 Select a date below to see available time slots</p>
        </div>
    `;
}

// Get day name from date - FIX TIMEZONE ISSUE
function getDayName(dateString) {
    // Parse date components directly to avoid timezone issues
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day); // month is 0-indexed
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[date.getDay()];
}

// Format time to 12-hour format
function formatTime(time24) {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
    return `${displayHour}:${minutes} ${period}`;
}

// Generate time slots for selected date
function generateTimeSlotsForDate(dateString) {
    const timeSlotsSection = document.getElementById('timeSlotsSection');
    const timeSlotsContainer = document.getElementById('timeSlots');
    
    if (!timeSlotsSection || !timeSlotsContainer) return;

    if (!dateString) {
        timeSlotsSection.style.display = 'none';
        return;
    }

    // Get day of week
    const dayName = getDayName(dateString);
    console.log('Selected date:', dateString, '| Day:', dayName);

    // Get tutor's availability for this day
    const availability = currentTutor?.availability || {};
    const daySlots = availability[dayName] || [];

    console.log('Available slots for', dayName, ':', daySlots);

    // Show time slots section
    timeSlotsSection.style.display = 'block';

    if (daySlots.length === 0) {
        // No availability for this day
        const fullDayName = dayName.charAt(0).toUpperCase() + dayName.slice(1);
        timeSlotsContainer.innerHTML = `
            <div class="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 text-center">
                <div class="text-4xl mb-2">⚠️</div>
                <h3 class="font-bold text-yellow-900 mb-2">Not Available on ${fullDayName}s</h3>
                <p class="text-sm text-yellow-800">This tutor is not available on this day.</p>
                <p class="text-xs text-yellow-700 mt-2">Please select a different date.</p>
            </div>
        `;
        selectedTimeSlot = null;
        document.getElementById('summaryTime').textContent = '-';
        return;
    }

    // Generate time slot buttons
    timeSlotsContainer.innerHTML = `
        <div class="mb-3 text-sm text-slate-600">
            <strong>Available Time Slots</strong> for ${dayName.charAt(0).toUpperCase() + dayName.slice(1)}
        </div>
        <div class="grid grid-cols-3 gap-3">
            ${daySlots.map(time => `
                <button type="button" 
                        onclick="selectTimeSlot('${time}')" 
                        class="time-slot-btn px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition font-semibold text-sm"
                        data-time="${time}">
                    ${formatTime(time)}
                </button>
            `).join('')}
        </div>
    `;

    // Clear previous selection
    selectedTimeSlot = null;
    document.getElementById('summaryTime').textContent = '-';
}

// Select time slot
function selectTimeSlot(time) {
    selectedTimeSlot = time;
    console.log('Selected time:', time);

    // Update UI - remove selection from all buttons
    document.querySelectorAll('.time-slot-btn').forEach(btn => {
        btn.classList.remove('border-indigo-500', 'bg-indigo-500', 'text-white');
        btn.classList.add('border-gray-300');
    });

    // Add selection to clicked button
    const clickedBtn = document.querySelector(`[data-time="${time}"]`);
    if (clickedBtn) {
        clickedBtn.classList.remove('border-gray-300');
        clickedBtn.classList.add('border-indigo-500', 'bg-indigo-500', 'text-white');
    }

    // Update summary
    document.getElementById('summaryTime').textContent = formatTime(time);
}

// Update summary fields
function updateSummary() {
    // Subject
    const subjectSelect = document.getElementById('subject');
    if (subjectSelect) {
        subjectSelect.addEventListener('change', function() {
            document.getElementById('summarySubject').textContent = this.value || '-';
        });
    }

    // Date
    const dateInput = document.getElementById('sessionDate');
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            if (this.value) {
                const [year, month, day] = this.value.split('-').map(Number);
                const date = new Date(year, month - 1, day);
                const formatted = date.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric'
                });
                document.getElementById('summaryDate').textContent = formatted;
                
                // Generate time slots for this date
                generateTimeSlotsForDate(this.value);
            } else {
                document.getElementById('summaryDate').textContent = '-';
                document.getElementById('timeSlotsSection').style.display = 'none';
            }
        });
    }
}

// Show/hide learning format info
function setupLearningFormatToggle() {
    const learningPref = document.getElementById('learningPreference');
    const virtualInfo = document.getElementById('virtualInfo');
    const inPersonInfo = document.getElementById('inPersonInfo');

    if (learningPref) {
        learningPref.addEventListener('change', function() {
            if (this.value === 'virtual') {
                virtualInfo?.classList.remove('hidden');
                inPersonInfo?.classList.add('hidden');
            } else if (this.value === 'in-person') {
                virtualInfo?.classList.add('hidden');
                inPersonInfo?.classList.remove('hidden');
            } else {
                virtualInfo?.classList.add('hidden');
                inPersonInfo?.classList.add('hidden');
            }
        });
    }
}

// Handle form submission
function setupFormSubmission() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate time slot selection
        if (!selectedTimeSlot) {
            alert('⚠️ Please select a time slot');
            return;
        }

        const studentEmail = localStorage.getItem('userEmail');
        const studentName = localStorage.getItem('userName');

        // Create booking
        const booking = {
            timestamp: Date.now().toString(),
            studentEmail: studentEmail,
            studentName: studentName,
            tutorId: tutorId,
            tutorName: currentTutor?.fullName || currentTutor?.name || tutorName,
            sessionDate: document.getElementById('sessionDate').value,
            sessionTime: selectedTimeSlot,
            subject: document.getElementById('subject').value,
            learningPreference: document.getElementById('learningPreference').value,
            additionalInfo: document.getElementById('additionalInfo').value,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        console.log('Creating booking:', booking);

        // Save booking
        const bookings = JSON.parse(localStorage.getItem('studentBookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('studentBookings', JSON.stringify(bookings));

        // Show success
        showSuccessModal(booking);
    });
}

// Show success modal
function showSuccessModal(booking) {
    const [year, month, day] = booking.sessionDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    const formattedDate = date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
    });

    const modalHTML = `
        <div id="successModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fade-in">
                <div class="text-6xl mb-4">✅</div>
                <h2 class="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
                
                <div class="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-6 text-left">
                    <p class="text-sm text-slate-700 mb-2">
                        <strong class="text-slate-900">Tutor:</strong> ${booking.tutorName}
                    </p>
                    <p class="text-sm text-slate-700 mb-2">
                        <strong class="text-slate-900">Subject:</strong> ${booking.subject}
                    </p>
                    <p class="text-sm text-slate-700 mb-2">
                        <strong class="text-slate-900">Date:</strong> ${formattedDate}
                    </p>
                    <p class="text-sm text-slate-700 mb-2">
                        <strong class="text-slate-900">Time:</strong> ${formatTime(booking.sessionTime)}
                    </p>
                    <p class="text-sm text-slate-700">
                        <strong class="text-slate-900">Format:</strong> ${booking.learningPreference === 'virtual' ? '💻 Virtual' : '🏫 In-Person'}
                    </p>
                </div>

                <p class="text-sm text-slate-600 mb-6">
                    Your tutor will receive your request and confirm shortly. Check your dashboard for updates!
                </p>

                <div class="flex gap-3">
                    <button onclick="window.location.href='/student-dashboard'" 
                            class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition">
                        Go to Dashboard
                    </button>
                    <button onclick="window.location.href='/search'" 
                            class="flex-1 border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition">
                        Find Another Tutor
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Set minimum date to tomorrow
function setMinimumDate() {
    const dateInput = document.getElementById('sessionDate');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        dateInput.min = minDate;
        console.log('Minimum date set to:', minDate);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== Initializing booking page ===');
    
    // User is authenticated (checked at top), proceed with initialization
    loadTutorInfo();
    setMinimumDate();
    updateSummary();
    setupLearningFormatToggle();
    setupFormSubmission();
    
    console.log('=== Booking page initialized ===');
});

// Make functions globally available
window.selectTimeSlot = selectTimeSlot;