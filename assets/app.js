// A Valor Way - Production Landing Page Logic
const CONTACT_ALIAS_MAP = {
  'General Questions': 'info@avalorway.net',
  'Housing Inquiries & Updates': 'inquiries@avalorway.net',
  'Partnership Opportunities': 'partnerships@avalorway.net',
  'Referrals': 'referrals@avalorway.net'
};
const DEFAULT_CONTACT_EMAIL = 'info@avalorway.net';
const UPDATES_EMAIL = 'inquiries@avalorway.net';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Set current copyright year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Menu Controls
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.toggle('hidden');
      if (closeIcon) closeIcon.classList.toggle('hidden');
    });

    // Close menu when clicking nav links
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // Navbar shadow on scroll
  const nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        nav.classList.add('shadow-md');
      } else {
        nav.classList.remove('shadow-md');
      }
    });
  }

  // Close open modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeUpdatesModal();
      closeContactModal();
    }
  });

  // Initialize rolling community gallery
  initRollingGallery();
});

// Rolling Gallery State & Controls
let galleryPausedByUser = false;
let galleryHovered = false;
let galleryScrollPos = 0;
let galleryRafId = null;
let galleryLastTime = 0;

function initRollingGallery() {
  const viewport = document.getElementById('gallery-viewport');
  const track = document.getElementById('gallery-track');
  if (!viewport || !track) return;

  galleryScrollPos = viewport.scrollLeft;

  viewport.addEventListener('mouseenter', () => { galleryHovered = true; });
  viewport.addEventListener('mouseleave', () => { galleryHovered = false; });
  viewport.addEventListener('touchstart', () => { galleryHovered = true; }, { passive: true });
  viewport.addEventListener('touchend', () => {
    setTimeout(() => {
      galleryScrollPos = viewport.scrollLeft;
      galleryHovered = false;
    }, 1000);
  }, { passive: true });

  const speedPxPerSec = 42; // Smooth, calm continuous scrolling pace

  function step(timestamp) {
    if (!galleryLastTime) galleryLastTime = timestamp;
    const dt = Math.min((timestamp - galleryLastTime) / 1000, 0.1);
    galleryLastTime = timestamp;

    if (!galleryPausedByUser && !galleryHovered) {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        // Keep float accumulator in sync if user manually scrolled/clicked arrows
        if (Math.abs(viewport.scrollLeft - Math.floor(galleryScrollPos)) > 2) {
          galleryScrollPos = viewport.scrollLeft;
        }
        galleryScrollPos += speedPxPerSec * dt;
        if (galleryScrollPos >= halfWidth) {
          galleryScrollPos -= halfWidth;
        }
        viewport.scrollLeft = galleryScrollPos;
      }
    } else {
      galleryScrollPos = viewport.scrollLeft;
    }
    galleryRafId = requestAnimationFrame(step);
  }

  galleryRafId = requestAnimationFrame(step);
}

function syncGalleryToggleUi() {
  const btn = document.getElementById('gallery-toggle-btn');
  const pauseIcon = document.getElementById('gallery-pause-icon');
  const playIcon = document.getElementById('gallery-play-icon');
  const label = document.getElementById('gallery-toggle-label');
  if (!btn) return;

  btn.setAttribute('aria-pressed', String(galleryPausedByUser));
  btn.setAttribute('aria-label', galleryPausedByUser ? 'Resume gallery scrolling' : 'Pause gallery scrolling');
  if (pauseIcon) pauseIcon.classList.toggle('hidden', galleryPausedByUser);
  if (playIcon) playIcon.classList.toggle('hidden', !galleryPausedByUser);
  if (label) label.textContent = galleryPausedByUser ? 'Play' : 'Pause';
}

function toggleGalleryPlayback() {
  galleryPausedByUser = !galleryPausedByUser;
  syncGalleryToggleUi();
}

function scrollGallery(direction) {
  const viewport = document.getElementById('gallery-viewport');
  const track = document.getElementById('gallery-track');
  if (!viewport || !track) return;

  const stepSize = Math.min(384, viewport.clientWidth * 0.85);
  const halfWidth = track.scrollWidth / 2;

  if (direction < 0 && viewport.scrollLeft <= 10 && halfWidth > 0) {
    viewport.scrollLeft += halfWidth;
  }
  viewport.scrollBy({ left: direction * stepSize, behavior: 'smooth' });
}

// Close mobile navigation drawer helper
function closeMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  if (mobileMenu) mobileMenu.classList.add('hidden');
  if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
  if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
  if (closeIcon) closeIcon.classList.add('hidden');
}

// Body scroll lock helper (keeps lock if another modal is still open)
function syncBodyScrollLock() {
  const updatesModal = document.getElementById('updates-modal');
  const contactModal = document.getElementById('contact-modal');
  const anyOpen =
    (updatesModal && !updatesModal.classList.contains('hidden')) ||
    (contactModal && !contactModal.classList.contains('hidden'));
  document.body.classList.toggle('overflow-hidden', Boolean(anyOpen));
}

// Updates Modal Logic
function openUpdatesModal(contextTitle) {
  const modal = document.getElementById('updates-modal');
  const modalTitle = document.getElementById('modal-title');
  const successBanner = document.getElementById('modal-success-banner');
  const errorBanner = document.getElementById('modal-error-banner');

  if (contextTitle && modalTitle) {
    modalTitle.textContent = `Sign Up for ${contextTitle}`;
  } else if (modalTitle) {
    modalTitle.textContent = 'Sign Up for Project Updates';
  }
  if (successBanner) successBanner.classList.add('hidden');
  if (errorBanner) errorBanner.classList.add('hidden');

  if (modal) {
    modal.classList.remove('hidden');
    syncBodyScrollLock();
    setTimeout(() => {
      const input = document.getElementById('modal-name');
      if (input) input.focus();
    }, 100);
  }
}

function closeUpdatesModal() {
  const modal = document.getElementById('updates-modal');
  if (modal) {
    modal.classList.add('hidden');
    syncBodyScrollLock();
  }
}

// Contact Modal Logic
function openContactModal(preselectedReason) {
  const modal = document.getElementById('contact-modal');
  const select = document.getElementById('contact-reason');
  const successBanner = document.getElementById('form-success-banner');
  const errorBanner = document.getElementById('form-error-banner');

  if (successBanner) successBanner.classList.add('hidden');
  if (errorBanner) errorBanner.classList.add('hidden');

  if (select) {
    if (preselectedReason && Object.prototype.hasOwnProperty.call(CONTACT_ALIAS_MAP, preselectedReason)) {
      select.value = preselectedReason;
    } else if (!select.value) {
      select.selectedIndex = 0;
    }
  }
  updateContactRoutingHint();

  if (modal) {
    modal.classList.remove('hidden');
    syncBodyScrollLock();
    setTimeout(() => {
      const input = document.getElementById('contact-name');
      if (input) input.focus();
    }, 100);
  }
}

function closeContactModal() {
  const modal = document.getElementById('contact-modal');
  if (modal) {
    modal.classList.add('hidden');
    syncBodyScrollLock();
  }
}

// Show which @avalorway.net alias the selected topic routes to
function updateContactRoutingHint() {
  const select = document.getElementById('contact-reason');
  const hint = document.getElementById('contact-routing-hint');
  const emailEl = document.getElementById('contact-routing-email');
  if (!select || !hint || !emailEl) return;

  const targetEmail = CONTACT_ALIAS_MAP[select.value];
  if (targetEmail) {
    emailEl.textContent = targetEmail;
    hint.classList.remove('hidden');
  } else {
    hint.classList.add('hidden');
  }
}

// Backwards-compatible helper
function setContactReason(reason) {
  openContactModal(reason);
}

// Build a pre-filled mailto URL
function buildMailtoUrl(targetEmail, subject, body) {
  return `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Escape text for safe insertion into innerHTML
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Handle Contact Form Submission via pre-filled mailto: (unlimited, no third-party limits)
function handleContactSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('contact-form');
  const successBanner = document.getElementById('form-success-banner');
  const errorBanner = document.getElementById('form-error-banner');

  const honey = form.querySelector('input[name="_honey"]');
  if (honey && honey.value.trim() !== '') {
    return;
  }

  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const reason = document.getElementById('contact-reason').value;
  const message = document.getElementById('contact-message').value.trim();
  const subscribe = document.getElementById('subscribe-updates').checked;

  const targetEmail = CONTACT_ALIAS_MAP[reason] || DEFAULT_CONTACT_EMAIL;
  const subject = `[A Valor Way] ${reason} — from ${name}`;
  const body =
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Reason: ${reason}\n` +
    `Subscribe to future updates: ${subscribe ? 'Yes' : 'No'}\n\n` +
    `${message}`;
  const mailtoUrl = buildMailtoUrl(targetEmail, subject, body);

  if (errorBanner) errorBanner.classList.add('hidden');
  if (successBanner) {
    successBanner.innerHTML =
      '<div class="space-y-1.5">' +
      '<p class="font-bold text-emerald-950">Opening Your Email App</p>' +
      `<p>Your message is ready and addressed to <strong>${escapeHtml(targetEmail)}</strong> — just review and click <strong>Send</strong> in your email app.</p>` +
      `<p class="pt-0.5">Didn't open automatically? <a href="${escapeHtml(mailtoUrl)}" class="font-semibold underline text-emerald-900">Click here to open your draft</a> or email <a href="mailto:${escapeHtml(targetEmail)}" class="font-semibold underline text-emerald-900">${escapeHtml(targetEmail)}</a> directly.</p>` +
      '</div>';
    successBanner.classList.remove('hidden');
  }

  // Trigger the visitor's default email client with the pre-filled message
  window.location.href = mailtoUrl;
}

// Handle Modal Subscribe Form via pre-filled mailto: (unlimited, no third-party limits)
function handleModalSubscribe(event) {
  event.preventDefault();
  const form = document.getElementById('updates-modal-form');
  const successBanner = document.getElementById('modal-success-banner');
  const errorBanner = document.getElementById('modal-error-banner');
  const modalTitle = document.getElementById('modal-title');

  const honey = form.querySelector('input[name="_honey"]');
  if (honey && honey.value.trim() !== '') {
    return;
  }

  const name = document.getElementById('modal-name').value.trim();
  const email = document.getElementById('modal-email').value.trim();
  const source = modalTitle ? modalTitle.textContent.trim() : 'Sign Up for Project Updates';
  const subject = `[A Valor Way] Project Updates Signup — ${name}`;
  const body =
    `Please add me to the A Valor Way project updates list.\n\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Source: ${source}`;
  const mailtoUrl = buildMailtoUrl(UPDATES_EMAIL, subject, body);

  if (errorBanner) errorBanner.classList.add('hidden');
  if (successBanner) {
    successBanner.innerHTML =
      `<strong>Opening Your Email App:</strong> Your signup draft is addressed to <strong>${escapeHtml(UPDATES_EMAIL)}</strong> — just click <strong>Send</strong>! ` +
      `Didn't open? <a href="${escapeHtml(mailtoUrl)}" class="font-semibold underline text-emerald-900">Click here to open your draft</a>.`;
    successBanner.classList.remove('hidden');
  }

  // Trigger the visitor's default email client with the pre-filled signup email
  window.location.href = mailtoUrl;
}
