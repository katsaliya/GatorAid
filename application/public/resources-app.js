// resources-app.js
// This file contains ONLY the logic/functions - no data!

let currentCategory = 'all';

// 1. HERO FEATURED (Magazine Style)
function renderHeroFeatured() {
  const hero = document.getElementById('heroFeatured');
  hero.innerHTML = `
    <div class="max-w-3xl mx-auto">
      <!-- Large Featured -->
      <div class="bg-gradient-to-br from-blue-50 to-white border border-slate-200 rounded-3xl p-8 text-slate-900 shadow-2xl hover-lift relative overflow-hidden">
        <div class="relative z-10">
          <div class="text-7xl mb-4">📚</div>
          <h3 class="text-3xl font-bold mb-4">Ace Your Midterms</h3>
          <p class="text-lg text-slate-500 mb-6">Complete week-by-week study plan to dominate your exams</p>
          <a href="resources/AceMidterm.pdf" 
             target="_blank"
             class="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:shadow-xl transition inline-flex items-center gap-2">
            Read Guide
          </a>
        </div>
      </div>
    </div>
  `;
}

// 2. HORIZONTAL SCROLL (Templates)
function renderTemplates() {
  const scroll = document.getElementById('templatesScroll');
  scroll.innerHTML = resources.templates.map(item => `
    <div class="scroll-item w-64 bg-white rounded-2xl p-6 shadow-lg hover-lift text-center border-2 border-purple-100">
      <div class="w-16 h-16 mx-auto mb-4 bg-slate-900 rounded-xl flex items-center justify-center text-3xl shadow-lg">
        ${item.icon}
      </div>
      <h3 class="font-bold text-gray-800 mb-2">${item.title}</h3>
      <p class="text-sm text-gray-600 mb-4">${item.description}</p>
      <a href="resources/${item.filename}" 
         target="_blank"
         class="block w-full bg-slate-900  text-white px-4 py-2 rounded-lg font-semibold hover:from-slate-600 hover:to-slate-900 transition text-center no-underline">
        📄 View
      </a>
    </div>
  `).join('');
}

// 3. LIST VIEW (Tutoring)
function renderTutoringList() {
  const list = document.getElementById('tutoringList');
  list.innerHTML = resources.tutoring.map((item, index) => `
    <div class="bg-white rounded-2xl p-6 shadow-lg hover-lift flex items-center gap-6 border-l-4 border-blue-500">
      <div class="text-5xl " style="animation-delay: ${index * 0.2}s">${item.icon}</div>
      <div class="flex-1">
        <h3 class="text-xl font-bold text-gray-800 mb-2">${item.title}</h3>
        <p class="text-gray-600">${item.description}</p>
      </div>
      <div class="text-right">
        <a href="resources/${item.filename}" 
           target="_blank"
           class="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2 no-underline">
          Read 
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </div>
  `).join('');
}
// 4. ACCORDION (Wellness)
function renderWellnessAccordion() {
  const accordion = document.getElementById('wellnessAccordion');
  accordion.innerHTML = resources.wellness.map((item, index) => `
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-green-100">
      <button onclick="toggleAccordion(${index})" class="w-full px-6 py-4 flex items-center justify-between hover:bg-green-50 transition">
        <div class="flex items-center gap-4">
          <span class="text-3xl">${item.icon}</span>
          <div class="text-left">
            <h3 class="font-bold text-gray-800">${item.title}</h3>
          </div>
        </div>
        <svg class="w-6 h-6 text-green-600 transform transition-transform accordion-arrow-${index}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      <div class="accordion-content accordion-content-${index} px-6 pb-0">
        <div class="pb-6 pt-2 border-t border-gray-100">
          <p class="text-gray-600 mb-4">${item.description}</p>
          <a href="resources/${item.filename}" 
             target="_blank"
             class="inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition no-underline">
            Read Full Article →
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleAccordion(index) {
  const content = document.querySelector(`.accordion-content-${index}`);
  const arrow = document.querySelector(`.accordion-arrow-${index}`);
  content.classList.toggle('active');
  arrow.classList.toggle('rotate-180');
}

// Open resource - ADD THIS FUNCTION
function openResource(resource) {
  console.log('Opening resource:', resource);
  
  // Check if it has an internal link (like LinkedIn tips page)
  if (resource.link) {
    window.location.href = resource.link;
  } 
  // Check if it has a PDF filename
  else if (resource.filename) {
    window.open(`resources/${resource.filename}`, '_blank');
  } 
  else {
    console.error('Resource has no link or filename:', resource);
    alert('Sorry, this resource is not available yet.');
  }
}

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 6. GRID WITH SIDEBAR (Career) 
function renderCareerSection() {
  const main = document.getElementById('careerMain');
  const sidebar = document.getElementById('careerSidebar');
  const featured = resources.career.find(r => r.featured);
  const others = resources.career.filter(r => !r.featured);
  
  // Escape JSON for HTML attribute
  const featuredJson = JSON.stringify(featured).replace(/"/g, '&quot;');
  
  main.innerHTML = `
    <div class="bg-gray-300 rounded-3xl p-8 text-slate-900 shadow-2xl hover-lift h-full">
      <span class="inline-block px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-bold mb-4">💼 CAREER SPOTLIGHT</span>
      <div class="text-6xl mb-4">${featured.icon}</div>
      <h3 class="text-3xl font-bold mb-4">${featured.title}</h3>
      <p class="text-lg text-slate-900 mb-6">${featured.description}</p>
     
    </div>
  `;
  
  sidebar.innerHTML = others.map(item => {
    const itemJson = JSON.stringify(item).replace(/"/g, '&quot;');
    return `
      <div class="bg-white rounded-2xl p-5 shadow-lg hover-lift border-2 border-pink-100">
        <div class="flex items-start gap-3">
          <div class="text-3xl">${item.icon}</div>
          <div class="flex-1">
            <h3 class="font-bold text-gray-800 mb-1">${item.title}</h3>
            <p class="text-sm text-gray-600 mb-2">${item.description}</p>
            <button onclick='openResource(${itemJson})' class="text-sm text-pink-600 font-semibold hover:underline">
              Read →
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}



// Filter by category
// Filter by category - FIXED VERSION
function filterCategory(category) {
  currentCategory = category;
  
  // Update active button
  document.querySelectorAll('.category-badge').forEach(btn => {
    btn.classList.remove('active-category');
  });
  event.target.classList.add('active-category');
  
  // Show/hide sections based on category
  const sections = {
    'heroFeatured': ['all', 'tutoring'],
    'templatesSection': ['all', 'templates'],
    'tutoringSection': ['all', 'tutoring'],
    'wellnessSection': ['all', 'wellness'],
    'careerSection': ['all', 'career']
  };
  
  // Hide all sections first
  Object.keys(sections).forEach(sectionId => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.style.display = 'none';
    }
  });
  
  // Show only relevant sections
  Object.keys(sections).forEach(sectionId => {
    const element = document.getElementById(sectionId);
    if (element && sections[sectionId].includes(category)) {
      element.style.display = 'block';
    }
  });
}

// Search functionality
function initSearch() {
  document.getElementById('searchInput').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    // TODO: Implement search logic
    console.log('Searching for:', searchTerm);
  });
}

// Scroll templates
function scrollTemplates(direction) {
  const container = document.getElementById('templatesScroll');
  const scrollAmount = 300;
  if (direction === 'right') {
    container.scrollLeft += scrollAmount;
  } else {
    container.scrollLeft -= scrollAmount;
  }
}



// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  renderHeroFeatured();
  renderTemplates();
  renderTutoringList();
  renderWellnessAccordion();

  renderCareerSection();
 
  initSearch();
});