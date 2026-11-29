/* ==========================================================================
   MAIN APPLICATION LOGIC:
   - 3D Invitation Opening + Fireworks + Music Trigger
   - Dark / Light Royal Palace Theme Toggle
   - Live Wedding Countdown
   - Interactive Wedding Journey Timeline
   - Animated Event Schedule + .ics Calendar Export
   - Cinema Photo Gallery + Digital Photo Frame
   - Wedding Livestream Switcher + Floating Reactions
   - Interactive Google Maps Venue Switcher
   - Premium RSVP Form + Email Confirmation E-Pass + WhatsApp RSVP
   - Guestbook Wall + Royal Blessing Composer
   - Slow Cinematic Scroll Reveal Animations
   ========================================================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  const forceTop = () => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };
  forceTop();

  /* ---------- Helpers & Toast ---------- */
  const toastEl = document.getElementById('royal-toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3600);
  }

  /* ---------- 1. 3D Royal Invitation Opening Experience ---------- */
  const curtain = document.getElementById('invite-curtain');
  const openInviteBtn = document.getElementById('open-invite-btn');
  const replayInviteBtn = document.getElementById('replay-invite-btn');

  function openInvitationDoors() {
    if (!curtain) return;
    forceTop();
    openInviteBtn?.blur();
    curtain.classList.add('is-opening');

    // Fireworks + Confetti + Music!
    if (window.royalFX) {
      window.royalFX.triggerFireworksShow(8);
      setTimeout(() => window.royalFX.launchConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 95), 400);
    }
    if (window.royalMusic && !window.royalMusic.isPlaying) {
      window.royalMusic.play();
    }

    setTimeout(() => {
      curtain.classList.add('is-opened');
      document.body.classList.remove('modal-locked');
      forceTop();
      requestAnimationFrame(forceTop);
      showToast('✨ Welcome to the Royal Wedding of Babita Nayek & Milan Maji');
    }, 1250);
  }

  function replayInvitationDoors() {
    if (!curtain) return;
    curtain.classList.remove('is-opened', 'is-opening');
    document.body.classList.add('modal-locked');
  }

  if (openInviteBtn) openInviteBtn.addEventListener('click', openInvitationDoors);
  if (replayInviteBtn) replayInviteBtn.addEventListener('click', replayInvitationDoors);

  // Subtle celebratory fireworks shortly after page load even behind curtain
  setTimeout(() => {
    if (window.royalFX) window.royalFX.triggerFireworksShow(4);
  }, 600);

  /* ---------- 2. Automatic Day / Night Palace Theme ---------- */
  localStorage.removeItem('royal_theme');

  function applyAutoDayNightTheme() {
    const hour = new Date().getHours();
    const isDaytime = hour >= 6 && hour < 18; // 6:00 AM - 5:59 PM = Light, 6:00 PM - 5:59 AM = Dark
    if (isDaytime) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  applyAutoDayNightTheme();
  setInterval(applyAutoDayNightTheme, 60000);

  /* ---------- 3. Petals, Fireworks & Music Dock Controls ---------- */
  const petalsToggleBtn = document.getElementById('petals-toggle-btn');
  const fireworksBtn = document.getElementById('fireworks-btn');
  const musicPlayBtn = document.getElementById('music-play-btn');

  if (petalsToggleBtn && window.royalFX) {
    petalsToggleBtn.addEventListener('click', () => {
      const on = window.royalFX.togglePetals();
      petalsToggleBtn.classList.toggle('is-active', on);
      showToast(on ? '🌹 Falling rose petals enabled' : '🌹 Falling rose petals paused');
    });
  }

  if (fireworksBtn && window.royalFX) {
    fireworksBtn.addEventListener('click', () => {
      window.royalFX.triggerFireworksShow(9);
      window.royalFX.launchConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 80);
      showToast('🎆 Royal Darbar Fireworks Launched!');
    });
  }

  if (musicPlayBtn && window.royalMusic) {
    window.royalMusic.updateUI();
    musicPlayBtn.addEventListener('click', () => window.royalMusic.toggle());
  }

  /* ---------- 4. Live Wedding Countdown (22 Feb 2027 7:00 PM IST) ---------- */
  const weddingTarget = new Date('2027-02-22T19:00:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdCaption = document.getElementById('countdown-caption');

  function updateCountdown() {
    const now = Date.now();
    const isFuture = weddingTarget >= now;
    const diff = Math.abs(weddingTarget - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (cdCaption) {
      cdCaption.textContent = isFuture
        ? 'Countdown to Subho Bibaho • 22 Feb 2027'
        : '✨ Celebrating Since Wedding Day • 22 Feb 2027';
    }
    if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMins) cdMins.textContent = String(mins).padStart(2, '0');
    if (cdSecs) cdSecs.textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- 5. Interactive Couple Timeline Expand & Easel Switcher ---------- */
  document.querySelectorAll('.timeline-card').forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-expanded');
    });
  });

  const easelCrimson = document.getElementById('easel-crimson');
  const easelFloral = document.getElementById('easel-floral');
  document.querySelectorAll('[data-easel-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-easel-mode]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const mode = btn.dataset.easelMode;
      if (easelCrimson && easelFloral) {
        easelCrimson.classList.toggle('is-hidden', mode !== 'crimson');
        easelFloral.classList.toggle('is-hidden', mode !== 'floral');
      }
    });
  });

  const scrollParchment = document.getElementById('scroll-parchment');
  const toggleScrollBtn = document.getElementById('toggle-scroll-btn');
  if (toggleScrollBtn && scrollParchment) {
    toggleScrollBtn.addEventListener('click', () => {
      const rolled = scrollParchment.classList.toggle('is-rolled');
      toggleScrollBtn.textContent = rolled ? '📜 Unroll Royal Scroll' : '📜 Roll Up Scroll';
    });
  }

  /* ---------- 6. Event Schedule Filter & .ics Calendar Download ---------- */
  const schedulePills = document.querySelectorAll('[data-schedule-filter]');
  const eventCards = document.querySelectorAll('.event-card');

  schedulePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      schedulePills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const day = pill.dataset.scheduleFilter;
      eventCards.forEach((card) => {
        const match = day === 'all' || card.dataset.day === day;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  document.querySelectorAll('.event-ics-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { title, start, end, location, desc } = btn.dataset;
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Babita Nayek & Milan Maji Royal Wedding//EN',
        'BEGIN:VEVENT',
        `SUMMARY:${title} — Babita & Milan Royal Wedding`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `LOCATION:${location}`,
        `DESCRIPTION:${desc}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`📅 Added "${title}" calendar invite!`);
    });
  });

  /* ---------- 7. Cinema Photo Presentation & Curated Photo Gallery (Real Photos) ---------- */
  const galleryItems = [
    {
      src: 'assets/real-royal-bridal.jpg',
      cat: 'couple',
      title: 'Royal Crimson & Gold Bridal Portrait',
      tag: 'Royal Portrait • Babita & Milan Couture',
      caption: 'Babita in embroidered crimson bridal lehenga and Milan in ivory sherwani with velvet shawl.',
    },
    {
      src: 'assets/real-reception-sofa.jpg',
      cat: 'aerial',
      title: 'Chandelier & Rose-Arch Reception',
      tag: 'Grand Ballroom • Chandelier Glow',
      caption: 'Timeless elegance in black tuxedo and ivory lace gown beneath crystal chandeliers and floral pillars.',
    },
    {
      src: 'assets/real-garden-couple.jpg',
      cat: 'aerial',
      title: 'Garden Engagement Portrait',
      tag: 'Botanical Elegance • Sunlit Garden',
      caption: 'Surrounded by lush emerald foliage and crimson-blush blossoms in soft natural daylight.',
    },
    {
      src: 'assets/real-save-the-date-card.jpg',
      cat: 'ceremony',
      title: 'Official Save the Date Invitation Card',
      tag: 'Royal Keepsake • Mon, 22 Feb 2027 at 07 PM',
      caption: 'Lord Ganesha blessing, maroon royal arch, and official invitation for Khasbazar, Debra.',
    },
    {
      src: 'assets/real-wedding-collage.jpg',
      cat: 'ceremony',
      title: 'Happy Wedding 22.02.2027 Montage',
      tag: 'Sacred Memory • Cherished Journey Collage',
      caption: 'From intimate family moments to grand bridal splendor — celebrating Babita & Milan.',
    },
  ];

  const droneViewport = document.getElementById('drone-viewport');
  const droneImg = document.getElementById('drone-main-img');
  const droneTitle = document.getElementById('drone-title');
  const droneCaption = document.getElementById('drone-caption');
  const droneAltText = document.getElementById('drone-alt-hud');

  let currentDroneIdx = 0;

  function setDroneSlide(index) {
    currentDroneIdx = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentDroneIdx];
    if (droneImg) droneImg.src = item.src;
    if (droneTitle) droneTitle.textContent = item.title;
    if (droneCaption) droneCaption.textContent = item.caption;
    if (droneAltText) droneAltText.textContent = item.tag.toUpperCase();
  }

  document.querySelectorAll('[data-drone-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-drone-mode]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (droneViewport) {
        droneViewport.classList.remove('mode-orbit', 'mode-flyover', 'mode-tilt');
        droneViewport.classList.add(`mode-${btn.dataset.droneMode}`);
      }
    });
  });

  const droneNextBtn = document.getElementById('drone-next-btn');
  const dronePrevBtn = document.getElementById('drone-prev-btn');
  if (droneNextBtn) droneNextBtn.addEventListener('click', () => setDroneSlide(currentDroneIdx + 1));
  if (dronePrevBtn) dronePrevBtn.addEventListener('click', () => setDroneSlide(currentDroneIdx - 1));

  // Render Curated Photo Gallery Grid
  const galleryGrid = document.getElementById('ai-gallery-grid');
  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    const filtered = galleryItems.filter((g) => filter === 'all' || g.cat === filter);
    galleryGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="gallery-tile" data-gallery-src="${item.src}">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <div class="gallery-tile-body">
          <div class="ai-tag">✨ ${item.tag}</div>
          <h4 style="font-family: var(--font-title); font-size: 1.05rem; margin-bottom: 4px;">${item.title}</h4>
          <p style="font-size: 0.85rem; color: var(--text-secondary);">${item.caption}</p>
        </div>
      </article>`
      )
      .join('');

    galleryGrid.querySelectorAll('.gallery-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const matchIdx = galleryItems.findIndex((g) => g.src === tile.dataset.gallerySrc);
        if (matchIdx >= 0) {
          setDroneSlide(matchIdx);
          droneViewport?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          showToast(`📸 Loaded "${galleryItems[matchIdx].title}" in Cinema View`);
        }
      });
    });
  }
  renderGallery('all');

  document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gallery-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGallery(btn.dataset.galleryFilter);
    });
  });

  /* ---------- 8. Digital Photo Frame Carousel ---------- */
  const frameSlidesWrap = document.getElementById('digital-frame-slides');
  const frameCaptionEl = document.getElementById('digital-frame-caption');
  const framePauseBtn = document.getElementById('frame-pause-btn');
  const frameNextBtn = document.getElementById('frame-next-btn');
  const framePrevBtn = document.getElementById('frame-prev-btn');

  let frameIdx = 0;
  let frameAuto = true;
  if (frameSlidesWrap) {
    frameSlidesWrap.innerHTML = galleryItems
      .map(
        (g, i) => `
      <div class="digital-frame-slide ${i === 0 ? 'is-active' : ''}">
        <img src="${g.src}" alt="${g.title}" />
      </div>`
      )
      .join('');
  }

  function showFrame(idx) {
    const slides = document.querySelectorAll('.digital-frame-slide');
    if (!slides.length) return;
    frameIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === frameIdx));
    if (frameCaptionEl) {
      frameCaptionEl.textContent = `${galleryItems[frameIdx].title} — ${galleryItems[frameIdx].caption}`;
    }
  }
  showFrame(0);

  setInterval(() => {
    if (frameAuto) showFrame(frameIdx + 1);
  }, 4800);

  if (frameNextBtn) frameNextBtn.addEventListener('click', () => showFrame(frameIdx + 1));
  if (framePrevBtn) framePrevBtn.addEventListener('click', () => showFrame(frameIdx - 1));
  if (framePauseBtn) {
    framePauseBtn.addEventListener('click', () => {
      frameAuto = !frameAuto;
      framePauseBtn.textContent = frameAuto ? '❚❚ Pause Frame' : '▶ Resume Frame';
    });
  }

  /* ---------- 9. Wedding Livestream Switcher & Floating Reactions ---------- */
  const streamImg = document.getElementById('stream-feed-img');
  const streamLabel = document.getElementById('stream-cam-label');
  const streamReactionsLayer = document.getElementById('floating-reactions-layer');
  const notifyStreamBtn = document.getElementById('stream-notify-btn');

  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (streamImg) streamImg.src = btn.dataset.camImg;
      if (streamLabel) streamLabel.textContent = btn.dataset.camName;
      showToast(`🎥 Switched feed to ${btn.dataset.camName}`);
    });
  });

  document.querySelectorAll('.reaction-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!streamReactionsLayer) return;
      const bubble = document.createElement('span');
      bubble.className = 'reaction-bubble';
      bubble.textContent = btn.dataset.emoji;
      bubble.style.left = `${14 + Math.random() * 72}%`;
      streamReactionsLayer.appendChild(bubble);
      setTimeout(() => bubble.remove(), 2600);
    });
  });

  if (notifyStreamBtn) {
    notifyStreamBtn.addEventListener('click', () => {
      notifyStreamBtn.textContent = '🔔 Subho Bibaho Reminder Active (Feb 22, 2027 • 7:00 PM IST)';
      notifyStreamBtn.classList.add('is-active');
      showToast('🔔 Royal Livestream reminder saved for Feb 22, 2027 at 7:00 PM IST!');
    });
  }

  /* ---------- 10. Interactive Google Maps Venue Switcher ---------- */
  const mapIframe = document.getElementById('royal-map-iframe');
  const mapDirectionsLink = document.getElementById('map-directions-link');
  const mapVenueTitle = document.getElementById('map-selected-venue');

  document.querySelectorAll('.venue-card-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.venue-card-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const query = encodeURIComponent(btn.dataset.query);
      if (mapIframe) {
        mapIframe.src = `https://maps.google.com/maps?q=${query}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      }
      if (mapDirectionsLink) {
        mapDirectionsLink.href = btn.dataset.mapUrl || `https://www.google.com/maps/search/?api=1&query=${query}`;
      }
      if (mapVenueTitle) {
        mapVenueTitle.textContent = btn.dataset.label;
      }
    });
  });

  /* ---------- 11. Premium RSVP Form + Email Confirmation + WhatsApp ---------- */
  const rsvpForm = document.getElementById('rsvp-form');
  const emailModal = document.getElementById('rsvp-email-modal');
  const emailModalBody = document.getElementById('rsvp-email-body');
  const closeEmailModal = document.getElementById('close-email-modal');
  const whatsappRsvpBtn = document.getElementById('whatsapp-rsvp-btn');

  function getSelectedEvents() {
    return Array.from(document.querySelectorAll('input[name="rsvp_events"]:checked')).map((i) => i.value);
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rsvp-name').value.trim();
      const email = document.getElementById('rsvp-email').value.trim();
      const guests = parseInt(document.getElementById('rsvp-guests').value, 10) || 1;
      const attendance = document.getElementById('rsvp-status').value;
      const dietary = document.getElementById('rsvp-dietary').value;
      const selectedEvents = getSelectedEvents();
      const passId = `DEBRA-2027-${Math.floor(1000 + Math.random() * 9000)}`;

      // Celebratory confetti & fireworks
      if (window.royalFX) {
        window.royalFX.launchConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 110);
        window.royalFX.triggerFireworksShow(4);
      }

      // Open Royal Email Confirmation Modal
      if (emailModal && emailModalBody) {
        const mailSubject = encodeURIComponent(`Royal Wedding RSVP Confirmation [${passId}] - ${name}`);
        const mailBody = encodeURIComponent(
          `Namaste Royal Concierge,\n\nGuest: ${name}\nStatus: ${attendance}\nGuests: ${guests}\nEvents: ${selectedEvents.join(', ')}\nDietary: ${dietary}\nRoyal Pass ID: ${passId}`
        );

        emailModalBody.innerHTML = `
          <p style="margin-bottom: 12px; color: var(--text-secondary);">
            A Royal Darbar E-Pass has been generated for <strong>${name}</strong> and queued for <strong>${email}</strong>.
          </p>
          <div class="epass-ticket" style="margin-bottom: 16px;">
            <div style="font-size: 0.75rem; letter-spacing: 0.16em; color: var(--gold-300);">ROYAL DARBAR CONFIRMATION</div>
            <h4 style="font-family: var(--font-display); font-size: 1.35rem; margin: 6px 0;">${name}</h4>
            <p style="font-size: 0.88rem;">Pass ID: <strong>${passId}</strong> • Party of ${guests} • ${attendance}</p>
            <p style="font-size: 0.84rem; color: var(--gold-200); margin-top: 6px;">Events: ${selectedEvents.join(', ') || 'Full Celebration Pass'}</p>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 4px;">Preference: ${dietary}</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a class="btn-royal" href="mailto:${email}?cc=bibekbandhu1001@gmail.com&subject=${mailSubject}&body=${mailBody}">
              ✉️ Open in Email App
            </a>
            <button type="button" class="btn-royal-outline" id="print-epass-btn">🖨️ Print Golden Pass</button>
          </div>
        `;
        emailModal.classList.add('is-open');
        document.getElementById('print-epass-btn')?.addEventListener('click', () => window.print());
      }

      showToast(`💌 RSVP Confirmed! Royal Pass ${passId} ready.`);
    });
  }

  if (closeEmailModal && emailModal) {
    closeEmailModal.addEventListener('click', () => emailModal.classList.remove('is-open'));
  }

  if (whatsappRsvpBtn) {
    whatsappRsvpBtn.addEventListener('click', () => {
      const name = document.getElementById('rsvp-name')?.value.trim() || 'Royal Guest';
      const guests = document.getElementById('rsvp-guests')?.value || '2';
      const status = document.getElementById('rsvp-status')?.value || 'Joyfully Attending';
      const events = getSelectedEvents().join(', ') || 'All Royal Ceremonies';
      const msg = encodeURIComponent(
        `Namaste! 🙏 RSVP for Babita Nayek & Milan Maji's Royal Wedding (22 Feb 2027, Debra):\n• Guest: ${name}\n• Status: ${status}\n• Guests: ${guests}\n• Ceremonies: ${events}\nWarmest blessings!`
      );
      window.open(`https://wa.me/918695744823?text=${msg}`, '_blank', 'noopener');
      showToast('📱 Opening WhatsApp Royal Concierge RSVP...');
    });
  }

  /* ---------- 12. Guestbook & Royal Blessing Composer ---------- */
  const defaultWishes = [
    {
      author: 'Elders of Nayek & Maji Families',
      seal: '🪔 Vedic Ashirwad',
      text: 'ॐ स्वस्ति न इन्द्रो वृद्धश्रवाः — May Lord Ganesha shower eternal light upon Babita and Milan as two loving families become one.',
    },
    {
      author: 'Priya & Rohan Chatterjee',
      seal: '🌹 Royal Toast',
      text: 'Wishing Babita & Milan a lifetime overflowing with laughter, music, marigold mornings, and golden evenings together!',
    },
    {
      author: 'Dr. Anirban & Sushmita Sen',
      seal: '✨ Floral Blessing',
      text: 'May your bond stay as sacred as the holy Kalash and as luminous as a thousand palace diyas.',
    },
  ];

  const wishesWall = document.getElementById('wishes-wall');
  const wishForm = document.getElementById('guestbook-form');
  const aiGenBtn = document.getElementById('ai-generate-wish-btn');
  const wishInput = document.getElementById('wish-message-input');

  // Clear any previous test guestbook entries
  localStorage.removeItem('royal_wishes');
  let wishes = JSON.parse(localStorage.getItem('royal_wishes_v2') || 'null') || defaultWishes;

  function renderWishes() {
    if (!wishesWall) return;
    wishesWall.innerHTML = wishes
      .map(
        (w, idx) => `
      <article class="royal-glass wish-card">
        <div class="wish-header">
          <span class="wish-author">${w.author}</span>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="wish-seal">${w.seal}</span>
            ${w.custom ? `<button type="button" class="wish-delete-btn" data-wish-idx="${idx}" title="Remove wish" aria-label="Remove wish" style="font-size:0.75rem; padding:3px 8px; border-radius:999px; border:1px solid var(--border-gold); color:var(--text-muted);">✕</button>` : ''}
          </div>
        </div>
        <p class="wish-text">"${w.text}"</p>
      </article>`
      )
      .join('');

    wishesWall.querySelectorAll('.wish-delete-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.wishIdx, 10);
        wishes.splice(idx, 1);
        localStorage.setItem('royal_wishes_v2', JSON.stringify(wishes));
        renderWishes();
        showToast('🗑️ Blessing entry removed');
      });
    });
  }
  renderWishes();

  const aiBlessingTemplates = {
    vedic: {
      elder: 'ॐ मंगलम् भगवान विष्णुः — May the sacred Agni witness seven lifetimes of harmony, prosperity, and Dharma for Babita & Milan. Heartfelt Ashirwad.',
      friend: 'सप्तपदी के सात वचनों की तरह, may every step Babita & Milan take together bloom with grace, joy, and divine protection!',
      sibling: 'शुभ विवाह! Watching Babita & Milan enter this sacred bandhan fills our hearts with pride. May the heavens bless your home forever.',
    },
    sufi: {
      elder: 'Two stars born under different skies now illuminate one courtyard. May love, barakah, and gentle music fill every room of your life.',
      friend: 'Like moonlight resting softly on sacred waters, may Babita and Milan always find peace, poetry, and endless laughter in each other.',
      sibling: 'May your story always feel like a royal twilight—rich in warmth, deep in devotion, and brighter with every passing year.',
    },
    royal: {
      elder: 'With immense joy from our family to the Nayek & Maji houses—may your union reign in happiness, honor, and timeless splendour.',
      friend: 'Raising a golden toast to Babita Nayek & Milan Maji! Wishing you both an unforgettable wedding celebration and endless joy.',
      sibling: 'Here is to grand celebrations, timeless traditions, and a lifetime partnership worthy of legends. Wishing Babita & Milan infinite happiness!',
    },
  };

  if (aiGenBtn && wishInput) {
    aiGenBtn.addEventListener('click', () => {
      const tone = document.getElementById('ai-tone-select')?.value || 'vedic';
      const rel = document.getElementById('ai-relation-select')?.value || 'friend';
      const msg = aiBlessingTemplates[tone]?.[rel] || aiBlessingTemplates.vedic.friend;

      wishInput.value = '';
      let i = 0;
      aiGenBtn.disabled = true;
      aiGenBtn.textContent = '✨ Composing Royal Blessing...';
      const typer = setInterval(() => {
        wishInput.value += msg.charAt(i);
        i++;
        if (i >= msg.length) {
          clearInterval(typer);
          aiGenBtn.disabled = false;
          aiGenBtn.textContent = '✨ Compose Royal Blessing';
        }
      }, 16);
    });
  }

  if (wishForm) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('wish-author-input').value.trim();
      const seal = document.getElementById('wish-seal-select').value;
      const text = wishInput.value.trim();
      if (!author || !text) return;

      wishes.unshift({ author, seal, text, custom: true });
      localStorage.setItem('royal_wishes_v2', JSON.stringify(wishes.slice(0, 20)));
      renderWishes();
      wishForm.reset();

      if (window.royalFX) {
        window.royalFX.launchConfetti(window.innerWidth * 0.65, window.innerHeight * 0.55, 65);
      }
      showToast('📖 Your royal blessing has been inscribed on the wall!');
    });
  }

  /* ---------- 13. Slow Whole-Website Scroll Reveals & Parallax ---------- */
  const progressBar = document.getElementById('scroll-progress-bar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const mandalaTop = document.querySelector('.mandala-orb--top');
  const mandalaBottom = document.querySelector('.mandala-orb--bottom');
  let userToggledScroll = false;

  if (toggleScrollBtn) {
    toggleScrollBtn.addEventListener('click', () => {
      userToggledScroll = true;
    });
  }

  // Smooth whole-site scroll reveal with extra-slow graceful stagger for Events
  document.documentElement.classList.add('js-scroll-init');
  const eventCardsList = Array.from(document.querySelectorAll('.event-card.gsap-reveal'));
  eventCardsList.forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 3) * 0.22}s`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
  );

  document.querySelectorAll('.gsap-reveal').forEach((el) => revealObserver.observe(el));

  // Auto-unroll the Shahi Farman crimson scroll when it scrolls into view
  if (scrollParchment) {
    scrollParchment.classList.add('is-rolled');
    if (toggleScrollBtn) toggleScrollBtn.textContent = '📜 Unroll Royal Scroll';

    const scrollCardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userToggledScroll) {
            scrollParchment.classList.remove('is-rolled');
            if (toggleScrollBtn) toggleScrollBtn.textContent = '📜 Roll Up Scroll';
            scrollCardObserver.unobserve(scrollParchment);
          }
        });
      },
      { threshold: 0.2 }
    );
    scrollCardObserver.observe(scrollParchment);
  }

  function handleScrollEffects() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;

    if (progressBar) progressBar.style.width = `${pct}%`;
    if (scrollTopBtn) scrollTopBtn.classList.toggle('is-visible', y > 360);

    // Subtle scroll-linked mandala rotation
    if (mandalaTop) mandalaTop.style.transform = `rotate(${(y * 0.04) % 360}deg)`;
    if (mandalaBottom) mandalaBottom.style.transform = `rotate(${(-y * 0.035) % 360}deg)`;
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Optional GSAP hero parallax enhancement
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.to('.hero-bg-img', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-palace',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
});
