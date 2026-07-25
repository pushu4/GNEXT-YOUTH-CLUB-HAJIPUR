// Gnext Youth Club - Main Application Script

// State Management
// Filter out legacy sample suggestions from browser localStorage
let initialSuggestions = [];
try {
  const saved = JSON.parse(localStorage.getItem('gnext_suggestions'));
  if (Array.isArray(saved)) {
    initialSuggestions = saved.filter(s => 
      !s.author.includes('Amit Kumar') && 
      !s.author.includes('Vikas Sharma') && 
      !s.author.includes('Rahul Dev') &&
      !s.title.includes('1001 दीप')
    );
  }
} catch (e) {
  initialSuggestions = [];
}
localStorage.setItem('gnext_suggestions', JSON.stringify(initialSuggestions));

const state = {
  currentLang: 'hi', // default Hindi
  activeGalleryTab: 'all',
  lightboxIndex: 0,
  galleryItems: [
    {
      id: 1,
      category: 'background',
      src: 'background photo/WhatsApp Image 2026-07-25 at 9.13.29 PM.jpeg',
      titleEn: '',
      titleHi: ''
    },
    {
      id: 2,
      category: 'dipawali',
      src: 'dipawali/WhatsApp Image 2026-07-25 at 9.13.27 PM.jpeg',
      titleEn: '',
      titleHi: ''
    },
    {
      id: 3,
      category: 'dipawali',
      src: 'dipawali/WhatsApp Image 2026-07-25 at 9.13.28 PM.jpeg',
      titleEn: '',
      titleHi: ''
    },
    {
      id: 4,
      category: 'holi',
      src: 'holi/WhatsApp Image 2026-07-25 at 9.13.26 PM.jpeg',
      titleEn: '',
      titleHi: ''
    },
    {
      id: 5,
      category: 'holi',
      src: 'holi/WhatsApp Image 2026-07-25 at 9.13.30 PM.jpeg',
      titleEn: '',
      titleHi: ''
    },
    {
      id: 6,
      category: 'sawanpujai',
      src: 'sawanpujai/WhatsApp Image 2026-07-25 at 9.13.29 PM.jpeg',
      titleEn: '',
      titleHi: ''
    }
  ],
  suggestions: initialSuggestions
};

// Language Dictionary
const i18n = {
  hi: {
    brandSub: 'हाजीपुर, अरवल (बिहार)',
    navHome: 'गृह',
    navAddress: 'पता व स्थान',
    navGallery: 'फोटो गैलरी',
    navPayment: 'सहयोग / QR दान',
    navCommittee: 'समिति सदस्य',
    navSchedule: 'कार्यक्रम सूची',
    navFeedback: 'सुझाव व प्रतिक्रिया',
    heroBadge: '🚩 सर्वजन हिताय • सामाजिक एवं सांस्कृतिक संगठन',
    heroTitle: 'जी-नेक्स्ट यूथ क्लब',
    heroSubtitle: 'देवी मंदिर, हाजीपुर (अरवल) - गाँव की संस्कृति, धर्म और युवा शक्ति का प्रतीक',
    heroDesc: 'हमारा यूथ क्लब माँ देवी के चरणों में समर्पित होकर गाँव में सावन पूजा, दीपावली दीपोत्सव, होली मिलन एवं स्वच्छता-खेलकूद गतिविधियों का संचालन करता है।',
    btnContribute: 'सहयोग राशि दें (QR Code)',
    btnGallery: 'उत्सव फोटो देखें',
    addressTag: 'हमारा पता',
    addressTitle: 'स्थान एवं सम्पर्क विवरण',
    templeName: 'मंदिर:',
    villageName: 'गाँव:',
    postName: 'डाकघर (Post):',
    thanaName: 'थाना (P.S.):',
    districtName: 'जिला:',
    pinName: 'पिन कोड:',
    directionsTitle: 'गूगल मैप लोकेशन मार्गदर्शिका',
    getDirections: 'गूगल मैप पर रास्ता देखें',
    galleryTag: 'स्मृति संग्रह',
    galleryTitle: 'फोटो गैलरी एवं सांस्कृतिक झलकियां',
    tabAll: 'सभी तस्वीरें',
    tabBackground: 'परिसर',
    tabDiwali: 'दिवाली महोत्सव',
    tabHoli: 'होली उत्सव',
    tabSawan: 'सावन पूजा',
    paymentTag: 'दान एवं योगदान',
    paymentTitle: 'आपकी छोटी सी मदद हमारे लिए अनमोल है। गाँव के विकास और पूजा में आपका सहयोग, आप पर माँ का आशीर्वाद बनाए रखेगा।',
    paymentDesc: 'आपकी छोटी सी आर्थिक मदद से गाँव में त्यौहारों का आयोजन, सजावट, रोशनी और भण्डारा सम्भव हो पाता है। PhonePe, Google Pay, Paytm या किसी भी UPI ऐप से स्कैनर द्वारा योगदान दें।',
    copyUpi: 'UPI ID कॉपी करें',
    copiedText: 'UPI ID कॉपी हो गया!',
    downloadQr: 'QR डाउनलोड करें',
    transparencyTitle: 'आपके योगदान का उपयोग:',
    trans1: 'सावन पूजा',
    trans2: 'दिवाली मंदिर भव्य रोशनी व दीपोत्सव',
    trans3: 'होली मिलन एवं सांस्कृतिक मंच',
    trans4: 'गाँव में स्वच्छता एवं खेलकूद प्रतियोगिता',
    navHistory: 'पिछले वर्षों का दान',
    historyTag: 'पारदर्शिता एवं ऑडिट',
    historyTitle: 'विगत वर्षों के आय-व्यय व दान का विवरण',
    historyDocTitle: 'आधिकारिक दान एवं आय-व्यय दस्तावेज़',
    historyDocSub: 'गूगल ड्राइव द्वारा सुरक्षित एवं प्रमाणित दस्तावेज़',
    historyDesc: 'यूथ क्लब की पूर्ण पारदर्शिता हेतु पिछले वर्षों में ग्रामीणों एवं दानदाताओं द्वारा दी गई सहयोग राशि तथा उनके आय-व्यय की विस्तृत सूची का आधिकारिक दस्तावेज़ देखने के लिए नीचे दिए गए बटन पर क्लिक करें।',
    btnHistory: 'विगत वर्षों की चंदा सूची देखें (View Donation Document)',
    committeeTag: 'प्रबंधकारिणी',
    committeeTitle: 'यूथ क्लब समिति सदस्य',
    scheduleTag: 'वार्षिक कैलेंडर',
    scheduleTitle: 'आगामी एवं प्रमुख कार्यक्रम',
    countdownTitle: '⏰ आगामी मुख्य उत्सव की उल्टी गिनती (Countdown)',
    days: 'दिन',
    hours: 'घंटे',
    minutes: 'मिनट',
    seconds: 'सेकंड',
    feedbackTag: 'जन सुझाव',
    feedbackTitle: 'समुदाय सुझाव एवं प्रतिक्रिया',
    formTitle: 'अपना सुझाव या विचार साझा करें',
    nameLabel: 'आपका नाम:',
    categoryLabel: 'श्रेणी (Category):',
    titleLabel: 'सुझाव का शीर्षक:',
    bodyLabel: 'विस्तृत विवरण:',
    submitBtn: 'सुझाव सबमिट करें',
    recentTitle: 'ग्रामीणों द्वारा दिए गए सुझाव:'
  },
  en: {
    brandSub: 'Hajipur, Arwal (Bihar)',
    navHome: 'Home',
    navAddress: 'Address',
    navGallery: 'Gallery',
    navPayment: 'Contribute / QR',
    navHistory: "Previous Years' Donations",
    navCommittee: 'Committee',
    navSchedule: 'Event Schedule',
    navFeedback: 'Suggestions',
    heroBadge: '🚩 Unity, Culture & Community Welfare',
    heroTitle: 'Gnext Youth Club',
    heroSubtitle: 'Devi Mandir, Hajipur (Arwal) - Empowering Youth & Preserving Heritage',
    heroDesc: 'Our Youth Club organizes annual Sawan Puja, Diwali illumination, Holi gatherings, and community sports & cleanliness drives.',
    btnContribute: 'Contribute via QR',
    btnGallery: 'Explore Festival Gallery',
    addressTag: 'Our Address',
    addressTitle: 'Location & Contact Details',
    templeName: 'Temple:',
    villageName: 'Village:',
    postName: 'Post Office:',
    thanaName: 'Police Station:',
    districtName: 'District:',
    pinName: 'PIN Code:',
    directionsTitle: 'Google Maps Directions',
    getDirections: 'Open in Google Maps',
    galleryTag: 'Memories',
    galleryTitle: 'Photo Gallery & Highlights',
    tabAll: 'All Photos',
    tabBackground: 'Campus',
    tabDiwali: 'Diwali Festival',
    tabHoli: 'Holi Celebrations',
    tabSawan: 'Sawan Puja',
    paymentTag: 'Contributions',
    paymentTitle: 'Your small support is invaluable to us. Your contribution to village development and puja will bring Mother’s blessings upon you.',
    paymentDesc: 'Your support helps us organize grand temple decorations, cultural events, community feasts, and youth activities.',
    copyUpi: 'Copy UPI ID',
    copiedText: 'UPI ID Copied!',
    downloadQr: 'Download QR',
    transparencyTitle: 'Fund Utilization:',
    trans1: 'Sawan Puja',
    trans2: 'Diwali Illumination & 1001 Lamp Drive',
    trans3: 'Holi Milan Cultural Stage',
    trans4: 'Cleanliness & Annual Sports Competitions',
    historyTag: 'Transparency & Audit',
    historyTitle: "Previous Years' Donation Details",
    historyDocTitle: 'Official Accounts & Donation Document',
    historyDocSub: 'Secured & verified document via Google Drive',
    historyDesc: "For full financial transparency of our youth club, click the button below to view the official document containing detailed donation lists and expenditure records from previous years.",
    btnHistory: "View Previous Years' Donation Document",
    committeeTag: 'Leadership',
    committeeTitle: 'Executive Committee Members',
    scheduleTag: 'Annual Calendar',
    scheduleTitle: 'Upcoming & Key Events',
    countdownTitle: '⏰ Countdown to Next Grand Event',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Mins',
    seconds: 'Secs',
    feedbackTag: 'Community Voice',
    feedbackTitle: 'Suggestions & Community Feedback',
    formTitle: 'Share Your Suggestion or Idea',
    nameLabel: 'Your Name:',
    categoryLabel: 'Category:',
    titleLabel: 'Suggestion Title:',
    bodyLabel: 'Detailed Proposal:',
    submitBtn: 'Submit Suggestion',
    recentTitle: 'Community Suggestions:'
  }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  renderSuggestions();
  initCountdown();
  setupEventListeners();
  updateLanguage(state.currentLang);
});

// Setup Event Listeners
function setupEventListeners() {
  // Language Switcher Toggle
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.currentLang = state.currentLang === 'hi' ? 'en' : 'hi';
      langToggle.querySelector('span').textContent = state.currentLang === 'hi' ? 'EN' : 'हिन्दी';
      updateLanguage(state.currentLang);
    });
  }

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Gallery Tab Switching
  const tabBtns = document.querySelectorAll('.gallery-tabs .tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeGalleryTab = btn.getAttribute('data-tab');
      renderGallery();
    });
  });

  // Lightbox Close & Navigation
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Preset Payment Amount Selector
  const presetBtns = document.querySelectorAll('.preset-btn');
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showToast(`Selected Contribution: ${btn.textContent}`);
    });
  });

  // Copy UPI Action
  const copyUpiBtn = document.getElementById('copyUpiBtn');
  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', () => {
      const upiText = 'apnahajipur@ptyes';
      navigator.clipboard.writeText(upiText).then(() => {
        showToast(i18n[state.currentLang].copiedText || 'UPI ID Copied!');
      }).catch(() => {
        showToast('UPI: apnahajipur@ptyes');
      });
    });
  }

  // Feedback Form Submission
  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('authorInput').value.trim();
      const category = document.getElementById('categoryInput').value;
      const title = document.getElementById('titleInput').value.trim();
      const body = document.getElementById('bodyInput').value.trim();

      if (!author || !title || !body) {
        showToast('कृपया सभी फील्ड भरें (Please fill all fields)');
        return;
      }

      const newSuggestion = {
        id: Date.now(),
        author,
        category,
        title,
        body,
        upvotes: 1,
        upvoted: true
      };

      state.suggestions.unshift(newSuggestion);
      localStorage.setItem('gnext_suggestions', JSON.stringify(state.suggestions));
      renderSuggestions();
      feedbackForm.reset();
      showToast('सुझाव सफलतापूर्वक दर्ज किया गया! धन्यवाद!');
    });
  }
}

// Update Language Translations Across DOM
function updateLanguage(lang) {
  const dict = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  renderGallery();
  renderSuggestions();
}

// Render Gallery Items grouped into Festival Sections/Albums
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const categories = [
    { key: 'background', icon: 'fas fa-campground', titleHi: '🚩 परिसर की तस्वीरें', titleEn: '🚩 Campus Photos' },
    { key: 'dipawali', icon: 'fas fa-diya', titleHi: '🪔 दिवाली महामहोत्सव फोटो', titleEn: '🪔 Diwali Festival Photos' },
    { key: 'holi', icon: 'fas fa-palette', titleHi: '🎨 होली रंगोत्सव फोटो', titleEn: '🎨 Holi Festival Photos' },
    { key: 'sawanpujai', icon: 'fas fa-om', titleHi: '🔱 सावन महापूजा फोटो', titleEn: '🔱 Sawan Puja Photos' }
  ];

  const activeCategories = state.activeGalleryTab === 'all'
    ? categories
    : categories.filter(c => c.key === state.activeGalleryTab);

  grid.innerHTML = activeCategories.map(cat => {
    const items = state.galleryItems.filter(item => item.category === cat.key);
    if (items.length === 0) return '';

    const title = state.currentLang === 'hi' ? cat.titleHi : cat.titleEn;
    const countText = state.currentLang === 'hi' ? `${items.length} तस्वीरें` : `${items.length} Photos`;

    return `
      <div class="gallery-album-block">
        <div class="gallery-album-header">
          <h3 class="gallery-album-title"><i class="${cat.icon}"></i> ${title}</h3>
          <span class="gallery-album-count">${countText}</span>
        </div>
        <div class="gallery-grid-nested">
          ${items.map(item => {
            const itemIdx = state.galleryItems.findIndex(g => g.id === item.id);
            return `
              <div class="gallery-item" onclick="openLightbox(${itemIdx}, 'all')">
                <img src="${item.src}" alt="Gnext Youth Club Photo" loading="lazy" />
                <div class="gallery-caption-overlay">
                  <div class="gallery-zoom-icon"><i class="fas fa-search-plus"></i></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function getCategoryBadge(cat) {
  const map = {
    background: 'परिसर / Campus',
    dipawali: 'दिवाली / Diwali',
    holi: 'होली / Holi',
    sawanpujai: 'सावन पूजा / Sawan'
  };
  return map[cat] || cat;
}

// Lightbox Navigation
function openLightbox(index, tab) {
  const filtered = tab === 'all'
    ? state.galleryItems
    : state.galleryItems.filter(item => item.category === tab);
  
  state.lightboxItems = filtered;
  state.lightboxIndex = index;

  updateLightboxContent();
  const modal = document.getElementById('lightboxModal');
  if (modal) modal.classList.add('active');
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (modal) modal.classList.remove('active');
}

function navigateLightbox(dir) {
  if (!state.lightboxItems || state.lightboxItems.length === 0) return;
  state.lightboxIndex = (state.lightboxIndex + dir + state.lightboxItems.length) % state.lightboxItems.length;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;

  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  if (img) img.src = item.src;
  if (caption) caption.textContent = '';
}

// Render Suggestions List
function renderSuggestions() {
  const container = document.getElementById('suggestionsList');
  if (!container) return;

  if (!state.suggestions || state.suggestions.length === 0) {
    container.innerHTML = state.currentLang === 'hi'
      ? '<div style="text-align: center; color: var(--text-muted); padding: 2.5rem 1rem; background: rgba(0,0,0,0.25); border-radius: var(--radius-md); border: 1px dashed var(--card-border);"><i class="fas fa-comment-slash" style="font-size: 2.2rem; margin-bottom: 0.8rem; color: var(--saffron-gold); display: block;"></i> अभी तक कोई सुझाव दर्ज नहीं किया गया है। पहला सुझाव देने के लिए ऊपर फ़ॉर्म भरें!</div>'
      : '<div style="text-align: center; color: var(--text-muted); padding: 2.5rem 1rem; background: rgba(0,0,0,0.25); border-radius: var(--radius-md); border: 1px dashed var(--card-border);"><i class="fas fa-comment-slash" style="font-size: 2.2rem; margin-bottom: 0.8rem; color: var(--saffron-gold); display: block;"></i> No suggestions submitted yet. Use the form above to share your idea!</div>';
    return;
  }

  container.innerHTML = state.suggestions.map(s => `
    <div class="suggestion-card">
      <div class="suggestion-content">
        <div class="suggestion-header">
          <span class="suggestion-category">${s.category}</span>
          <span class="suggestion-author"><i class="fas fa-user-circle"></i> ${s.author}</span>
        </div>
        <div class="suggestion-title">${s.title}</div>
        <div class="suggestion-body">${s.body}</div>
      </div>
      <button class="upvote-btn ${s.upvoted ? 'upvoted' : ''}" onclick="toggleUpvote(${s.id})">
        <i class="fas fa-arrow-up"></i>
        <span class="upvote-count">${s.upvotes}</span>
      </button>
    </div>
  `).join('');
}

// Toggle Suggestion Upvote
function toggleUpvote(id) {
  const suggestion = state.suggestions.find(s => s.id === id);
  if (suggestion) {
    if (suggestion.upvoted) {
      suggestion.upvotes -= 1;
      suggestion.upvoted = false;
    } else {
      suggestion.upvotes += 1;
      suggestion.upvoted = true;
    }
    localStorage.setItem('gnext_suggestions', JSON.stringify(state.suggestions));
    renderSuggestions();
  }
}

// Event Countdown Timer
function initCountdown() {
  // Target next upcoming event: Sawan Pujai on Thursday, August 27, 2026
  const eventDate = new Date('2026-08-27T00:00:00').getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const dEl = document.getElementById('countDays');
    const hEl = document.getElementById('countHours');
    const mEl = document.getElementById('countMins');
    const sEl = document.getElementById('countSecs');

    if (dEl) dEl.textContent = String(days).padStart(2, '0');
    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
    if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Notification Toast Helper
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-info-circle"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
