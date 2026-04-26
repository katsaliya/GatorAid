// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Store user selections
    let userSelections = {
        subject: '',
        course: '',
        topic: '',
        helpType: ''
    };

    // Show/hide main sections
    const startVirtualBtn = document.getElementById('startVirtualBtn');
    if (startVirtualBtn) {
        startVirtualBtn.addEventListener('click', function() {
            document.getElementById('virtualMatchingSection').classList.remove('hidden');
            const mainGrid = document.querySelector('.grid.lg\\:grid-cols-2.gap-8');
            if (mainGrid) mainGrid.style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            document.getElementById('virtualMatchingSection').classList.add('hidden');
            const mainGrid = document.querySelector('.grid.lg\\:grid-cols-2.gap-8');
            if (mainGrid) mainGrid.style.display = 'grid';
            resetQuestions();
        });
    }

    // STEP 1: Subject Selection
    document.querySelectorAll('.subject-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const subject = this.dataset.subject;
            userSelections.subject = subject;
            
            console.log('Subject selected:', subject); // Debug log
            
            // Highlight selected
            document.querySelectorAll('.subject-btn').forEach(b => {
                b.classList.remove('border-blue-500', 'bg-blue-50');
            });
            this.classList.add('border-blue-500', 'bg-blue-50');
            
            // Show appropriate courses
            setTimeout(() => {
                goToStep(2);
                showCoursesForSubject(subject);
            }, 300);
        });
    });

    // Show courses based on subject
    function showCoursesForSubject(subject) {
        console.log('Showing courses for:', subject); // Debug log
        
        // Hide all course groups
        document.querySelectorAll('.course-group').forEach(group => {
            group.classList.add('hidden');
        });
        
        // Show relevant course group
        const groupMap = {
            'Computer Science': 'csCourses',
            'Mathematics': 'mathCourses',
            'Engineering': 'engCourses',
            'Science': 'otherCourses',
            'Business': 'otherCourses',
            'Other': 'otherCourses'
        };
        
        const groupId = groupMap[subject];
        console.log('Group ID:', groupId); // Debug log
        
        if (groupId) {
            const groupElement = document.getElementById(groupId);
            if (groupElement) {
                groupElement.classList.remove('hidden');
                console.log('Showing group:', groupId); // Debug log
            }
        }
    }

    // STEP 2: Course Selection
    document.querySelectorAll('.course-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const course = this.dataset.course;
            userSelections.course = course;
            
            console.log('Course selected:', course); // Debug log
            
            document.querySelectorAll('.course-btn').forEach(b => {
                b.classList.remove('border-blue-500', 'bg-blue-50');
            });
            this.classList.add('border-blue-500', 'bg-blue-50');
            
            setTimeout(() => {
                goToStep(3);
                loadTopicsForCourse(course);
            }, 300);
        });
    });

    // Custom course button
    const customCourseBtn = document.getElementById('customCourseBtn');
    if (customCourseBtn) {
        customCourseBtn.addEventListener('click', function() {
            const customCourse = document.getElementById('customCourse').value.trim();
            if (customCourse) {
                userSelections.course = customCourse;
                goToStep(3);
                loadTopicsForCourse(customCourse);
            }
        });
    }

    // STEP 3: Topic Selection
    function loadTopicsForCourse(course) {
        console.log('Loading topics for:', course); // Debug log
        // You can customize topics based on the course here
        // For now, keeping the default OS topics
    }

    document.querySelectorAll('.topic-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const topic = this.dataset.topic;
            userSelections.topic = topic;
            
            console.log('Topic selected:', topic); // Debug log
            
            document.querySelectorAll('.topic-btn').forEach(b => {
                b.classList.remove('border-blue-500', 'bg-blue-50');
            });
            this.classList.add('border-blue-500', 'bg-blue-50');
            
            setTimeout(() => {
                goToStep(4);
            }, 300);
        });
    });

    // Allow custom topic input
    const customTopicInput = document.getElementById('customTopic');
    if (customTopicInput) {
        customTopicInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const customTopic = this.value.trim();
                if (customTopic) {
                    userSelections.topic = customTopic;
                    goToStep(4);
                }
            }
        });
    }

    // STEP 4: Help Type Selection
    document.querySelectorAll('.help-type-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const helpType = this.dataset.type;
            userSelections.helpType = helpType;
            
            console.log('Help type selected:', helpType); // Debug log
            
            document.querySelectorAll('.help-type-btn').forEach(b => {
                b.classList.remove('border-blue-500', 'bg-blue-50');
            });
            this.classList.add('border-blue-500', 'bg-blue-50');
            
            // Show matched tutors
            setTimeout(() => {
                showMatchedTutors();
            }, 300);
        });
    });

    // Navigation functions
    function goToStep(stepNumber) {
        console.log('Going to step:', stepNumber); // Debug log
        
        // Hide all steps
        document.querySelectorAll('.question-step').forEach(step => {
            step.classList.add('hidden');
        });
        
        // Show target step
        const targetStep = document.getElementById(`step${stepNumber}`);
        if (targetStep) {
            targetStep.classList.remove('hidden');
            console.log('Showing step:', stepNumber); // Debug log
        }
        
        // Update progress bar
        const progress = (stepNumber / 4) * 100;
        const progressBar = document.getElementById('progressBar');
        const currentStepSpan = document.getElementById('currentStep');
        
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (currentStepSpan) currentStepSpan.textContent = stepNumber;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Back buttons
    const backToStep1 = document.getElementById('backToStep1');
    if (backToStep1) {
        backToStep1.addEventListener('click', () => goToStep(1));
    }

    const backToStep2 = document.getElementById('backToStep2');
    if (backToStep2) {
        backToStep2.addEventListener('click', () => goToStep(2));
    }

    const backToStep3 = document.getElementById('backToStep3');
    if (backToStep3) {
        backToStep3.addEventListener('click', () => goToStep(3));
    }

    function showMatchedTutors() {
        console.log('Showing matched tutors'); // Debug log
        console.log('User selections:', userSelections); // Debug log
        
        document.getElementById('questionCards').classList.add('hidden');
        document.getElementById('matchedTutors').classList.remove('hidden');
        
        // Update the matched tutors header with user's selection
        const matchHeader = document.getElementById('matchedCourseDisplay');
        if (matchHeader && userSelections.course && userSelections.topic) {
            matchHeader.innerHTML = `<span class="font-semibold">${userSelections.course}</span> - ${userSelections.topic}`;
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Start new search
    const newSearchBtn = document.getElementById('newSearchBtn');
    if (newSearchBtn) {
        newSearchBtn.addEventListener('click', function() {
            resetQuestions();
            document.getElementById('matchedTutors').classList.add('hidden');
            document.getElementById('questionCards').classList.remove('hidden');
            goToStep(1);
        });
    }

    function resetQuestions() {
        console.log('Resetting questions'); // Debug log
        
        userSelections = {
            subject: '',
            course: '',
            topic: '',
            helpType: ''
        };
        
        // Clear all selections
        document.querySelectorAll('.subject-btn, .course-btn, .topic-btn, .help-type-btn').forEach(btn => {
            btn.classList.remove('border-blue-500', 'bg-blue-50');
        });
        
        // Clear inputs
        const customCourse = document.getElementById('customCourse');
        const customTopic = document.getElementById('customTopic');
        
        if (customCourse) customCourse.value = '';
        if (customTopic) customTopic.value = '';
        
        goToStep(1);
    }

    console.log('Instant help JavaScript loaded'); // Debug log
});