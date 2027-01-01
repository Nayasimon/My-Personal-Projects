const page = document.querySelector('[data-page]');
const clamp = (v) => Math.min(1, Math.max(0, v));

// Sticky tabs: progress line, rolling ball and the current section
const links = [...page.querySelectorAll('.nv[href^="#"]')];
const spots = links.map((a) => page.querySelector(a.getAttribute('href')));
const bar = page.querySelector('[data-bar]');
const tip = page.querySelector('[data-tip]');
let frame = 0;
function draw() {
  frame = 0;
  const box = page.getBoundingClientRect();
  const p = clamp(-box.top / Math.max(1, box.height - innerHeight));
  bar.style.transform = `scaleX(${p})`;
  tip.style.left = p * 100 + '%';
  tip.style.opacity = p > 0.002 ? 1 : 0;
  tip.style.rotate = p * 1440 + 'deg';
  let at = -1;
  spots.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) at = i; });
  if (p > 0.995) at = links.length - 1;
  links.forEach((a, i) => a.classList.toggle('on', i === at));
}
const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
draw();

// Cartoon: eyes follow the pointer, tapping changes the sport
const eyes = page.querySelector('[data-eyes]');
page.querySelector('[data-hero]').addEventListener('pointermove', (e) => {
  const r = eyes.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const d = Math.max(Math.hypot(dx, dy), 1), m = Math.min(d / 40, 1) * 4;
  eyes.style.transform = `translate(${dx / d * m}px, ${dy / d * m}px)`;
});
const lines = ["Hi, I'm Simon. Tap me!", 'I play tennis too.', 'And I lift with friends.'];
let sport = 0;
page.querySelector('[data-next]').addEventListener('click', () => {
  sport = (sport + 1) % 3;
  page.querySelectorAll('[data-sport]').forEach((g) => {
    g.style.display = g.dataset.sport.split(' ').includes(String(sport)) ? '' : 'none';
  });
  page.querySelector('.say').textContent = lines[sport];
});

// Launcher: swapping between two identical animations restarts them
let shot = 0;
const launch = page.querySelector('[data-launch]');
launch.addEventListener('click', () => {
  const from = shot % 2 ? 'B' : 'A', to = shot % 2 ? 'A' : 'B';
  shot += 1;
  [page.querySelector('[data-ball]'), ...launch.querySelectorAll('.mv')].forEach((el) => {
    el.style.animation = el.style.animation.replace(/(fly|hop|spin)[AB]/g, (_, n) => n + to);
  });
});
