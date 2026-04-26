// User dropdown menu toggle
const userMenuBtn = document.getElementById('userMenuBtn');
const userDropdown = document.getElementById('userDropdown');

if (userMenuBtn && userDropdown) {
   userMenuBtn.addEventListener('click', (e) => {
       e.stopPropagation();
       // Toggle the show class to display/hide dropdown
        if (userDropdown.classList.contains('show')) {
            userDropdown.classList.remove('show');
        } else {
            userDropdown.classList.add('show');
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });
}

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
   mobileMenuBtn.addEventListener('click', () => {
       mobileMenu.classList.toggle('hidden');
    });
}
// Subject Search Functionality
document.getElementById('subject-search').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchSubject();
    }
});

document.querySelector('.absolute.right-3').addEventListener('click', searchSubject);

function searchSubject() {
    const searchValue = document.getElementById('subject-search').value;
    if (searchValue.trim()) {
        window.location.href = `SearchPage.html?q=${encodeURIComponent(searchValue)}`;
    }
}
// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
       e.preventDefault();
       const target = document.querySelector(this.getAttribute('href'));
       if (target) {
            target.scrollIntoView({
               behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
});
