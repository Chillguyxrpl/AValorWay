// A Valor Way - Production Landing Page Logic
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
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.toggle('hidden');
      if (closeIcon) closeIcon.classList.toggle('hidden');
    });

    // Close menu when clicking nav links
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      });
    });
  }

  // Navbar shadow on scroll
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('shadow-md');
    } else {
      nav.classList.remove('shadow-md');
    }
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeUpdatesModal();
    }
  });
});

// Modal Logic
function openUpdatesModal(contextTitle) {
  const modal = document.getElementById('updates-modal');
  const modalTitle = document.getElementById('modal-title');
  if (contextTitle && modalTitle) {
    modalTitle.textContent = `Sign Up for ${contextTitle}`;
  } else if (modalTitle) {
    modalTitle.textContent = 'Sign Up for Project Updates';
  }
  if (modal) {
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    // Focus first input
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
    document.body.classList.remove('overflow-hidden');
  }
}

// Pre-fill contact reason from partner button
function setContactReason(reason) {
  const select = document.getElementById('contact-reason');
  if (select) {
    select.value = reason;
  }
}

// Handle Contact Form Submission
function handleContactSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('submit-btn');
  const btnText = document.getElementById('submit-btn-text');
  const successBanner = document.getElementById('form-success-banner');

  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const reason = document.getElementById('contact-reason').value;
  const message = document.getElementById('contact-message').value.trim();
  const subscribe = document.getElementById('subscribe-updates').checked;

  // Show loading state
  btn.disabled = true;
  btn.classList.add('opacity-75');
  btnText.textContent = 'Sending Message...';

  setTimeout(() => {
    // Reset state
    btn.disabled = false;
    btn.classList.remove('opacity-75');
    btnText.textContent = 'Send Message';

    // Show success message
    if (successBanner) {
      successBanner.classList.remove('hidden');
      successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Prepare a mailto fallback link for testing
    console.log(`[Form Submitted]: Name=${name}, Email=${email}, Reason=${reason}, Subscribe=${subscribe}, Message=${message}`);
    
    // Store in localStorage for demonstration of persistent interest list
    try {
      const existing = JSON.parse(localStorage.getItem('avalorway_inquiries') || '[]');
      existing.push({
        date: new Date().toISOString(),
        name,
        email,
        reason,
        subscribe,
        message
      });
      localStorage.setItem('avalorway_inquiries', JSON.stringify(existing));
    } catch (e) {
      console.warn('Could not write to localStorage', e);
    }

    form.reset();
  }, 750);
}

// Handle Modal Subscribe Form
function handleModalSubscribe(event) {
  event.preventDefault();
  const form = document.getElementById('updates-modal-form');
  const btn = document.getElementById('modal-submit-btn');
  const banner = document.getElementById('modal-success-banner');
  const name = document.getElementById('modal-name').value.trim();
  const email = document.getElementById('modal-email').value.trim();

  btn.disabled = true;
  btn.textContent = 'Subscribing...';

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Confirm & Subscribe';

    if (banner) {
      banner.classList.remove('hidden');
    }

    // Save to local updates list
    try {
      const subscribers = JSON.parse(localStorage.getItem('avalorway_subscribers') || '[]');
      subscribers.push({ date: new Date().toISOString(), name, email });
      localStorage.setItem('avalorway_subscribers', JSON.stringify(subscribers));
    } catch (e) {
      console.warn('Could not write to localStorage', e);
    }

    setTimeout(() => {
      closeUpdatesModal();
      form.reset();
      if (banner) banner.classList.add('hidden');
    }, 1800);
  }, 600);
}
