document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const counter = document.getElementById('counter');
  const langBtns = document.querySelectorAll('.lang-btn');
  let current = 0;

  function show(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    current = index;
    counter.textContent = `${index + 1} / ${slides.length}`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
  }

  prevBtn.addEventListener('click', () => { if (current > 0) show(current - 1); });
  nextBtn.addEventListener('click', () => { if (current < slides.length - 1) show(current + 1); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); nextBtn.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevBtn.click(); }
  });

  function setLang(lang) {
    document.documentElement.lang = lang;
    langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
    document.querySelectorAll('[data-en]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) el.innerHTML = text;
    });
    localStorage.setItem('lang', lang);
  }

  langBtns.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));

  const saved = localStorage.getItem('lang');
  if (saved) setLang(saved);

  show(0);
});
