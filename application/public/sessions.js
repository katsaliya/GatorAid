
    function showTab(tab) {
      // Hide all content
      document.getElementById('upcomingContent').classList.add('hidden');
      document.getElementById('pastContent').classList.add('hidden');
      
      // Remove active from all tabs
      document.getElementById('upcomingTab').classList.remove('active', 'border-indigo-600', 'text-indigo-600');
      document.getElementById('upcomingTab').classList.add('border-transparent', 'text-slate-600');
      document.getElementById('pastTab').classList.remove('active', 'border-indigo-600', 'text-indigo-600');
      document.getElementById('pastTab').classList.add('border-transparent', 'text-slate-600');
      
      // Show selected content
      if (tab === 'upcoming') {
        document.getElementById('upcomingContent').classList.remove('hidden');
        document.getElementById('upcomingTab').classList.add('active', 'border-indigo-600', 'text-indigo-600');
        document.getElementById('upcomingTab').classList.remove('border-transparent', 'text-slate-600');
      } else {
        document.getElementById('pastContent').classList.remove('hidden');
        document.getElementById('pastTab').classList.add('active', 'border-indigo-600', 'text-indigo-600');
        document.getElementById('pastTab').classList.remove('border-transparent', 'text-slate-600');
      }
    }

    // Reschedule session
    function rescheduleSession(sessionId) {
      alert(`Reschedule Session #${sessionId}\n\nThis will open a modal to select a new date and time.`);
      // TODO: Open reschedule modal
    }

    // Cancel session
    function cancelSession(sessionId) {
      if (confirm('Are you sure you want to cancel this session?\n\nCancellations must be made at least 12 hours before the session.')) {
        alert(`Session #${sessionId} cancelled.\n\nA confirmation email will be sent.`);
        // TODO: Send cancellation request to backend
      }
    }

    // Book again with same tutor
    function bookAgain(tutorId) {
      alert(`Booking another session with tutor ${tutorId}...`);
      // window.location.href = `book-session.html?tutorId=${tutorId}`;
    }

    // Handle message submission
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = e.target.querySelector('input[type="text"]');
        const message = input.value.trim();
        
        if (message) {
          console.log('Sending message:', message);
          // TODO: Send message to backend
          alert('Message sent! (Connect to backend to see in real-time)');
          input.value = '';
        }
      });
    });

