console.log('Tutor Availability JS loaded!');

// Show Add Availability Modal
function showAddAvailabilityModal() {
    const modalHTML = `
        <div id="availabilityModal" class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                <!-- Header -->
                <div class="bg-slate-900 text-white p-6 sticky top-0 z-10 rounded-t-2xl">
                    <div class="flex items-center justify-between">
                        <h2 class="text-2xl font-bold">📅 Set Your Availability</h2>
                        <button onclick="closeAvailabilityModal()" class="text-white hover:text-gray-200 text-4xl font-bold leading-none">&times;</button>
                    </div>
                    <p class="text-purple-100 text-sm mt-2">Set when you're available for tutoring sessions</p>
                </div>

                <!-- Content -->
                <div class="p-6">
                    <form id="availabilityForm" class="space-y-6">
                        
                        <!-- Days Selection -->
                        <div>
                            <label class="block text-sm font-bold text-slate-700 mb-3">Available Days *</label>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="monday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Monday</span>
                                </label>
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="tuesday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Tuesday</span>
                                </label>
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="wednesday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Wednesday</span>
                                </label>
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="thursday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Thursday</span>
                                </label>
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="friday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Friday</span>
                                </label>
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="saturday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Saturday</span>
                                </label>
                                <label class="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition">
                                    <input type="checkbox" name="days" value="sunday" class="w-5 h-5 text-purple-600">
                                    <span class="font-medium">Sunday</span>
                                </label>
                            </div>
                        </div>

                        <!-- Time Slots -->
                        <div class="grid md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-2">Start Time *</label>
                                <input type="time" id="startTime" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition">
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-2">End Time *</label>
                                <input type="time" id="endTime" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition">
                            </div>
                        </div>

                        <!-- Session Duration -->
                        <div>
                            <label class="block text-sm font-bold text-slate-700 mb-2">Session Duration (Time Between Slots) *</label>
                            <select id="sessionDuration" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition bg-white">
                                <option value="30">30 minutes</option>
                                <option value="60" selected>1 hour</option>
                                <option value="90">1.5 hours</option>
                                <option value="120">2 hours</option>
                            </select>
                            <p class="text-xs text-slate-500 mt-1">This determines the gap between available time slots</p>
                        </div>

                        <!-- Notes -->
                        <div>
                            <label class="block text-sm font-bold text-slate-700 mb-2">Additional Notes (Optional)</label>
                            <textarea id="availabilityNotes" rows="3" placeholder="e.g., Prefer morning sessions, flexible on weekends..." class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition resize-none"></textarea>
                        </div>

                        <!-- Preview -->
                        <div id="availabilityPreview" class="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 hidden">
                            <h4 class="font-bold text-blue-900 mb-2">📋 Preview</h4>
                            <p id="previewText" class="text-sm text-blue-800"></p>
                        </div>

                        <!-- Buttons -->
                        <div class="flex gap-3 pt-4">
                            <button type="button" onclick="closeAvailabilityModal()" class="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold">
                                Cancel
                            </button>
                            <button type="submit" class="flex-[2] bg-slate-900 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition">
                                💾 Save Availability
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add preview functionality
    document.querySelectorAll('input[name="days"], #startTime, #endTime, #sessionDuration').forEach(el => {
        el.addEventListener('change', updatePreview);
    });
    
    // Handle form submission
    document.getElementById('availabilityForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveAvailability();
    });
}

// Update preview
function updatePreview() {
    const selectedDays = Array.from(document.querySelectorAll('input[name="days"]:checked')).map(cb => cb.value);
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const duration = document.getElementById('sessionDuration').value;
    
    const preview = document.getElementById('availabilityPreview');
    const previewText = document.getElementById('previewText');
    
    if (selectedDays.length > 0 && startTime && endTime) {
        const slots = generateTimeSlotsList(startTime, endTime, parseInt(duration));
        const daysText = selectedDays.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(', ');
        
        previewText.innerHTML = `
            <strong>Days:</strong> ${daysText}<br>
            <strong>Time Slots:</strong> ${slots.length} slots from ${startTime} to ${endTime}<br>
            <strong>Example slots:</strong> ${slots.slice(0, 3).join(', ')}${slots.length > 3 ? '...' : ''}
        `;
        preview.classList.remove('hidden');
    } else {
        preview.classList.add('hidden');
    }
}

// Generate time slots list
function generateTimeSlotsList(startTime, endTime, durationMinutes) {
    const slots = [];
    let [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    
    let currentHour = startHour;
    let currentMin = startMin;
    
    while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
        const timeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMin).padStart(2, '0')}`;
        slots.push(timeStr);
        
        // Add duration
        currentMin += durationMinutes;
        if (currentMin >= 60) {
            currentHour += Math.floor(currentMin / 60);
            currentMin = currentMin % 60;
        }
    }
    
    return slots;
}

// Save Availability - UPDATED TO SAVE PER-DAY TIME SLOTS
function saveAvailability() {
    const selectedDays = Array.from(document.querySelectorAll('input[name="days"]:checked')).map(cb => cb.value);
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const duration = document.getElementById('sessionDuration').value;
    const notes = document.getElementById('availabilityNotes').value.trim();
    
    if (selectedDays.length === 0) {
        alert('Please select at least one day');
        return;
    }
    
    if (!startTime || !endTime) {
        alert('Please select start and end times');
        return;
    }
    
    // Validate time range
    if (startTime >= endTime) {
        alert('End time must be after start time');
        return;
    }
    
    // Get tutor info
    const tutorEmail = localStorage.getItem('userEmail');
    const tutorName = localStorage.getItem('userName');
    
    // Generate time slots
    const timeSlots = generateTimeSlotsList(startTime, endTime, parseInt(duration));
    
    console.log('Generated time slots:', timeSlots);
    
    // Create availability object with per-day slots
    const availability = {};
    selectedDays.forEach(day => {
        availability[day] = timeSlots;
    });
    
    console.log('Availability object:', availability);
    
    // Update tutor profile with availability
    updateTutorAvailability(tutorEmail, availability);
    
    // Show success
    const daysText = selectedDays.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(', ');
    alert(`✅ Availability saved!\n\nDays: ${daysText}\nTime: ${startTime} - ${endTime}\n${timeSlots.length} time slots created`);
    
    closeAvailabilityModal();
    
    // Refresh page to show updated availability
    location.reload();
}

// Update tutor availability in all storage locations
function updateTutorAvailability(tutorEmail, availability) {
    // Update in tutors array
    const tutors = JSON.parse(localStorage.getItem('tutors') || '[]');
    const tutorIndex = tutors.findIndex(t => t.email === tutorEmail || t.tutorId === tutorEmail);
    
    if (tutorIndex >= 0) {
        tutors[tutorIndex].availability = availability;
        localStorage.setItem('tutors', JSON.stringify(tutors));
        console.log('✅ Updated availability in tutors array');
    }
    
    // Update in localTutors array
    const localTutors = JSON.parse(localStorage.getItem('localTutors') || '[]');
    const localTutorIndex = localTutors.findIndex(t => t.email === tutorEmail || t.tutorId === tutorEmail);
    
    if (localTutorIndex >= 0) {
        localTutors[localTutorIndex].availability = availability;
        localStorage.setItem('localTutors', JSON.stringify(localTutors));
        console.log('✅ Updated availability in localTutors array');
    }
    
    // Update tutorProfile
    const profile = JSON.parse(localStorage.getItem('tutorProfile') || 'null');
    if (profile && profile.email === tutorEmail) {
        profile.availability = availability;
        localStorage.setItem('tutorProfile', JSON.stringify(profile));
        console.log('✅ Updated availability in tutorProfile');
    }
}

// Close modal
function closeAvailabilityModal() {
    document.getElementById('availabilityModal')?.remove();
}

// Show Calendar View
function showCalendarView() {
    const tutorEmail = localStorage.getItem('userEmail');
    
    // Get tutor from storage
    const tutors = JSON.parse(localStorage.getItem('tutors') || '[]');
    const localTutors = JSON.parse(localStorage.getItem('localTutors') || '[]');
    const allTutors = [...tutors, ...localTutors];
    const currentTutor = allTutors.find(t => t.email === tutorEmail || t.tutorId === tutorEmail);
    
    const availability = currentTutor?.availability || {};
    const bookings = JSON.parse(localStorage.getItem('studentBookings') || '[]');
    const myBookings = bookings.filter(b => b.tutorId === tutorEmail);
    
    // Sort bookings by date
    myBookings.sort((a, b) => new Date(a.sessionDate) - new Date(b.sessionDate));
    
    // Check if availability is set
    const hasAvailability = Object.keys(availability).length > 0;
    const availableDays = Object.keys(availability).filter(day => availability[day]?.length > 0);
    
    const modalHTML = `
        <div id="calendarModal" class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <!-- Header -->
                <div class="bg-slate-900 text-white p-6 sticky top-0 z-10 rounded-t-2xl">
                    <div class="flex items-center justify-between">
                        <h2 class="text-2xl font-bold">📅 My Calendar</h2>
                        <button onclick="closeCalendarModal()" class="text-white hover:text-gray-200 text-4xl font-bold leading-none">&times;</button>
                    </div>
                    <p class="text-indigo-100 text-sm mt-2">Your availability and upcoming sessions</p>
                </div>

                <!-- Content -->
                <div class="p-6 space-y-6">
                    
                    <!-- Current Availability -->
                    <div class="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
                        <h3 class="text-xl font-bold text-slate-900 mb-4">⏰ Your Availability</h3>
                        ${hasAvailability ? `
                            <div class="space-y-3">
                                ${availableDays.map(day => {
                                    const slots = availability[day] || [];
                                    const dayName = day.charAt(0).toUpperCase() + day.slice(1);
                                    return `
                                        <div class="bg-white rounded-lg p-3 border border-purple-200">
                                            <p class="font-bold text-slate-900">${dayName}</p>
                                            <p class="text-sm text-slate-600">${slots.length} slots: ${slots[0]} - ${slots[slots.length - 1]}</p>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                            <button onclick="closeCalendarModal(); showAddAvailabilityModal();" class="mt-4 text-purple-600 font-semibold hover:text-purple-700">
                                ✏️ Update Availability
                            </button>
                        ` : `
                            <p class="text-slate-600 mb-3">You haven't set your availability yet.</p>
                            <button onclick="closeCalendarModal(); showAddAvailabilityModal();" class="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition">
                                Set Availability
                            </button>
                        `}
                    </div>

                    <!-- Upcoming Sessions -->
                    <div>
                        <h3 class="text-xl font-bold text-slate-900 mb-4">📚 Upcoming Sessions (${myBookings.length})</h3>
                        ${myBookings.length === 0 ? `
                            <div class="text-center py-8 text-slate-500">
                                <div class="text-4xl mb-2">📭</div>
                                <p class="text-sm">No upcoming sessions booked</p>
                            </div>
                        ` : `
                            <div class="space-y-3">
                                ${myBookings.slice(0, 10).map((booking, index) => {
                                    const date = new Date(booking.sessionDate);
                                    const formattedDate = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
                                    const colors = ['blue', 'green', 'purple', 'indigo', 'pink'];
                                    const color = colors[index % colors.length];
                                    
                                    return `
                                        <div class="flex items-center gap-4 p-4 bg-${color}-50 border-l-4 border-${color}-500 rounded-lg">
                                            <div class="text-center min-w-[80px]">
                                                <div class="text-2xl font-bold text-${color}-600">${date.getDate()}</div>
                                                <div class="text-xs text-slate-600">${date.toLocaleDateString('en-US', { month: 'short' })}</div>
                                            </div>
                                            <div class="flex-1">
                                                <h4 class="font-bold text-slate-900">${booking.subject}</h4>
                                                <p class="text-sm text-slate-600">${formattedDate} at ${booking.sessionTime}</p>
                                                <p class="text-xs text-slate-500">${booking.learningPreference === 'virtual' ? '💻 Virtual' : '🏫 In-Person'}</p>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        `}
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeCalendarModal() {
    document.getElementById('calendarModal')?.remove();
}

// Make functions globally available
window.showAddAvailabilityModal = showAddAvailabilityModal;
window.closeAvailabilityModal = closeAvailabilityModal;
window.showCalendarView = showCalendarView;
window.closeCalendarModal = closeCalendarModal;