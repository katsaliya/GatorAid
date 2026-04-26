  // Get tutor info from URL
    const urlParams = new URLSearchParams(window.location.search);
    const tutorId = urlParams.get('tutorId');
    const tutorName = urlParams.get('tutorName');

    // Select conversation
    function selectConversation(element, conversationId) {
      // Remove active class from all
      document.querySelectorAll('.conversation-item').forEach(item => {
        item.classList.remove('bg-indigo-50', 'border-indigo-600');
        item.classList.add('border-transparent');
      });
      
      // Add active to selected
      element.classList.remove('border-transparent');
      element.classList.add('bg-indigo-50', 'border-indigo-600');
      
      // TODO: Load messages for this conversation from backend
      console.log('Selected conversation:', conversationId);
      
      // Scroll to bottom
      scrollToBottom();
    }

    // Send message
    document.getElementById('messageForm').addEventListener('submit', (e) => {
      e.preventDefault();
      
      const messageInput = document.getElementById('messageInput');
      const messageText = messageInput.value.trim();
      
      if (!messageText) return;
      
      // Add message to UI immediately
      addMessageToUI(messageText);
      
      // Clear input
      messageInput.value = '';
      messageInput.style.height = 'auto';
      
      // TODO: Send to backend
      console.log('Sending message:', messageText);
      // fetch('/api/messages/send', { ... })
    });

    // Add message to UI
    function addMessageToUI(text) {
      const messagesArea = document.getElementById('messagesArea');
      const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      
      const messageHTML = `
        <div class="flex gap-3 justify-end animate-fadeIn">
          <div class="flex-1 max-w-xl">
            <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl rounded-tr-sm p-4 shadow-sm">
              <p class="text-white">${escapeHtml(text)}</p>
            </div>
            <span class="text-xs text-slate-500 mt-1 block text-right">${time}</span>
          </div>
          <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
            ME
          </div>
        </div>`;
      
      messagesArea.insertAdjacentHTML('beforeend', messageHTML);
      scrollToBottom();
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    // Scroll to bottom
    function scrollToBottom() {
      const messagesArea = document.getElementById('messagesArea');
      messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    // Handle Enter key (send on Enter, new line on Shift+Enter)
    function handleKeyPress(event) {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        document.getElementById('messageForm').dispatchEvent(new Event('submit'));
      }
    }

    // Auto-resize textarea
    document.getElementById('messageInput').addEventListener('input', function() {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 150) + 'px';
    });

    // Attach file
    function attachFile() {
      // Create hidden file input
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*,.pdf,.doc,.docx,.txt';
      input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          console.log('File selected:', file.name);
          alert(`📎 File selected: ${file.name}\n\nIn production, this will upload to your backend.`);
          // TODO: Upload file to backend
          // uploadFile(file);
        }
      };
      input.click();
    }

    // Start new conversation
    function startNewConversation() {
      alert('💬 New Conversation\n\nThis will open a modal to select a tutor and start chatting.\n\nConnect to backend to implement.');
    }

    // View tutor profile
    function viewTutorProfile() {
      if (tutorId) {
        window.location.href = `tutor-profile.html?id=${tutorId}`;
      } else {
        alert('Opening tutor profile...');
      }
    }

    // Search conversations
    document.getElementById('searchConversations').addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const conversations = document.querySelectorAll('.conversation-item');
      
      conversations.forEach(conv => {
        const text = conv.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
          conv.style.display = '';
        } else {
          conv.style.display = 'none';
        }
      });
    });

    // Auto-scroll to bottom on page load
    window.addEventListener('load', () => {
      scrollToBottom();
    });