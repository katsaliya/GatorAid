console.log("Student Dashboard JS loaded!");

// Inject delete animation CSS
(function injectDeleteAnimationCSS() {
  if (document.getElementById("deleteAnimCSS")) return;
  const style = document.createElement("style");
  style.id = "deleteAnimCSS";
  style.textContent = `
    .session-card {
      transition: opacity .25s ease, transform .25s ease, max-height .25s ease, margin .25s ease, padding .25s ease;
      max-height: 220px;
    }
    .session-card.is-deleting {
      opacity: 0;
      transform: translateX(20px);
      max-height: 0;
      margin-top: 0 !important;
      margin-bottom: 0 !important;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
      overflow: hidden;
    }
  `;
  document.head.appendChild(style);
})();

// Utility to parse local date strings
function parseLocalDate(dateStr) {
  if (!dateStr) return null;
  const normalized = String(dateStr).replaceAll("/", "-");
  const parts = normalized.split("-").map(Number);
  if (parts.length !== 3) return null;
  const [y, m, d] = parts;
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d); // local time
}

// Load student name
function loadStudentName() {
  const studentName = localStorage.getItem("userName");
  const displayElement = document.getElementById("studentNameDisplay");
  if (displayElement && studentName) {
    displayElement.textContent = studentName;
  }
}

// Load upcoming sessions
function loadUpcomingSessions() {
  const container = document.getElementById("upcomingSessions");
  if (!container) return;

  const studentEmail = localStorage.getItem("userEmail");
  if (!studentEmail) {
    container.innerHTML = `
      <div class="text-center py-8 text-slate-500">
        <div class="text-4xl mb-2">🔒</div>
        <div class="text-sm">Please log in to view sessions</div>
      </div>
    `;
    return;
  }

  const allBookings = JSON.parse(
    localStorage.getItem("studentBookings") || "[]"
  );
  const myBookings = allBookings.filter((b) => b.studentEmail === studentEmail);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingSessions = myBookings.filter((b) => {
    const sessionDate = parseLocalDate(b.sessionDate);
    if (!sessionDate) return false;
    sessionDate.setHours(0, 0, 0, 0);
    return sessionDate >= today;
  });

  upcomingSessions.sort((a, b) => {
    const da = parseLocalDate(a.sessionDate);
    const db = parseLocalDate(b.sessionDate);
    const dateCompare = (da ? da.getTime() : 0) - (db ? db.getTime() : 0);
    if (dateCompare !== 0) return dateCompare;
    return String(a.sessionTime || "").localeCompare(
      String(b.sessionTime || "")
    );
  });

  if (upcomingSessions.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-slate-500">
        <div class="text-4xl mb-2">📭</div>
        <div class="text-sm">No upcoming sessions</div>
        <a href="/search" class="text-blue-600 hover:text-blue-700 text-sm font-semibold mt-2 inline-block">Book a session</a>
      </div>
    `;
    return;
  }

  const colors = ["blue", "green", "purple"];
  const MAX_SHOW = 3; // keep your original "show top 3" behavior
  const visible = upcomingSessions.slice(0, MAX_SHOW);

  container.innerHTML =
    `<div class="text-xs text-slate-500 mb-3">
        Showing ${visible.length} of ${upcomingSessions.length} upcoming sessions
     </div>` +
    visible
      .map((session, index) => {
        const color = colors[index % colors.length];

        const date = parseLocalDate(session.sessionDate);
        const formattedDate = date
          ? date.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })
          : "(Invalid date)";

        const [hours, minutes = "00"] = String(
          session.sessionTime || "00:00"
        ).split(":");
        const hour = parseInt(hours, 10) || 0;
        const period = hour >= 12 ? "PM" : "AM";
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;

        return `
          <div class="session-card flex items-start gap-4 p-4 bg-${color}-50 border-l-4 border-${color}-500 rounded-lg"
               data-session-id="${session.timestamp}">
            <div class="text-center">
              <div class="text-2xl font-bold text-${color}-600">${displayHour}:${minutes}</div>
              <div class="text-xs text-slate-600">${period}</div>
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1">
                <h3 class="font-bold text-slate-900">${session.tutorName}</h3>
                <span class="px-2 py-1 bg-${color}-100 text-${color}-700 text-xs rounded-full">
                  ${
                    session.learningPreference === "virtual"
                      ? "💻 Virtual"
                      : "🏫 In-Person"
                  }
                </span>
              </div>
              <p class="text-sm text-slate-600">${session.subject}</p>
              <p class="text-xs text-slate-500 mt-1">${formattedDate}</p>
            </div>

            <button onclick="deleteSession('${session.timestamp}', this)"
                    class="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition text-sm">
              Delete
            </button>
          </div>
        `;
      })
      .join("");
}

// View session details (kept for compatibility; not used by UI now)
function viewSessionDetails(sessionId) {
  const allBookings = JSON.parse(
    localStorage.getItem("studentBookings") || "[]"
  );
  const session = allBookings.find(
    (b) => String(b.timestamp) === String(sessionId)
  );
  if (!session) return;

  const date = parseLocalDate(session.sessionDate);
  const formattedDate = date
    ? date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "(Invalid date)";

  alert(
    `📅 Session Details\n\nTutor: ${session.tutorName}\nSubject: ${
      session.subject
    }\nDate: ${formattedDate}\nTime: ${session.sessionTime}\nFormat: ${
      session.learningPreference === "virtual" ? "Virtual" : "In-Person"
    }\n\nStatus: ${session.status || "Pending confirmation"}`
  );
}

// Delete session (with animation + real storage update)
function deleteSession(sessionId, btnEl) {
  const studentEmail = localStorage.getItem("userEmail");
  if (!studentEmail) return;

  const allBookings = JSON.parse(
    localStorage.getItem("studentBookings") || "[]"
  );
  const id = String(sessionId);

  const target = allBookings.find((b) => String(b.timestamp) === id);

  // only allow deleting your own booking
  if (!target || target.studentEmail !== studentEmail) return;

  if (!confirm("Delete this session?")) return;

  const card = btnEl && btnEl.closest("[data-session-id]");
  if (card) card.classList.add("is-deleting");

  // Wait for animation then update storage + rerender
  setTimeout(
    () => {
      const latest = JSON.parse(
        localStorage.getItem("studentBookings") || "[]"
      );
      const next = latest.filter((b) => String(b.timestamp) !== id);
      localStorage.setItem("studentBookings", JSON.stringify(next));

      showNotification("🗑️ Session deleted", "success");
      loadUpcomingSessions();
      loadDashboardReminders();
    },
    card ? 260 : 0
  );
}

// Load dashboard messages
function loadDashboardMessages() {
  const container = document.getElementById("dashboardMessages");

  if (!container) {
    console.error("❌ Dashboard messages container not found!");
    return;
  }

  const studentEmail = localStorage.getItem("userEmail");
  if (!studentEmail) {
    container.innerHTML = `
      <div class="text-center py-8 text-slate-500">
        <div class="text-4xl mb-2">🔒</div>
        <div class="text-sm">Please log in to view messages</div>
      </div>
    `;
    return;
  }

  const allMessages = JSON.parse(
    localStorage.getItem("studentMessages") || "[]"
  );
  const myMessages = allMessages.filter(
    (msg) => msg.studentId === studentEmail || msg.studentEmail === studentEmail
  );

  if (myMessages.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-slate-500">
        <div class="text-4xl mb-2">📭</div>
        <div class="text-sm">No messages yet</div>
      </div>
    `;
    return;
  }

  myMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  const recentMessages = myMessages.slice(0, 3);

  const colors = ["blue", "green", "purple"];

  container.innerHTML = recentMessages
    .map((msg, index) => {
      const color = colors[index % colors.length];
      const timeAgo = getTimeAgo(new Date(msg.timestamp));
      const initials = getInitials(msg.tutorName);

      return `
        <div class="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition cursor-pointer" 
             onclick="openDashboardMessageDetail('${msg.id}')">
          <div class="w-12 h-12 bg-${color}-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
            ${initials}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <h3 class="font-bold text-slate-900">${msg.tutorName}</h3>
              <span class="text-xs text-slate-500">${timeAgo}</span>
            </div>
            <p class="text-sm font-semibold text-slate-700 mb-1">${
              msg.subject || "(No subject)"
            }</p>
            <p class="text-sm text-slate-600 truncate">${msg.message}</p>
          </div>
          ${
            !msg.read
              ? `<div class="w-2 h-2 bg-${color}-500 rounded-full flex-shrink-0"></div>`
              : ""
          }
        </div>
      `;
    })
    .join("");
}

// Open message detail modal
function openDashboardMessageDetail(messageId) {
  const allMessages = JSON.parse(
    localStorage.getItem("studentMessages") || "[]"
  );
  const messageIndex = allMessages.findIndex((m) => m.id === messageId);

  if (messageIndex >= 0) {
    const message = allMessages[messageIndex];

    // Mark as read
    message.read = true;
    allMessages[messageIndex] = message;
    localStorage.setItem("studentMessages", JSON.stringify(allMessages));

    showDashboardMessageModal(message);

    // Refresh to update unread indicators
    loadDashboardMessages();
    loadDashboardReminders();
  }
}

// Show message modal
function showDashboardMessageModal(message) {
  const modalHTML = `
    <div id="dashboardMessageModal" class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 sticky top-0 z-10">
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-2xl font-bold">Message from ${
              message.tutorName
            }</h2>
            <button onclick="closeDashboardMessageModal()" class="text-white hover:text-gray-200 text-4xl font-bold leading-none">&times;</button>
          </div>
          <p class="text-green-100 text-sm">${message.tutorId || "Tutor"}</p>
          <p class="text-green-200 text-xs mt-1">${new Date(
            message.timestamp
          ).toLocaleString()}</p>
        </div>

        <div class="p-6">
          <div class="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg mb-6">
            <div class="flex items-center gap-2 mb-2">
              <h3 class="font-bold text-slate-900 text-lg">${
                message.subject || "(No subject)"
              }</h3>
              ${
                message.isFromTutor
                  ? '<span class="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">Tutor Reply</span>'
                  : ""
              }
            </div>
            <p class="text-slate-700 whitespace-pre-wrap">${message.message}</p>
          </div>

          <div class="border-t pt-6">
            <h3 class="font-bold text-slate-900 mb-4">↩️ Reply to ${
              message.tutorName
            }</h3>
            <form onsubmit="handleStudentReply(event, '${
              message.id
            }')" class="space-y-4">
              <textarea id="studentReplyMessage" required rows="6"
                        placeholder="Write your reply here..."
                        class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition resize-none"></textarea>
              <div class="flex gap-3">
                <button type="button" onclick="closeDashboardMessageModal()"
                        class="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold">
                  Close
                </button>
                <button type="submit"
                        class="flex-[2] bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-bold transition">
                  📤 Send Reply
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  `;

  // Remove existing modal if any (avoid duplicates)
  const old = document.getElementById("dashboardMessageModal");
  if (old) old.remove();

  document.body.insertAdjacentHTML("beforeend", modalHTML);
  setTimeout(
    () => document.getElementById("studentReplyMessage")?.focus(),
    100
  );
}

// Handle student reply
function handleStudentReply(event, originalMessageId) {
  event.preventDefault();

  const allMessages = JSON.parse(
    localStorage.getItem("studentMessages") || "[]"
  );
  const originalMessage = allMessages.find((m) => m.id === originalMessageId);
  if (!originalMessage) return;

  const replyText = document.getElementById("studentReplyMessage").value.trim();
  if (!replyText) return;

  const studentEmail = localStorage.getItem("userEmail");
  const studentName = localStorage.getItem("userName");

  const replyMessage = {
    id: Date.now().toString(),
    tutorId: originalMessage.tutorId,
    tutorName: originalMessage.tutorName,
    studentEmail,
    studentName,
    subject: "Re: " + (originalMessage.subject || "(No subject)"),
    message: replyText,
    timestamp: new Date().toISOString(),
    read: false,
    isFromStudent: true,
  };

  const tutorMessages = JSON.parse(
    localStorage.getItem("tutorMessages") || "[]"
  );
  tutorMessages.push(replyMessage);
  localStorage.setItem("tutorMessages", JSON.stringify(tutorMessages));

  showNotification("✅ Reply sent successfully!", "success");
  closeDashboardMessageModal();
}

// Close message modal
function closeDashboardMessageModal() {
  const modal = document.getElementById("dashboardMessageModal");
  if (modal) modal.remove();
}

// Load reminders
function loadDashboardReminders() {
  const container = document.getElementById("dashboardReminders");
  if (!container) return;

  const studentEmail = localStorage.getItem("userEmail");
  if (!studentEmail) return;

  const allMessages = JSON.parse(
    localStorage.getItem("studentMessages") || "[]"
  );
  const myUnread = allMessages.filter(
    (msg) =>
      (msg.studentId === studentEmail || msg.studentEmail === studentEmail) &&
      !msg.read
  );

  const allBookings = JSON.parse(
    localStorage.getItem("studentBookings") || "[]"
  );
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingSessions = allBookings.filter((b) => {
    const sessionDate = parseLocalDate(b.sessionDate);
    if (!sessionDate) return false;
    sessionDate.setHours(0, 0, 0, 0);
    return b.studentEmail === studentEmail && sessionDate >= today;
  });

  // sort so nextSession is correct
  upcomingSessions.sort((a, b) => {
    const da = parseLocalDate(a.sessionDate);
    const db = parseLocalDate(b.sessionDate);
    const dateCompare = (da ? da.getTime() : 0) - (db ? db.getTime() : 0);
    if (dateCompare !== 0) return dateCompare;
    return String(a.sessionTime || "").localeCompare(
      String(b.sessionTime || "")
    );
  });

  const reminders = [];

  if (upcomingSessions.length > 0) {
    const nextSession = upcomingSessions[0];
    reminders.push({
      color: "blue",
      title: `${upcomingSessions.length} upcoming session${
        upcomingSessions.length > 1 ? "s" : ""
      }`,
      subtitle: nextSession.subject + " with " + nextSession.tutorName,
    });
  }

  if (myUnread.length > 0) {
    reminders.push({
      color: "green",
      title: `${myUnread.length} unread message${
        myUnread.length > 1 ? "s" : ""
      }`,
      subtitle: "From your tutors",
    });
  }

  if (reminders.length === 0) {
    reminders.push({
      color: "orange",
      title: "Find a tutor",
      subtitle: "Get help with your courses",
    });
  }

  container.innerHTML = reminders
    .map(
      (reminder) => `
        <div class="bg-white rounded-lg p-3 border border-yellow-200">
          <div class="flex items-start gap-2">
            <div class="w-2 h-2 bg-${reminder.color}-500 rounded-full mt-1.5 flex-shrink-0"></div>
            <div>
              <p class="text-sm font-semibold text-slate-900">${reminder.title}</p>
              <p class="text-xs text-slate-600">${reminder.subtitle}</p>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

// Helper functions
function getInitials(name) {
  if (!name) return "T";
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

function getTimeAgo(date) {
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
}

// Notification system
function showNotification(message, type = "info") {
  const colors = {
    success: "bg-green-500",
    info: "bg-blue-500",
    warning: "bg-yellow-500",
    error: "bg-red-500",
  };

  const notification = document.createElement("div");
  notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-xl shadow-xl z-50 animate-slide-in`;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = "0";
    notification.style.transform = "translateX(400px)";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Initialize dashboard
window.addEventListener("DOMContentLoaded", function () {
  loadStudentName();
  loadUpcomingSessions();
  loadDashboardMessages();
  loadDashboardReminders();
});

// Make functions globally available
window.viewSessionDetails = viewSessionDetails;
window.deleteSession = deleteSession;
window.openDashboardMessageDetail = openDashboardMessageDetail;
window.closeDashboardMessageModal = closeDashboardMessageModal;
window.handleStudentReply = handleStudentReply;
