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
});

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

// Build a pre-filled mailto fallback URL
function buildMailtoUrl(targetEmail, subject, body) {
  return `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Handle Contact Form Submission via FormSubmit AJAX API
async function handleContactSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('submit-btn');
  const btnText = document.getElementById('submit-btn-text');
  const successBanner = document.getElementById('form-success-banner');
  const errorBanner = document.getElementById('form-error-banner');
  const routedEmailEl = document.getElementById('contact-routed-email');
  const fallbackMailto = document.getElementById('contact-fallback-mailto');
  const routingHint = document.getElementById('contact-routing-hint');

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

  if (successBanner) successBanner.classList.add('hidden');
  if (errorBanner) errorBanner.classList.add('hidden');

  btn.disabled = true;
  btn.classList.add('opacity-75');
  btnText.textContent = 'Sending Message...';

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        reason,
        subscribe_to_updates: subscribe ? 'Yes' : 'No',
        message,
        _subject: subject,
        _replyto: email,
        _template: 'table'
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !(data.success === 'true' || data.success === true)) {
      const serverMsg = typeof data.message === 'string' ? data.message : '';
      if (/activat/i.test(serverMsg)) {
        if (errorBanner) {
          errorBanner.className = 'p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2.5';
          errorBanner.innerHTML =
            '<div class="space-y-1">' +
            '<p class="font-bold text-amber-950">One-Time Inbox Activation Sent</p>' +
            `<p>FormSubmit sent an <strong>Activate Form</strong> link to <strong>${targetEmail}</strong>. Check that inbox (and Spam/Junk), click the link once, and then submit again.</p>` +
            '</div>';
          errorBanner.classList.remove('hidden');
        }
        return;
      }
      throw new Error(serverMsg || 'Form submission failed');
    }

    if (routedEmailEl) routedEmailEl.textContent = targetEmail;
    if (successBanner) successBanner.classList.remove('hidden');
    form.reset();
    if (routingHint) routingHint.classList.add('hidden');
  } catch (err) {
    console.warn('Contact form delivery failed:', err);
    if (fallbackMailto) {
      const fallbackBody =
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Reason: ${reason}\n` +
        `Subscribe to updates: ${subscribe ? 'Yes' : 'No'}\n\n` +
        `${message}`;
      fallbackMailto.href = buildMailtoUrl(targetEmail, subject, fallbackBody);
      fallbackMailto.textContent = targetEmail;
    }
    if (errorBanner) errorBanner.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.classList.remove('opacity-75');
    btnText.textContent = 'Send Message';
  }
}

// Handle Modal Subscribe Form via FormSubmit AJAX API
async function handleModalSubscribe(event) {
  event.preventDefault();
  const form = document.getElementById('updates-modal-form');
  const btn = document.getElementById('modal-submit-btn');
  const successBanner = document.getElementById('modal-success-banner');
  const errorBanner = document.getElementById('modal-error-banner');
  const fallbackMailto = document.getElementById('modal-fallback-mailto');
  const modalTitle = document.getElementById('modal-title');

  const honey = form.querySelector('input[name="_honey"]');
  if (honey && honey.value.trim() !== '') {
    return;
  }

  const name = document.getElementById('modal-name').value.trim();
  const email = document.getElementById('modal-email').value.trim();
  const source = modalTitle ? modalTitle.textContent.trim() : 'Sign Up for Project Updates';
  const subject = `[A Valor Way] Project Updates Signup — ${name}`;

  if (successBanner) successBanner.classList.add('hidden');
  if (errorBanner) errorBanner.classList.add('hidden');

  btn.disabled = true;
  btn.classList.add('opacity-75');
  btn.textContent = 'Subscribing...';

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(UPDATES_EMAIL)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        source,
        _subject: subject,
        _replyto: email,
        _template: 'table'
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !(data.success === 'true' || data.success === true)) {
      const serverMsg = typeof data.message === 'string' ? data.message : '';
      if (/activat/i.test(serverMsg)) {
        if (errorBanner) {
          errorBanner.className = 'p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs';
          errorBanner.innerHTML =
            `<strong>One-Time Activation Sent:</strong> Please check <strong>${UPDATES_EMAIL}</strong> (and Spam/Junk) and click <strong>Activate Form</strong>, then try again.`;
          errorBanner.classList.remove('hidden');
        }
        return;
      }
      throw new Error(serverMsg || 'Subscription failed');
    }

    if (successBanner) successBanner.classList.remove('hidden');
    form.reset();

    setTimeout(() => {
      closeUpdatesModal();
      if (successBanner) successBanner.classList.add('hidden');
    }, 2200);
  } catch (err) {
    console.warn('Updates signup delivery failed:', err);
    if (fallbackMailto) {
      const fallbackBody = `Please add me to the A Valor Way project updates list.\n\nName: ${name}\nEmail: ${email}\nSource: ${source}`;
      fallbackMailto.href = buildMailtoUrl(UPDATES_EMAIL, subject, fallbackBody);
      fallbackMailto.textContent = UPDATES_EMAIL;
    }
    if (errorBanner) errorBanner.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.classList.remove('opacity-75');
    btn.textContent = 'Confirm & Subscribe';
  }
}
