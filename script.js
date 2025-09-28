// Smooth scrolling and simple interactivity
document.addEventListener('DOMContentLoaded', function(){
  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    })
  });

  // Menu toggle for small screens
  const menuBtn = document.getElementById('menuToggle');
  menuBtn && menuBtn.addEventListener('click', ()=>{
    const nav = document.querySelector('.nav-links');
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // Project filter
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.project-card');
  filters.forEach(f=>{
    f.addEventListener('click', ()=>{
      filters.forEach(x=>x.classList.remove('active'));
      f.classList.add('active');
      const key = f.dataset.filter;
      cards.forEach(c=>{
        const tags = c.dataset.tags.split(' ');
        if(key === 'all' || tags.includes(key)){
          c.style.display = 'flex';
          // stagger reveal
          setTimeout(()=>c.classList.add('visible'), 20);
        } else {
          c.style.display = 'none';
          c.classList.remove('visible');
        }
      });
    });
  });

  // Reveal cards on load
  setTimeout(()=>{
    document.querySelectorAll('.project-card').forEach((c,i)=>{
      setTimeout(()=>c.classList.add('visible'), i*120);
    })
  }, 300);

  // Form handling (client-side)
  const form = document.getElementById('contactForm');
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Thanks! This form is client-side only. To receive messages, connect EmailJS or Formspree.');
    form.reset();
  });
  const resetBtn = document.getElementById('resetBtn');
  resetBtn && resetBtn.addEventListener('click', ()=>form.reset());

  // Animate skill bars when visible
  const skillBars = document.querySelectorAll('.bar > div');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.width = entry.target.style.width || entry.target.getAttribute('data-w') || entry.target.style.width;
      }
    });
  }, {threshold:0.25});
  document.querySelectorAll('.skill .bar > div').forEach((el, i)=>{
    // set width via style attribute is already present in HTML; nothing more needed.
    obs.observe(el);
  });
});
