

window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    setTimeout(() => loader.style.display = 'none', 600);
  }, 2000);
});


const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();
document.querySelectorAll('a,button,.product-card,.catalog-nav-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '16px';
    cursor.style.height = '16px';
    ring.style.width = '56px';
    ring.style.height = '56px';
    ring.style.borderColor = 'rgba(90,144,255,0.7)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '8px';
    cursor.style.height = '8px';
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.borderColor = 'rgba(90,144,255,0.4)';
  });
});


window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 80);
});


const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 40; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.width = (Math.random() * 3 + 1) + 'px';
  p.style.height = p.style.width;
  p.style.animationDuration = (Math.random() * 15 + 8) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  particlesContainer.appendChild(p);
}


const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => observer.observe(el));

const productCarousel = document.getElementById('productsCarousel');
const productCards = Array.from(productCarousel.querySelectorAll('.product-card'));
let currentProductCategory = 'all';
let currentProductIndex = 0;

function getVisibleProductCards() {
  return productCards.filter(card => currentProductCategory === 'all' || card.dataset.category === currentProductCategory);
}

function updateProductCarousel() {
  const visibleCards = getVisibleProductCards();

  productCards.forEach(card => {
    card.classList.remove('active', 'prev', 'next', 'is-visible');
    card.style.display = 'none';
  });

  if (!visibleCards.length) return;

  currentProductIndex = ((currentProductIndex % visibleCards.length) + visibleCards.length) % visibleCards.length;

  visibleCards.forEach(card => {
    card.style.display = 'flex';
    card.classList.add('is-visible');
  });

  const activeCard = visibleCards[currentProductIndex];
  activeCard.classList.add('active');

  if (visibleCards.length > 1) {
    const nextCard = visibleCards[(currentProductIndex + 1) % visibleCards.length];
    nextCard.classList.add('next');
  }

  if (visibleCards.length > 2) {
    const prevCard = visibleCards[(currentProductIndex - 1 + visibleCards.length) % visibleCards.length];
    prevCard.classList.add('prev');
  }
}

function slideCarousel(dir) {
  const visibleCards = getVisibleProductCards();
  if (visibleCards.length <= 1) return;

  currentProductIndex = (currentProductIndex + dir + visibleCards.length) % visibleCards.length;
  updateProductCarousel();
}

function filterProducts(cat, btn) {
  currentProductCategory = cat;
  currentProductIndex = 0;
  document.querySelectorAll('.catalog-nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateProductCarousel();
}


const testimonialsTrack = document.getElementById('testimonialsTrack');
const testimonialCards = Array.from(testimonialsTrack.querySelectorAll('.testimonial-card'));
let testIndex = 0;

function updateTestimonialsCarousel() {
  const maxIndex = Math.max(0, testimonialCards.length - 1);
  testIndex = Math.max(0, Math.min(maxIndex, testIndex));
  const cardWidth = testimonialCards[0] ? testimonialCards[0].getBoundingClientRect().width : 0;
  const offset = testIndex * cardWidth;
  testimonialsTrack.style.transform = `translateX(-${offset}px)`;
}

function slideTestimonials(dir) {
  testIndex += dir;
  updateTestimonialsCarousel();
}


const products = [
  {
    badge: 'New Arrival',
    name: 'One way glasses',
    tagline: 'One-way luxury glasses. They see you. You see nothing.',
    visual: '<img src="prods/glass.png" alt="One way glasses">',
    price: '₱921,200',
    desc: 'Handcrafted Italian acetate frames engineered for absolute visual uselessness. The One way glasses feature zero optical clarity while maintaining extraordinary luxury aesthetics. Designed for individuals who value appearance over functionality in its purest form.',
    specs: [
      ['Visibility', '0%'],
      ['Frame material', 'Italian acetate'],
      ['Lens clarity', 'None'],
      ['Craftsmanship', 'Hand-finished'],
      ['Purpose', 'Entirely cosmetic']
    ]
  },

  {
    badge: 'Bestseller',
    name: 'Echo mute',
    tagline: 'A luxury alarm clock that wakes you up only when you are already awake.',
    visual: '<img src="prods/echo.png" alt="Echo mute">',
    price: '₱2,389,900',
    desc: 'Mahogany casing. Swiss movement. Precision-engineered targeted silence technology ensures the alarm becomes audible only after you are fully awake. A masterpiece of unnecessary innovation and acoustic disappointment.',
    specs: [
      ['Case', 'African mahogany'],
      ['Movement', 'Swiss ETA'],
      ['Wake accuracy', 'Always too late'],
      ['Sound direction', 'Away from owner'],
      ['Luxury level', 'Excessive']
    ]
  },

  {
    badge: 'Sold Out',
    name: 'Anti Clock',
    tagline: 'Technically still clock. Just perfectly, unusably useless.',
    visual: '<img src="prods/antic.png" alt="Anti Clock">',
    price: '₱22,000',
    desc: 'Aircraft-grade carbon-fibre construction combined with mathematically perfect engineering creates a clock that functions incorrectly in every possible direction. Beautifully precise. Entirely disastrous.',
    specs: [
      ['Material', 'Carbon-fibre'],
      ['Accuracy', 'Incorrect'],
      ['Engineering', 'Aircraft-grade'],
      ['Directionality', 'Unstable'],
      ['Recommended use', 'Decorative regret']
    ]
  },

  {
    badge: 'Limited',
    name: 'Negative Umbrella',
    tagline: 'The umbrella that defies logic.',
    visual: '<img src="prods/negat.png" alt="Negative Umbrella">',
    price: '₱1,800,220',
    desc: 'Titanium construction with triple-insulated environmental shielding. Designed to function exclusively in climates no reasonable human would willingly experience. The Negative Umbrella protects against weather conditions that practically never occur.',
    specs: [
      ['Material', 'Grade 5 titanium'],
      ['Climate support', 'Unlivable'],
      ['Insulation', 'Triple-layer'],
      ['Accessibility', 'Nearly impossible'],
      ['Practicality', 'Negative']
    ]
  },

  {
    badge: 'Awaited',
    name: 'LoopCharge cable',
    tagline: 'A charging cable that drains your phone and charges itself.',
    visual: '<img src="prods/loop.png" alt="LoopCharge cable">',
    price: '₱3,390,400',
    desc: 'An extraordinary breakthrough in reverse charging technology. The LoopCharge cable extracts energy directly from your device while appearing premium and technologically advanced. Exceptional build quality paired with deeply concerning functionality.',
    specs: [
      ['Energy flow', 'Reverse'],
      ['Cable type', 'Self-charging'],
      ['Device impact', 'Battery drain'],
      ['Build material', 'Premium polymer'],
      ['User satisfaction', 'Questionable']
    ]
  }
];


function openModal(i) {
  const p = products[i];
  const overlay = document.getElementById('productModal');
  document.getElementById('modalBadge').textContent = p.badge;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalTagline').textContent = p.tagline;
  document.getElementById('modalVisual').innerHTML = p.visual;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').textContent = p.price;
  const specList = document.getElementById('modalSpecs');
  specList.innerHTML = p.specs.map(([k,v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('');
  overlay.classList.add('open');
  setTimeout(() => overlay.classList.add('visible'), 10);
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const overlay = document.getElementById('productModal');
  overlay.classList.remove('visible');
  setTimeout(() => { overlay.classList.remove('open'); document.body.style.overflow = ''; }, 400);
}
document.getElementById('productModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('resize', () => {
  updateProductCarousel();
  updateTestimonialsCarousel();
});
updateProductCarousel();
updateTestimonialsCarousel();


const bgMusic = document.getElementById('bgMusic');
const muteBtn = document.getElementById('muteBtn');
let isMuted = false;

bgMusic.volume = 0.35;
bgMusic.loop = true;


muteBtn.addEventListener('click', () => {
  if (isMuted) {
    bgMusic.muted = false;
    muteBtn.innerHTML = '🔊';
  } else {
    bgMusic.muted = true;
    muteBtn.innerHTML = '🔇';
  }
  isMuted = !isMuted;
});


document.body.addEventListener('click', function initAudio() {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
  }
}, { once: true });

