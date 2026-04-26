console.log('Search JS loaded!');

// Placeholder SVG for missing images
const PLACEHOLDER =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">
        <rect width="100%" height="100%" fill="#e5e7eb"/>
        <text x="50%" y="50%" text-anchor="middle" fill="#6b7280" font-size="20" font-family="Arial">No image</text>
    </svg>`);

// Helper: Clear all local tutors (for testing)
function clearLocalTutors() {
    localStorage.removeItem('localTutors');
    console.log('Local tutors cleared!');
    location.reload();
}

// Helper: View all local tutors
function viewLocalTutors() {
    const tutors = JSON.parse(localStorage.getItem('localTutors') || '[]');
    console.log('Local Tutors:', tutors);
    return tutors;
}

// Expose to window for debugging
window.clearLocalTutors = clearLocalTutors;
window.viewLocalTutors = viewLocalTutors;

// DOM Elements
const $ = (id) => document.getElementById(id);
const categoryEl = $('category');
const qEl = $('q');
const ratingEl = $('rating');
const formEl = $('searchForm');
const resultsCountEl = $('resultsCount');
const resultsGridEl = $('resultsGrid');
const clearBtn = $('clearBtn');
const searchBtn = $('searchBtn');

// URL Parameter Management
function readParams() {
    const url = new URL(window.location.href);
    const cat = url.searchParams.get('cat') || '';
    const q = url.searchParams.get('q') || '';
    const rating = url.searchParams.get('rating') || '';
    categoryEl.value = cat;
    qEl.value = q;
    if (ratingEl) ratingEl.value = rating;
    return { cat, q, rating };
}

function writeParams(cat, q, rating) {
    const url = new URL(window.location.href);
    if (!cat) url.searchParams.delete('cat');
    else url.searchParams.set('cat', cat);
    if (!q) url.searchParams.delete('q');
    else url.searchParams.set('q', q);
    if (!rating) url.searchParams.delete('rating');
    else url.searchParams.set('rating', rating);
    history.replaceState(null, '', url.toString());
}

// API Call - Fetch tutors from backend AND localStorage
async function searchItems(category, query, minRating) {
    try {
        // First, get tutors from localStorage
        let localTutors = JSON.parse(localStorage.getItem('localTutors') || '[]');
        console.log('Local tutors found:', localTutors.length);
        
        // Try to fetch from API
        let apiTutors = [];
        try {
            const params = new URLSearchParams();
            if (category) params.append('category', category);
            if (query) params.append('query', query);

            const response = await fetch(`/api/tutors?${params.toString()}`);
            const data = await response.json();

            if (data.tutors) {
    apiTutors = data.tutors;
                console.log('API tutors found:', apiTutors.length);
            }
        } catch (apiError) {
            console.log('API unavailable, using only localStorage tutors');
        }
        
        // Combine both sources (remove duplicates by email)
        const allTutors = [...localTutors];
        
        // Add API tutors that don't exist in localStorage
        apiTutors.forEach(apiTutor => {
            const exists = localTutors.some(local => 
                local.email === apiTutor.email || 
                local.tutorId === apiTutor.tutorId
            );
            if (!exists) {
                allTutors.push(apiTutor);
            }
        });
        
        console.log('Total tutors (combined):', allTutors.length);
        
        // Filter by category if specified
        let filtered = allTutors;
        if (category) {
            filtered = allTutors.filter(tutor => 
                tutor.category === category || 
                tutor.major === category ||
                (tutor.subjects && tutor.subjects.includes(category))
            );
        }
        
        // Filter by search query if specified
        if (query) {
            const lowerQuery = query.toLowerCase();
            filtered = filtered.filter(tutor => 
                (tutor.name && tutor.name.toLowerCase().includes(lowerQuery)) ||
                (tutor.bio && tutor.bio.toLowerCase().includes(lowerQuery)) ||
                (tutor.major && tutor.major.toLowerCase().includes(lowerQuery)) ||
                (tutor.subjects && tutor.subjects.some(s => s.toLowerCase().includes(lowerQuery)))
            );
        }
        
        // Filter by minimum rating if specified
        if (minRating) {
            const minRatingNum = parseFloat(minRating);
            filtered = filtered.filter(tutor => {
                const tutorRating = tutor.ratingAverage || tutor.rating || 0;
                return tutorRating >= minRatingNum;
            });
        }
        
        return filtered;
        
    } catch (error) {
        console.error('Search error:', error);
        // Fallback to just localStorage
        return JSON.parse(localStorage.getItem('localTutors') || '[]');
    }
}

// Render Functions
function renderCount(n) {
    resultsCountEl.textContent = `Showing ${n} result${n === 1 ? '' : 's'}`;
}

function card(item) {
    const tutorId = item.tutorId || item.id;
    const avatarSeed = tutorId || 'Tutor';
    const avatarUrl = `https://api.dicebear.com/7.x/big-ears/svg?seed=${avatarSeed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
    const imgSrc = item.imageUrl || item.profileImage || avatarUrl;
    const tutorName = item.name || `Tutor #${tutorId}`;
    const tutorBio = item.bio || 'No bio available';
    const tutorMajor = item.major || item.category || 'General';
    const rating = item.ratingAverage || item.rating;
    const reviews = item.totalReviews ? `(${item.totalReviews} reviews)` : '';

    return `
        <article class="tutor-card">
            <div class="tutor-card-image">
                <img src="${imgSrc}" alt="${tutorName}" onerror="this.src='${PLACEHOLDER}'">
            </div>
            <div class="tutor-card-content">
                <h3 class="tutor-name">${tutorName}</h3>
                <p class="tutor-bio">${tutorBio}</p>
                <div class="tutor-meta">
                    <span class="subject-badge">${tutorMajor}</span>
                    ${rating ? `<span class="rating-text">⭐ ${rating} ${reviews}</span>` : ''}
                </div>
                <a href="/tutor-profile?id=${tutorId}" class="view-profile-btn">
                    View Profile
                </a>
            </div>
        </article>`;
}
function renderResults(list) {
    if (!list.length) {
        resultsGridEl.innerHTML = `
            <div style="grid-column: 1 / -1;">
                <div class="empty-state">
                    <div class="empty-state-icon">🔍</div>
                    <p class="empty-state-text">No tutors found. Try adjusting your filters.</p>
                </div>
            </div>`;
        return;
    }
    resultsGridEl.innerHTML = list.map(card).join('');
}

// Event Handlers
formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cat = categoryEl.value;
    const q = qEl.value;
    const rating = ratingEl ? ratingEl.value : '';

    writeParams(cat, q, rating);

    searchBtn.disabled = true;
    searchBtn.textContent = 'Searching…';

    const results = await searchItems(cat, q, rating);

    renderCount(results.length);
    renderResults(results);

    searchBtn.disabled = false;
    searchBtn.textContent = 'Search';
});

clearBtn.addEventListener('click', async () => {
    categoryEl.value = '';
    qEl.value = '';
    if (ratingEl) ratingEl.value = '';
    writeParams('', '', '');

    searchBtn.disabled = true;
    searchBtn.textContent = 'Searching…';

    const results = await searchItems('', '', '');
    renderCount(results.length);
    renderResults(results);

    searchBtn.disabled = false;
    searchBtn.textContent = 'Search';
});

// Initial Load
(async function init() {
    const { cat, q, rating } = readParams();

    searchBtn.disabled = true;
    searchBtn.textContent = 'Loading…';

    const results = await searchItems(cat, q, rating);
    renderCount(results.length);
    renderResults(results);

    searchBtn.disabled = false;
    searchBtn.textContent = 'Search';
})();