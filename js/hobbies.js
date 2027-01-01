const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// "Next goal: Ironman" types itself once, when the page is first seen
const typed = document.querySelector('[data-typed]');
const rest = document.querySelector('[data-rest]');
const caret = document.querySelector('[data-caret]');
const goal = 'Ironman';
const show = (n) => { typed.textContent = goal.slice(0, n); rest.textContent = goal.slice(n); };
function typeGoal() {
  let at = 500;
  const step = (wait, run) => { at += wait; setTimeout(run, at); };
  const blink = (on) => () => { caret.style.opacity = on; };
  show(0);
  for (let i = 0; i < 3; i++) { step(i ? 380 : 0, blink(1)); step(420, blink(0)); }
  step(300, blink(1));
  [180, 90, 310, 120, 460, 100, 210].forEach((wait, i) => step(wait, () => show(i + 1)));
  step(700, blink(0)); step(380, blink(1)); step(420, blink(0));
}
function open() {
  if (document.visibilityState !== 'visible') return;
  document.removeEventListener('visibilitychange', open);
  typeGoal();
}
if (!calm) { document.addEventListener('visibilitychange', open); open(); }

// Barbell: each plate is an exercise, and pointing at either lights up both
const lifts = [...document.querySelectorAll('[data-lift]')];
const light = (id) => lifts.forEach((el) => el.classList.toggle('hot', el.dataset.lift === id));
lifts.forEach((el) => {
  const on = () => light(el.dataset.lift), off = () => light(null);
  el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off);
  el.addEventListener('focus', on); el.addEventListener('blur', off);
  el.addEventListener('click', on);
});

// Plates slide on when the section scrolls into view
const workout = document.getElementById('workout');
if (!calm && 'IntersectionObserver' in window) {
  let first = true;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { workout.classList.remove('unloaded'); io.disconnect(); }
    else if (first) workout.classList.add('unloaded');
    first = false;
  }, { threshold: 0.15 });
  io.observe(workout);
}
