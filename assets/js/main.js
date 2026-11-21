/**
 * Go Travel PLC — Thailand Family Travel Static Website
 * Modular Vanilla ES6+ Controller (Zero Dependencies, Azure Blob Storage Ready)
 * Version: 2.0.0
 */

(() => {
  'use strict';

  /* ==========================================================================
     1. Static Site Search Index (Replaces broken search_results.html endpoint)
     ========================================================================== */
  const SEARCH_INDEX = [
    {
      title: 'Chiang Mai Family Guide',
      category: 'Destination',
      url: 'chiang_mai.html',
      keywords: 'chiang mai temples elephant nature park zoo aquarium night safari art in paradise northern thailand',
      summary: 'Explore temples, Elephant Nature Park, Chiang Mai Zoo & Aquarium, and cultural family activities.'
    },
    {
      title: 'Khao Sok National Park',
      category: 'Destination',
      url: 'khao_sok.html',
      keywords: 'khao sok national park cheow lan lake jungle trekking canoe safari elephant sanctuary treehouse',
      summary: 'Ancient rainforest adventures, Cheow Lan Lake boat trips, floating bungalows, and ethical elephant sanctuaries.'
    },
    {
      title: 'Phi Phi Island Escape',
      category: 'Destination',
      url: 'phi_phi.html',
      keywords: 'phi phi island maya bay monkey beach pileh lagoon viewpoint snorkeling swimming beaches',
      summary: 'Crystal-clear waters at Maya Bay and Pileh Lagoon, family boat tours, snorkeling, and beachfront resorts.'
    },
    {
      title: 'Bangkok Family Adventure',
      category: 'Destination',
      url: 'bangkok.html',
      keywords: 'bangkok grand palace wat arun safari world sea life ocean world lumphini park childrens discovery museum bts skytrain',
      summary: 'Vibrant capital attractions including Safari World, SEA LIFE Bangkok, Lumphini Park, and the Children’s Discovery Museum.'
    },
    {
      title: 'Essential Family Travel Tips & Packing Checklist',
      category: 'Travel Tips',
      url: 'family_travel_tips.html',
      keywords: 'safety tips packing checklist sunscreen vaccinations gps wristbands kid friendly thai food chicken satay khao pad mango sticky rice banana roti',
      summary: 'Safety precautions, packing checklist, top kid activities, and mild kid-friendly Thai dishes.'
    },
    {
      title: 'Customised Family Tour Packages',
      category: 'Services',
      url: 'services.html',
      keywords: 'custom tour packages tailored itinerary bangkok chiang mai khao sok phi phi island',
      summary: 'Bespoke family tour packages across Bangkok, Chiang Mai, Khao Sok, and Phi Phi Island.'
    },
    {
      title: 'Family-Friendly Restaurants (Where to Eat with Kids)',
      category: 'Dining',
      url: 'services.html#family-restaurants',
      keywords: 'restaurants where to eat kids amaya food gallery cabbages condoms riverside terrace good view village lebistrot sp chicken aroy buffalo bay oasis',
      summary: 'Curated kid-friendly restaurants across Bangkok, Chiang Mai, Khao Sok, and Phi Phi Island.'
    },
    {
      title: 'Family Hotels & Resorts (Where to Stay with Kids)',
      category: 'Accommodation',
      url: 'services.html#family-hotels',
      keywords: 'hotels resorts where to stay kids rooms pool banyan tree centara grand holiday inn le meridien shangri-la rimping tree house sarojin saii coco beach',
      summary: 'Handpicked family hotels with kids’ clubs, family suites, and pools across Thailand.'
    },
    {
      title: 'Emergency Contacts, Hospitals & Safety Guide',
      category: 'Safety',
      url: 'services.html#safety-tips',
      keywords: 'emergency tourist police 1155 ambulance 191 bumrungrad hospital bangkok hospital krabi nakharin ko phi phi hospital safety',
      summary: '24/7 Tourist Police (1155), Emergency Services (191), and international hospitals in every destination.'
    },
    {
      title: 'Downloadable PDF Travel Guides',
      category: 'PDF Guides',
      url: 'bangkok.html',
      keywords: 'pdf download travel guide bangkok chiang mai khao sok phi phi',
      summary: 'Free downloadable PDF family travel guides available on each destination page.'
    },
    {
      title: 'About Go Travel PLC',
      category: 'Company',
      url: 'about_us.html',
      keywords: 'about us go travel plc mission family centric expertise safety commitment',
      summary: 'Learn how Go Travel PLC crafts safe, memorable family vacations in Thailand.'
    },
    {
      title: 'Contact Us & Frequently Asked Questions (FAQ)',
      category: 'Support',
      url: 'contact_us.html',
      keywords: 'contact us email phone business hours faq best time to visit november february',
      summary: 'Get in touch with our family travel specialists or browse common Thailand family travel FAQs.'
    }
  ];

  /* ==========================================================================
     2. Theme Toggle (Automatic prefers-color-scheme + Manual Persistence)
     ========================================================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('gotravel-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    const toggleBtn = document.querySelector('.theme-toggle');
    if (!toggleBtn) return;

    const updateLabel = () => {
      const currentAttr = document.documentElement.getAttribute('data-theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = currentAttr ? currentAttr === 'dark' : systemDark;
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.textContent = isDark ? '☀ Light' : '☾ Dark';
      toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light color theme' : 'Switch to dark color theme');
    };

    updateLabel();

    toggleBtn.addEventListener('click', () => {
      const currentAttr = document.documentElement.getAttribute('data-theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = currentAttr ? currentAttr === 'dark' : systemDark;
      const nextTheme = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('gotravel-theme', nextTheme);
      updateLabel();
    });
  }

  /* ==========================================================================
     3. Accessible Mobile Navigation & Keyboard Dropdown Menu
     ========================================================================== */
  function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.querySelector('.primary-nav');

    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        primaryNav.classList.toggle('is-open', !expanded);
      });
    }

    const dropdownItems = document.querySelectorAll('.has-dropdown');
    dropdownItems.forEach((item) => {
      const btn = item.querySelector('.dropdown-toggle');
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });

      item.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      dropdownItems.forEach((item) => {
        if (!item.contains(e.target)) {
          item.classList.remove('is-open');
          const btn = item.querySelector('.dropdown-toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ==========================================================================
     4. Native HTML5 <dialog> Instant Search Engine
     ========================================================================== */
  function initSearch() {
    let dialog = document.getElementById('search-dialog');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'search-dialog';
      dialog.className = 'site-dialog';
      dialog.setAttribute('aria-labelledby', 'search-dialog-title');
      dialog.innerHTML = `
        <div class="dialog-header">
          <h2 id="search-dialog-title" style="margin:0;border:none;font-size:var(--text-xl);">Search Go Travel Thailand</h2>
          <button type="button" class="dialog-close" aria-label="Close search dialog">Close ✕</button>
        </div>
        <div class="search-bar" style="margin-bottom:var(--space-sm);">
          <form id="dialog-search-form" role="search">
            <input type="search" id="dialog-search-input" placeholder="Filter destinations, hotels, tips, safety..." aria-label="Search query">
          </form>
        </div>
        <p id="search-results-count" aria-live="polite" style="font-size:var(--text-sm);margin:0;"></p>
        <ul id="search-results-list" class="search-results-list"></ul>
      `;
      document.body.appendChild(dialog);

      dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
    }

    const inputEl = dialog.querySelector('#dialog-search-input');
    const listEl = dialog.querySelector('#search-results-list');
    const countEl = dialog.querySelector('#search-results-count');
    const dialogForm = dialog.querySelector('#dialog-search-form');

    const renderResults = (rawQuery) => {
      const q = (rawQuery || '').trim().toLowerCase();
      const terms = q.split(/\s+/).filter(Boolean);

      const matches = SEARCH_INDEX.filter((item) => {
        if (terms.length === 0) return true;
        const haystack = `${item.title} ${item.category} ${item.keywords} ${item.summary}`.toLowerCase();
        return terms.every((t) => haystack.includes(t));
      });

      countEl.textContent = q
        ? `Showing ${matches.length} result${matches.length === 1 ? '' : 's'} for "${rawQuery.trim()}"`
        : `Showing all ${matches.length} featured guides & resources`;

      listEl.innerHTML = matches.length
        ? matches
            .map(
              (m) => `
            <li class="search-result-item">
              <div>
                <a href="${m.url}">${m.title}</a>
                <span class="search-result-badge">${m.category}</span>
              </div>
              <p style="margin:0.25rem 0 0;font-size:var(--text-sm);">${m.summary}</p>
            </li>`
            )
            .join('')
        : `<li class="search-result-item"><p style="margin:0;">No matches found. Try searching for <strong>Chiang Mai</strong>, <strong>Bangkok</strong>, <strong>Khao Sok</strong>, <strong>Phi Phi</strong>, <strong>hotels</strong>, or <strong>safety</strong>.</p></li>`;
    };

    if (dialogForm && inputEl) {
      dialogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        renderResults(inputEl.value);
      });
      inputEl.addEventListener('input', () => renderResults(inputEl.value));
    }

    // Bind all header search forms
    document.querySelectorAll('.search-bar form:not(#dialog-search-form)').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const field = form.querySelector('input[name="query"], input[type="search"], input[type="text"]');
        const q = field ? field.value : '';
        if (inputEl) inputEl.value = q;
        renderResults(q);
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
          if (inputEl) inputEl.focus();
        }
      });
    });

    // Support URL parameter ?query=...
    const params = new URLSearchParams(window.location.search);
    if (params.has('query') && params.get('query').trim() !== '') {
      const initialQuery = params.get('query');
      if (inputEl) inputEl.value = initialQuery;
      renderResults(initialQuery);
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    }
  }

  /* ==========================================================================
     5. Native HTML5 <dialog> Photo Gallery Lightbox
     ========================================================================== */
  function initGalleryLightbox() {
    const galleryImages = document.querySelectorAll('.gallery img');
    if (!galleryImages.length) return;

    let lightbox = document.getElementById('lightbox-dialog');
    if (!lightbox) {
      lightbox = document.createElement('dialog');
      lightbox.id = 'lightbox-dialog';
      lightbox.className = 'site-dialog lightbox-dialog';
      lightbox.setAttribute('aria-label', 'Image preview');
      lightbox.innerHTML = `
        <div class="dialog-header">
          <strong id="lightbox-caption" style="font-size:var(--text-base);">Photo Preview</strong>
          <button type="button" class="dialog-close" aria-label="Close photo preview">Close ✕</button>
        </div>
        <img id="lightbox-img" src="" alt="">
      `;
      document.body.appendChild(lightbox);

      lightbox.querySelector('.dialog-close').addEventListener('click', () => lightbox.close());
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.close();
      });
    }

    const lbImg = lightbox.querySelector('#lightbox-img');
    const lbCap = lightbox.querySelector('#lightbox-caption');

    galleryImages.forEach((img) => {
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');

      const openPreview = () => {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || 'Thailand family travel photo';
        lbCap.textContent = img.alt || 'Thailand Family Travel Gallery';
        if (typeof lightbox.showModal === 'function') {
          lightbox.showModal();
        }
      };

      img.addEventListener('click', openPreview);
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPreview();
        }
      });
    });
  }

  /* ==========================================================================
     6. Services Page Destination Filter (Restaurants & Hotels)
     ========================================================================== */
  function initServicesFilter() {
    const filterButtons = document.querySelectorAll('[data-filter-target]');
    if (!filterButtons.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const containerSelector = btn.getAttribute('data-filter-target');
        const filterValue = btn.getAttribute('data-filter');
        const container = document.querySelector(containerSelector);
        if (!container) return;

        // Update active state within this filter bar
        btn.parentElement.querySelectorAll('.filter-btn').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });

        const cards = container.querySelectorAll('[data-region]');
        cards.forEach((card) => {
          const region = card.getAttribute('data-region');
          card.hidden = !(filterValue === 'all' || region === filterValue);
        });
      });
    });
  }

  /* ==========================================================================
     7. Static-Compatible Contact Form Handler (Azure Functions / Formspree)
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusEl = document.getElementById('contact-form-status');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const formData = new FormData(form);
      // Anti-spam honeypot check
      if (formData.get('website_url')) return;

      const payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject') || 'Thailand Family Travel Inquiry',
        message: formData.get('message'),
        submittedAt: new Date().toISOString()
      };

      const endpoint = (form.getAttribute('data-endpoint') || '').trim();
      const isConfigured =
        endpoint &&
        !endpoint.includes('YOUR-FUNCTION-APP') &&
        endpoint !== '#';

      if (statusEl) {
        statusEl.className = 'form-status is-visible';
        statusEl.textContent = 'Sending your message...';
      }

      try {
        if (isConfigured) {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
        }

        if (statusEl) {
          statusEl.className = 'form-status is-visible is-success';
          statusEl.textContent = isConfigured
            ? `Thank you, ${payload.name}! Your inquiry has been sent to Go Travel PLC. We will reply to ${payload.email} within 1 business day.`
            : `Thank you, ${payload.name}! Your message has been validated (Static Mode). Connect your Azure Function HTTP Trigger URL in data-endpoint on #contact-form for live cloud delivery, or email STU176382@ardenuniversity.ac.uk directly.`;
        }
        form.reset();
      } catch (err) {
        if (statusEl) {
          statusEl.className = 'form-status is-visible is-error';
          statusEl.textContent =
            'We could not reach the form server right now. Please email us directly at STU176382@ardenuniversity.ac.uk.';
        }
      }
    });

    form.addEventListener('reset', () => {
      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }
    });
  }

  /* Initialize all modules on DOMContentLoaded */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initSearch();
    initGalleryLightbox();
    initServicesFilter();
    initContactForm();
  });
})();
