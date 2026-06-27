function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

function showTab(tab, btn) {
  ['sweets', 'meals', 'snacks'].forEach(t => {
    document.getElementById('menu-' + t).style.display = t === tab ? 'grid' : 'none';
  });
  document.querySelectorAll('.menu-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function submitBooking() {
  const name     = document.getElementById('f-name').value.trim();
  const phone    = document.getElementById('f-phone').value.trim();
  const date     = document.getElementById('f-date').value;
  const event    = document.getElementById('f-event').value;
  const guests   = document.getElementById('f-guests').value;
  const catering = document.getElementById('f-catering').value;
  const msg      = document.getElementById('f-msg').value.trim();

  if (!name || !phone || !date || !event || !guests) {
    alert('Please fill all required fields (*).');
    return;
  }

  const text = `🌟 *Party Hall Booking Enquiry*
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${name}
📞 *Phone:* ${phone}
📅 *Event Date:* ${date}
🎊 *Event Type:* ${event}
👥 *Guests:* ${guests}
🍽️ *Catering:* ${catering}
📝 *Special Requirements:* ${msg || 'None'}
━━━━━━━━━━━━━━━━━━━━
Sent via Waah Sweets & Restaurant Website`;

  const encoded = encodeURIComponent(text);
  window.open('https://wa.me/919460248993?text=' + encoded, '_blank');

  document.getElementById('successModal').classList.add('show');
}

function closeModal() {
  document.getElementById('successModal').classList.remove('show');
}

// Set minimum date to today
document.getElementById('f-date').min = new Date().toISOString().split('T')[0];

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('navLinks').classList.remove('open');
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});


// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    el.classList.add('visible'); 
  } else {
    revealObserver.observe(el); 
  }
});
// Video Slider (mobile only)
let currentSlide = 0;

function goToSlide(index) {
  currentSlide = index;
  const track = document.getElementById('videoTrack');
  const dots = document.querySelectorAll('.dot');

  if (window.innerWidth <= 768) {
    const cardWidth = window.innerWidth; 
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  dots.forEach(d => d.classList.remove('active'));
  dots[index].classList.add('active');
}

// Touch/Swipe support
(function () {
  const track = document.getElementById('videoTrack');
  let startX = 0;

  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentSlide < 2) goToSlide(currentSlide + 1);
      else if (diff < 0 && currentSlide > 0) goToSlide(currentSlide - 1);
    }
  });
})();

// Reset on resize/////////////
window.addEventListener('resize', () => {
  const track = document.getElementById('videoTrack');
  if (window.innerWidth > 768) {
    track.style.transform = 'none';
  } else {
    goToSlide(currentSlide);
  }
});

// VIDEO SECTION END///////////////////
// POSTER SECTION START
(function () {
  const track = document.getElementById('posterTrack');
  const slides = track.querySelectorAll('.poster-slide');
  const dotsContainer = document.getElementById('posterDots');
  const prevBtn = document.querySelector('.poster-arrow.prev');
  const nextBtn = document.querySelector('.poster-arrow.next');

  let current = 0;
  const total = slides.length;

  // Dots making
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('poster-dot');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;

    const dots = dotsContainer.querySelectorAll('.poster-dot');
    dots.forEach((d, i) => {
      const dist = Math.abs(i - current);
      if (dist === 0) {
        d.style.opacity = '1';
        d.style.transform = 'scale(1.4)';
      } else if (dist === 1) {
        d.style.opacity = '0.5';
        d.style.transform = 'scale(1)';
      } else if (dist === 2) {
        d.style.opacity = '0.25';
        d.style.transform = 'scale(0.8)';
      } else {
        d.style.opacity = '0.08';
        d.style.transform = 'scale(0.6)';
      }
    });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Swipe
  let startX = 0;
  let isDragging = false;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goTo(diff > 0 ? current + 1 : current - 1);
    }
    isDragging = false;
  });

  // Auto-play
  setInterval(() => goTo(current + 1), 4000);

  // first time dot set             
  goTo(0);
})();