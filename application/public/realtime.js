// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Hardcoded tutor data with Zoom links
    const tutors = [
        {
            name: "siya",
            bio: "hello siya here",
            category: "Computer Science",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/1234567890",
            meetingId: "123-456-7890",
            passcode: "gator2024"
        },
        {
            name: "Team 15",
            bio: "Hello this is team15.",
            category: "Computer Science",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/9876543210",
            meetingId: "987-654-3210",
            passcode: "team15pwd"
        },
        {
            name: "tutor",
            bio: "Hello this is tutor",
            category: "Computer Science",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/5555555555",
            meetingId: "555-555-5555",
            passcode: "tutor123"
        },
        {
            name: "Sarah Chen",
            bio: "CS Senior, TA for CSC 415. Expert in Operating Systems and File Systems.",
            category: "Computer Science",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/1111111111",
            meetingId: "111-111-1111",
            passcode: "sarahCS"
        },
        {
            name: "Michael Rodriguez",
            bio: "CS Graduate with 2 years experience. Specializes in debugging and C programming.",
            category: "Computer Science",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/2222222222",
            meetingId: "222-222-2222",
            passcode: "mikeCode"
        },
        {
            name: "Priya Patel",
            bio: "CS Junior on Dean's List. Strong in OS concepts and multithreading.",
            category: "Computer Science",
            rating: 4,
            image: null,
            zoomLink: "https://zoom.us/j/3333333333",
            meetingId: "333-333-3333",
            passcode: "priya456"
        },
        {
            name: "James Wilson",
            bio: "Math graduate student. Specializes in Calculus and Linear Algebra.",
            category: "Mathematics",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/4444444444",
            meetingId: "444-444-4444",
            passcode: "mathHelp"
        },
        {
            name: "Emily Zhang",
            bio: "Electrical Engineering senior. Expert in circuits and statics.",
            category: "Engineering",
            rating: 5,
            image: null,
            zoomLink: "https://zoom.us/j/6666666666",
            meetingId: "666-666-6666",
            passcode: "engHelp"
        },
        {
            name: "David Kim",
            bio: "Physics PhD candidate. Specializes in quantum mechanics and thermodynamics.",
            category: "Physics",
            rating: 4,
            image: null,
            zoomLink: "https://zoom.us/j/7777777777",
            meetingId: "777-777-7777",
            passcode: "physics!"
        }
    ];

    // Get elements
    const startVirtualBtn = document.getElementById('startVirtualBtn');
    const backToMain = document.getElementById('backToMain');
    const heroSection = document.querySelector('.bg-gray-100');
    const mainOptionsSection = document.getElementById('mainOptionsSection');
    const faqSection = document.getElementById('faqSection');
    const virtualSearchSection = document.getElementById('virtualSearchSection');
    const searchTutorsBtn = document.getElementById('searchTutorsBtn');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    const tutorCategory = document.getElementById('tutorCategory');
    const tutorSearch = document.getElementById('tutorSearch');
    const tutorResultsGrid = document.getElementById('tutorResultsGrid');
    const tutorResultsCount = document.getElementById('tutorResultsCount');
    
    // Modal elements
    const connectionModal = document.getElementById('connectionModal');
    const closeModal = document.getElementById('closeModal');
    const joinZoomBtn = document.getElementById('joinZoomBtn');
    const copyLinkBtn = document.getElementById('copyLinkBtn');
    const modalTutorName = document.getElementById('modalTutorName');
    const modalTutorCategory = document.getElementById('modalTutorCategory');
    const modalMeetingId = document.getElementById('modalMeetingId');
    const modalPasscode = document.getElementById('modalPasscode');

    let currentTutor = null;

    // Show virtual search section
    if (startVirtualBtn) {
        startVirtualBtn.addEventListener('click', function() {
            // Hide main sections
            if (heroSection) heroSection.style.display = 'none';
            if (mainOptionsSection) mainOptionsSection.style.display = 'none';
            if (faqSection) faqSection.style.display = 'none';
            
            // Show search section
            if (virtualSearchSection) {
                virtualSearchSection.classList.remove('hidden');
            }
            
            // Perform initial search to show all tutors
            performTutorSearch();
            
            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Back to main
    if (backToMain) {
        backToMain.addEventListener('click', function() {
            // Show main sections
            if (heroSection) heroSection.style.display = 'block';
            if (mainOptionsSection) mainOptionsSection.style.display = 'grid';
            if (faqSection) faqSection.style.display = 'block';
            
            // Hide search section
            if (virtualSearchSection) {
                virtualSearchSection.classList.add('hidden');
            }
            
            // Reset filters
            tutorCategory.value = '';
            tutorSearch.value = '';
            
            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Search button
    if (searchTutorsBtn) {
        searchTutorsBtn.addEventListener('click', function() {
            performTutorSearch();
        });
    }

    // Clear filters
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            tutorCategory.value = '';
            tutorSearch.value = '';
            performTutorSearch();
        });
    }

    // Search on Enter key
    if (tutorSearch) {
        tutorSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performTutorSearch();
            }
        });
    }

    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            connectionModal.classList.remove('show');
            connectionModal.classList.add('hidden');
        });
    }

    // Close modal when clicking outside
    connectionModal.addEventListener('click', function(e) {
        if (e.target === connectionModal) {
            connectionModal.classList.remove('show');
            connectionModal.classList.add('hidden');
        }
    });

    // Copy zoom link
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function() {
            if (currentTutor) {
                navigator.clipboard.writeText(currentTutor.zoomLink).then(function() {
                    copyLinkBtn.textContent = '✓ Link Copied!';
                    copyLinkBtn.classList.add('bg-green-100', 'text-green-700');
                    
                    setTimeout(function() {
                        copyLinkBtn.textContent = 'Copy Zoom Link';
                        copyLinkBtn.classList.remove('bg-green-100', 'text-green-700');
                    }, 2000);
                });
            }
        });
    }

    // Show connection modal
    function showConnectionModal(tutor) {
        currentTutor = tutor;
        
        // Update modal content
        modalTutorName.textContent = tutor.name;
        modalTutorCategory.textContent = tutor.category;
        modalMeetingId.textContent = tutor.meetingId;
        modalPasscode.textContent = tutor.passcode;
        joinZoomBtn.href = tutor.zoomLink;
        
        // Show modal with animation
        connectionModal.classList.remove('hidden');
        setTimeout(() => {
            connectionModal.classList.add('show');
        }, 10);
    }

    // Perform search
    function performTutorSearch() {
        const category = tutorCategory.value;
        const searchText = tutorSearch.value.toLowerCase().trim();

        console.log('Searching tutors:', { category, searchText });

        // Filter tutors
        let filteredTutors = tutors;

        if (category) {
            filteredTutors = filteredTutors.filter(tutor => 
                tutor.category === category
            );
        }

        if (searchText) {
            filteredTutors = filteredTutors.filter(tutor => 
                tutor.name.toLowerCase().includes(searchText) ||
                tutor.bio.toLowerCase().includes(searchText) ||
                tutor.category.toLowerCase().includes(searchText)
            );
        }

        displayTutorResults(filteredTutors);
    }

    // Display results
    function displayTutorResults(tutors) {
        tutorResultsCount.textContent = `Showing ${tutors.length} result${tutors.length !== 1 ? 's' : ''}`;
        
        if (tutors.length === 0) {
            tutorResultsGrid.innerHTML = `
                <div class="col-span-full empty-state">
                    <div class="bg-white rounded-3xl shadow-xl p-12 text-center">
                        <div class="text-6xl mb-4">🔍</div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">No tutors found</h3>
                        <p class="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                        <button onclick="document.getElementById('clearFiltersBtn').click()" 
                                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                            Clear All Filters
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        tutorResultsGrid.innerHTML = tutors.map((tutor, index) => {
            const stars = '★'.repeat(tutor.rating) + '☆'.repeat(5 - tutor.rating);
            const isHighlighted = tutor.name === 'Team 15';
            
            return `
                <div class="tutor-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 ${isHighlighted ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-100 hover:border-blue-300'}" style="animation-delay: ${index * 0.1}s">
                    
                    <!-- Image placeholder -->
                    <div class="relative bg-gradient-to-br from-gray-100 to-gray-200 h-48 flex items-center justify-center">
                        <div class="text-center">
                            <div class="text-6xl mb-2">${tutor.category === 'Computer Science' ? '💻' : tutor.category === 'Mathematics' ? '📐' : tutor.category === 'Engineering' ? '⚙️' : '📚'}</div>
                            <p class="text-gray-500 text-sm font-medium">No image</p>
                        </div>
                        <div class="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
                            <span class="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                            AVAILABLE
                        </div>
                        ${isHighlighted ? '<div class="absolute top-3 right-3 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">Featured</div>' : ''}
                    </div>
                    
                    <!-- Content -->
                    <div class="p-6">
                        <h3 class="font-bold text-xl text-gray-900 mb-2">${tutor.name}</h3>
                        <p class="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[40px]">${tutor.bio}</p>
                        
                        <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                            <span class="bg-gradient-to-r from-slate-800 to-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                ${tutor.category}
                            </span>
                            <div class="flex items-center gap-1">
                                <span class="text-yellow-400 text-lg">${stars}</span>
                                <span class="text-gray-700 text-sm font-semibold ml-1">${tutor.rating}.0</span>
                            </div>
                        </div>
                        
                        <button onclick="connectToTutor(${index})" class="w-full bg-slate-900 hover:from-green-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                            </svg>
                            Connect Now
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Make connectToTutor globally accessible
    window.connectToTutor = function(index) {
        const category = tutorCategory.value;
        const searchText = tutorSearch.value.toLowerCase().trim();

        // Filter tutors the same way
        let filteredTutors = tutors;
        if (category) {
            filteredTutors = filteredTutors.filter(tutor => tutor.category === category);
        }
        if (searchText) {
            filteredTutors = filteredTutors.filter(tutor => 
                tutor.name.toLowerCase().includes(searchText) ||
                tutor.bio.toLowerCase().includes(searchText) ||
                tutor.category.toLowerCase().includes(searchText)
            );
        }

        const tutor = filteredTutors[index];
        if (tutor) {
            showConnectionModal(tutor);
        }
    };

    console.log('Realtime tutoring JavaScript loaded successfully');
});