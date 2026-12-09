// Fit every wordmark edge-to-edge once Fraunces has loaded.
function fitWordmarks() {
  document.querySelectorAll('.wordmark').forEach((el) => {
    el.style.fontSize = '100px';
    const target = el.parentElement.clientWidth;
    el.style.fontSize = (100 * target / el.getBoundingClientRect().width) * 0.985 + 'px';
  });
}
document.fonts.ready.then(fitWordmarks);
addEventListener('resize', fitWordmarks);

// Header background once past the hero.
const bar = document.getElementById('bar');
const hero = document.getElementById('top');
new IntersectionObserver(([e]) => bar.classList.toggle('scrolled', !e.isIntersecting), {
  rootMargin: '-80px 0px 0px 0px',
}).observe(hero);

// Reveal on scroll.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + 'ms';
  io.observe(el);
});

// Side dots track the current section.
const dots = [...document.querySelectorAll('.dots a')];
const sections = dots.map((d) => document.querySelector(d.getAttribute('href')));
const dotIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const i = sections.indexOf(e.target);
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
  });
}, { rootMargin: '-50% 0px -50% 0px' });
sections.forEach((s) => dotIO.observe(s));

// Notify form — front-end stub. No backend yet: nothing is stored or sent.
// TODO: wire to a real list (Mailchimp, Buttondown, Tally, Formspree…).
document.getElementById('notify').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('notify-msg').textContent = "You're on the list. See you on the frontier.";
  e.target.reset();
});
