// Mobile nav toggle
const toggle = document.getElementById('toggle');
const nav = document.querySelector('.nav nav');
if (toggle) toggle.addEventListener('click', ()=> nav.classList.toggle('open'));

// Parallax glow on cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * 100;
    const my = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty('--mx', mx + '%');
    card.style.setProperty('--my', my + '%');
  });
});

// Smooth reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('reveal'); }
  })
},{threshold:.2});
document.querySelectorAll('.section, .card, .hero-content, .holo-card').forEach(el=>io.observe(el));

// Prevent default form submit demo
document.querySelector('.form')?.addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Signal sent! (demo)');
});
