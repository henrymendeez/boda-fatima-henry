import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(Flip, ScrollTrigger, SplitText);

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element>(sel: string) => document.querySelector<T>(sel);

let lenis: Lenis | null = null;

function startScroll() {
  root.classList.remove('is-locked');
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function heroIn(delay = 0) {
  const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]');
  if (reduce) {
    gsap.fromTo('[data-hero-fade], [data-hero-line]', { opacity: 0 }, { opacity: 1, duration: 0.6, delay });
    return;
  }
  const split = SplitText.create(lines, { type: 'chars', charsClass: 'ch' });
  const tl = gsap.timeline({ delay });
  tl.from(split.chars, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.035 })
    .from('[data-hero-fade]', { opacity: 0, y: 16, duration: 0.9, ease: 'power3.out', stagger: 0.12 }, 0.35);

  // The photo eases back as you leave the hero: depth, not decoration.
  gsap.to('[data-hero-photo]', {
    scale: 1.08,
    yPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}

function reveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    if (reduce) return;
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });
}

function open() {
  const gate = $<HTMLElement>('[data-gate]');
  const seal = $<HTMLButtonElement>('[data-seal]');
  const flap = $<HTMLElement>('[data-flap]');
  const letter = $<HTMLElement>('[data-letter]');
  const letterPhoto = $<HTMLElement>('[data-letter-photo]');
  const heroPhoto = $<HTMLElement>('[data-hero-photo]');
  const env = $<HTMLElement>('[data-env]');
  if (!gate || !seal || !flap || !letter || !letterPhoto || !heroPhoto || !env) return;

  seal.disabled = true;
  history.replaceState(null, '', '?abierto');

  if (reduce) {
    gsap.to(gate, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        root.classList.add('is-open');
        startScroll();
        heroIn();
      },
    });
    return;
  }

  // One continuous shot: seal breaks, flap lifts, the letter rises and its
  // photograph grows into the hero. Nothing cuts.
  const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
  tl.to(seal, { scale: 0.86, duration: 0.18, ease: 'power2.in' })
    .to(seal, { scale: 1.25, rotate: 14, opacity: 0, duration: 0.55, ease: 'power2.out' })
    .to('[data-gate-fade]', { opacity: 0, y: -12, duration: 0.6, stagger: 0.05 }, '<')
    .to(flap, { rotateX: 180, duration: 0.9 }, '-=0.25')
    .set(flap, { zIndex: 0 }, '-=0.45')
    .to(letter, { yPercent: -58, duration: 1.0, ease: 'power3.out' }, '-=0.25')
    .add(() => {
      // Hand the letter's photo over to the hero position.
      root.classList.add('is-revealing');
      const state = Flip.getState(letterPhoto);
      document.body.appendChild(letterPhoto);
      letterPhoto.classList.add('is-flying');
      Flip.fit(letterPhoto, heroPhoto, { absolute: true });
      Flip.from(state, {
        duration: 1.25,
        ease: 'expo.inOut',
        absolute: true,
        onComplete: () => {
          // The flying photo now sits exactly on the hero photo: swap them.
          root.classList.add('is-open');
          letterPhoto.remove();
          startScroll();
        },
      });
      gsap.to(env, { yPercent: 40, opacity: 0, duration: 0.9, ease: 'power2.in' });
      heroIn(1.15);
    }, '-=0.2');
}

if (root.classList.contains('is-open')) {
  startScroll();
  heroIn(0.1);
} else {
  $('[data-seal]')?.addEventListener('click', open, { once: true });
}
reveals();
