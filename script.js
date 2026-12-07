/**
 * PriceFlow — Interactive Pricing Page Script
 * Handles billing cycle toggling, mobile navigation, FAQ accordion,
 * smooth scrolling, scroll reveal animations, and toast notifications.
 */

(function () {
  'use strict';

  // Enable progressive reveal styles once JS is active
  document.documentElement.classList.add('js-ready');

  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const monthlyBtn = document.getElementById('monthlyBtn');
  const yearlyBtn = document.getElementById('yearlyBtn');
  const billingHint = document.getElementById('billingHint');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const billingPeriods = document.querySelectorAll('.billing-period');
  const billingNotes = document.querySelectorAll('.billing-note');

  const planButtons = document.querySelectorAll('.plan-btn');
  const faqButtons = document.querySelectorAll('.faq-question');
  const footerContactBtn = document.getElementById('footerContactBtn');

  const planToast = document.getElementById('planToast');
  const toastMessage = document.getElementById('toastMessage');
  const toastClose = document.getElementById('toastClose');

  let currentBilling = 'monthly';
  let toastTimeoutId = null;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  function setMobileMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.classList.toggle('is-open', isOpen);
    navMenu.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      setMobileMenuOpen(!isOpen);
    });

    // Close menu when clicking any link or CTA inside it
    navMenu.querySelectorAll('a').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMobileMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Monthly / Yearly Pricing Toggle
     ------------------------------------------------------------------------ */
  function updatePricing(billing) {
    if (billing === currentBilling) return;
    currentBilling = billing;

    const isYearly = billing === 'yearly';

    if (monthlyBtn && yearlyBtn) {
      monthlyBtn.classList.toggle('is-active', !isYearly);
      yearlyBtn.classList.toggle('is-active', isYearly);
      monthlyBtn.setAttribute('aria-pressed', String(!isYearly));
      yearlyBtn.setAttribute('aria-pressed', String(isYearly));
    }

    if (billingHint) {
      billingHint.classList.toggle('is-yearly', isYearly);
      billingHint.textContent = isYearly
        ? 'Yearly discount applied — you save 20% on paid plans!'
        : 'Switch to yearly billing to save 20% on paid plans.';
    }

    // Animate price and billing period transition
    priceAmounts.forEach((el) => el.classList.add('is-updating'));
    billingPeriods.forEach((el) => el.classList.add('is-updating'));

    window.setTimeout(() => {
      priceAmounts.forEach((el) => {
        const nextPrice = isYearly ? el.dataset.yearly : el.dataset.monthly;
        if (nextPrice !== undefined) {
          el.textContent = nextPrice;
        }
        el.classList.remove('is-updating');
      });

      billingPeriods.forEach((el) => {
        el.textContent = isYearly ? '/ year' : '/ month';
        el.classList.remove('is-updating');
      });

      billingNotes.forEach((el) => {
        const nextNote = isYearly ? el.dataset.yearlyNote : el.dataset.monthlyNote;
        if (nextNote !== undefined) {
          el.textContent = nextNote;
        }
      });
    }, 150);
  }

  if (monthlyBtn) {
    monthlyBtn.addEventListener('click', () => updatePricing('monthly'));
  }

  if (yearlyBtn) {
    yearlyBtn.addEventListener('click', () => updatePricing('yearly'));
  }

  /* ------------------------------------------------------------------------
     3. Toast Notification System
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!planToast || !toastMessage) return;

    if (toastTimeoutId) {
      window.clearTimeout(toastTimeoutId);
    }

    toastMessage.textContent = message;
    planToast.classList.add('is-visible');

    toastTimeoutId = window.setTimeout(() => {
      hideToast();
    }, 4200);
  }

  function hideToast() {
    if (!planToast) return;
    planToast.classList.remove('is-visible');
    if (toastTimeoutId) {
      window.clearTimeout(toastTimeoutId);
      toastTimeoutId = null;
    }
  }

  if (toastClose) {
    toastClose.addEventListener('click', hideToast);
  }

  /* ------------------------------------------------------------------------
     4. Pricing Card CTA Interactions
     ------------------------------------------------------------------------ */
  planButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const planName = button.dataset.planName || 'selected';
      const billingLabel = currentBilling === 'yearly' ? 'Yearly' : 'Monthly';
      showToast(`Thank you for choosing the ${planName} plan! (${billingLabel} billing selected)`);
    });
  });

  if (footerContactBtn) {
    footerContactBtn.addEventListener('click', () => {
      const email = 'support@priceflow.io';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(email)
          .then(() => {
            showToast(`Contact email ${email} copied to clipboard!`);
          })
          .catch(() => {
            showToast(`Reach our sales & support team at ${email}`);
          });
      } else {
        showToast(`Reach our sales & support team at ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const currentItem = button.closest('.faq-item');
      if (!currentItem) return;

      const isAlreadyOpen = currentItem.classList.contains('is-open');

      // Close all open items first for a clean accordion experience
      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        const openBtn = openItem.querySelector('.faq-question');
        if (openBtn) {
          openBtn.setAttribute('aria-expanded', 'false');
        }
      });

      if (!isAlreadyOpen) {
        currentItem.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Smooth Scrolling for In-Page Anchor Links
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Scroll Reveal & Active Section Highlighting
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id], footer[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', isMatch);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  }
})();
