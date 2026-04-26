console.log('Book Session JS loaded!');

// Get tutor info from URL
const urlParams = new URLSearchParams(window.location.search);
const tutorId = urlParams.get('tutorId');
const tutorName = urlParams.get('tutorName');

let tutorAvailability = null;

// Load tutor availability
function loadTutorAvailability() {
    console.log('Loading availability for:', tutorId);
    
    const allAvailability = JSON.parse(localStorage.getItem('tutorAvailability') || '[]');
    tutorAvailability = allAvailability.find(a => 
        a.tutorEmail === tutorId || 
        a.tutorEmail === tutorId.toLowerCase()
    );
    
    console.log('Found availability:', tutorAvailability);
    
    if (tutorAvailability) {
        // Update the UI to show availability
        updateAvailabilityUI();
    } else {
        // Show warning that tutor hasn't set availability
        showNoAvailabilityWarning();
    }
}

// Update UI to show availability
function updateAvailabilityUI() {
    const availabilityInfo = document.getElementById('availabilityInfo');
    if (availabilityInfo) {
        const daysShort = tutorAvailability.days.map(day => day.substring(0, 3)).join(', ');
        const startTime = formatTime(tutorAvailability.startTime);
        const endTime = formatTime(tutorAvailability.endTime);
        
        availabilityInfo.innerHTML = `
            <div class="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6">
                <h3 class="font-bold text-green-900 mb-2">✅ Tutor Availability</h3>
                <p class="text-sm text-green-800">
                    <strong>Days:</strong> ${daysShort}<br>
                    <strong>Time:</strong> ${startTime} - ${endTime}<br>
                    <strong>Session Length:</strong> ${tutorAvailability.duration} minutes
                </p>
                <p class="text-xs text-green-700 mt-2">📅 Select a date below and we'll show you available time slots</p>
            </div>
        `;
    }
}

// Show warning if no availability
function showNoAvailabilityWarning() {
    const availabilityInfo = document.getElementById('availabilityInfo');
    if (availabilityInfo) {
        availabilityInfo.innerHTML = `
            <div class="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-6">
                <h3 class="font-bold text-yellow-900 mb-2">⚠️ Availability Not Set</h3>
                <p class="text-sm text-yellow-800">
                    This tutor hasn't set their availability yet. You can still book a session and they will confirm the time with you.
                </p>
            </div>
        `;
    }
}

// Format time to 12-hour
function formatTime(time) {
    let [hours, minutes] = time.split(':');
    hours = parseInt(hours);
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
    return `${hours}:${minutes} ${period}`;
}

// Check if a date is available
function isDateAvailable(dateString) {
    if (!tutorAvailability) return true; // If no availability set, allow any date
    
    const date = new Date(dateString);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    
    return tutorAvailability.days.includes(dayName);
}

// Get day name from date
function getDayName(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long' });
}

// Generate available time slots for a given date
function generateTimeSlots(dateString) {
    const timeSlotsContainer = document.getElementById('timeSlots');
    if (!timeSlotsContainer) return;
    
    if (!tutorAvailability) {
        // If no availability set, show default time slots
        timeSlotsContainer.innerHTML = `
            <div class="grid grid-cols-3 gap-3">
                ${['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'].map(time => `
                    <button type="button" onclick="selectTimeSlot('${time}')" class="time-slot-btn px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition font-semibold text-sm">
                        ${time}
                    </button>
                `).join('')}
            </div>
        `;
        return;
    }
    
    // Check if date is available
    if (!isDateAvailable(dateString)) {
        const dayName = getDayName(dateString);
        timeSlotsContainer.innerHTML = `
            <div class="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 text-center">
                <div class="text-4xl mb-2">⚠️</div>
                <h3 class="font-bold text-yellow-900 mb-2">Not Available on ${dayName}s</h3>
                <p class="text-sm text-yellow-800">Please select a different date.</p>
                <p class="text-xs text-yellow-700 mt-2">Available: ${tutorAvailability.days.join(', ')}</p>
            </div>
        `;
        return;
    }
    
    // Generate time slots based on tutor availability
    const timeSlots = [];
    const [startHour, startMin] = tutorAvailability.startTime.split(':').map(Number);
    const [endHour, endMin] = tutorAvailability.endTime.split(':').map(Number);
    const duration = tutorAvailability.duration;
    
    let currentHour = startHour;
    let currentMin = startMin;
    
    while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
        const period = currentHour >= 12 ? 'PM' : 'AM';
        const displayHour = currentHour > 12 ? currentHour - 12 : (currentHour === 0 ? 12 : currentHour);
        const displayMin = currentMin.toString().padStart(2, '0');
        const timeStr = `${displayHour}:${displayMin} ${period}`;
        
        timeSlots.push(timeStr);
        
        // Add duration to get next slot
        currentMin += duration;
        if (currentMin >= 60) {
            currentHour += Math.floor(currentMin / 60);
            currentMin = currentMin % 60;
        }
    }
    
    timeSlotsContainer.innerHTML = `
        <div class="mb-3 text-sm text-slate-600">
            <strong>Available Time Slots</strong> (${duration} min sessions)
        </div>
        <div class="grid grid-cols-3 gap-3">
            ${timeSlots.map(time => `
                <button type="button" onclick="selectTimeSlot('${time}')" class="time-slot-btn px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition font-semibold text-sm">
                    ${time}
                </button>
            `).join('')}
        </div>
    `;
}

let selectedTime = null;

// Select time slot
function selectTimeSlot(time) {
    selectedTime = time;
    
    // Update UI
    document.querySelectorAll('.time-slot-btn').forEach(btn => {
        btn.classList.remove('border-blue-500', 'bg-blue-500', 'text-white');
        btn.classList.add('border-gray-300');
    });
    
    event.target.classList.remove('border-gray-300');
    event.target.classList.add('border-blue-500', 'bg-blue-500', 'text-white');
    
    // Update summary
    document.getElementById('summaryTime').textContent = time;
}

// Handle date change
document.addEventListener('DOMContentLoaded', function() {
    loadTutorAvailability();
    
    const dateInput = document.getElementById('sessionDate');
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            const selectedDate = this.value;
            if (selectedDate) {
                generateTimeSlots(selectedDate);
            }
        });
    }
    
    // Handle form submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!selectedTime) {
                alert('⚠️ Please select a time slot');
                return;
            }
            
            const formData = {
                tutorId: tutorId,
                tutorName: tutorName,
                subject: document.getElementById('subject').value,
                sessionDate: document.getElementById('sessionDate').value,
                sessionTime: selectedTime,
                learningPreference: document.querySelector('input[name="learningFormat"]:checked')?.value,
                additionalInfo: document.getElementById('additionalInfo').value,
                timestamp: Date.now().toString()
            };
            
            // Save booking
            const bookings = JSON.parse(localStorage.getItem('studentBookings') || '[]');
            bookings.push(formData);
            localStorage.setItem('studentBookings', JSON.stringify(bookings));
            
            alert('✅ Session booked successfully!\n\nThe tutor will confirm your booking soon.');
            window.location.href = '/student-dashboard';
        });
    }
});

// Make functions globally available
window.selectTimeSlot = selectTimeSlot;