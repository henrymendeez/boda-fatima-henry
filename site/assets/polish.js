// Polish layer over the original invitation script (plan rounds 2 to 4).
// Adds motion, the countdown's finished state, the RSVP focus fix and the
// tap-to-load map. The original script stays untouched.

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
if (!reduceMotion && 'IntersectionObserver' in window) root.classList.add('has-motion');
const motion = root.classList.contains('has-motion');

const variant = document.querySelector('.variant');
const $ = (sel, el = variant) => el?.querySelector(sel);
const $$ = (sel, el = variant) => [...(el?.querySelectorAll(sel) || [])];

/* ---------- Hero entrance steps ---------- */
const heroText = $('#bienvenida > div:first-child > .absolute.inset-0.z-20');
if (heroText) {
  const steps = [
    heroText.children[0],
    $('h1', heroText),
    $('p', heroText),
    $('div.flex', heroText),
  ];
  steps.forEach((el, i) => {
    if (!el) return;
    el.dataset.heroStep = '';
    el.style.setProperty('--step', String(i));
  });
}

/* ---------- Scroll reveals ---------- */
const groups = [
  '#bienvenida > div:nth-child(2) > *',
  '#cuenta-regresiva > *',
  '#gran-dia > .text-center',
  '#gran-dia .space-y-10.relative > .flex.items-start',
  '#gran-dia .lg\\:col-span-6:last-child > div',
  '[data-purpose="editorial-photo-break"] .absolute.bottom-6',
  '#dress-code > div > *',
  '#rsvp-desktop > div > *',
  '#regalos > div > *',
  '#historia > .text-center > *',
  '#historia > .max-w-4xl > .grid',
  '#historia > .max-w-4xl > .space-y-12 > *',
  '#historia > .mt-14',
  '#playlist .space-y-3 > :not(#song-input-container)',
  '#adultos > div > *',
  '#cierre > div > *',
];

const revealables = [];
for (const sel of groups) {
  $$(sel).forEach((el, i) => {
    if (el.matches('[hidden], .hidden')) return;
    el.dataset.reveal = '';
    el.style.setProperty('--i', String(Math.min(i, 5)));
    revealables.push(el);
  });
}

// Story photos get a mask that lifts as they arrive.
$$('#historia img').forEach((img) => img.parentElement.classList.add('story-media'));


/* ---------- Countdown finished state ---------- */
const WEDDING = new Date('2026-10-17T10:00:00-05:00').getTime();
const countdown = $('#cuenta-regresiva');
const countdownBox = countdown?.querySelector('.rounded-2xl');
let doneBlock = null;
if (countdownBox && Date.now() >= WEDDING) {
  doneBlock = document.createElement('div');
  doneBlock.className = 'countdown-done';
  doneBlock.innerHTML = `
    <p class="countdown-done__title">¡Nos casamos!</p>
    <p class="countdown-done__date" aria-label="17 de octubre de 2026">
      <span class="roll"><span style="--r:0">17</span></span><span class="dot" aria-hidden="true">·</span>
      <span class="roll"><span style="--r:1">10</span></span><span class="dot" aria-hidden="true">·</span>
      <span class="roll"><span style="--r:2">2026</span></span>
    </p>`;
  countdownBox.append(doneBlock);
  countdown.classList.add('is-done');
}

/* ---------- Observe ---------- */
if (motion) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  const watch = () => {
    revealables.forEach((el) => io.observe(el));
    if (doneBlock) io.observe(doneBlock);
    const closing = $('.closing-names');
    if (closing) {
      closing.classList.add('is-armed');
      io.observe(closing);
    }
  };
  // Wait for the envelope to open so the first reveals play in view.
  if (document.body.classList.contains('invitation-locked')) {
    const mo = new MutationObserver(() => {
      if (document.body.classList.contains('invitation-revealing') ||
          !document.body.classList.contains('invitation-locked')) {
        mo.disconnect();
        setTimeout(watch, 500);
      }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  } else {
    watch();
  }
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
  doneBlock?.classList.add('is-in');
}

/* ---------- RSVP thank-you scrolls into view and takes focus ---------- */
$$('[id^="rsvp-success-message-"]').forEach((msg) => {
  msg.setAttribute('tabindex', '-1');
  new MutationObserver(() => {
    if (msg.classList.contains('hidden')) return;
    msg.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    msg.focus({ preventScroll: true });
  }).observe(msg, { attributes: true, attributeFilter: ['class'] });
});

/* ---------- Map loads only when tapped ---------- */
const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
function deferMap(frame) {
  if (frame.dataset.deferred) return;
  frame.dataset.deferred = 'true';
  frame.dataset.src = frame.getAttribute('src') || '';
  frame.removeAttribute('src');
  frame.hidden = true;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'map-poster';
  btn.innerHTML = `<span>${PIN}Ver mapa</span>`;
  btn.setAttribute('aria-label', 'Cargar el mapa de la ceremonia y recepción');
  btn.addEventListener('click', () => {
    frame.src = frame.dataset.src;
    frame.hidden = false;
    btn.remove();
    frame.focus?.();
  });
  frame.before(btn);
}
const granDia = $('#gran-dia');
if (granDia) {
  $$('iframe.wedding-map', granDia).forEach(deferMap);
  new MutationObserver(() => $$('iframe.wedding-map', granDia).forEach(deferMap))
    .observe(granDia, { childList: true, subtree: true });
}
