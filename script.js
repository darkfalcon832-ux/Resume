// Basic interactivity: nav toggle, theme toggle, modal, smooth scroll, print
(function(){
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  const themeBtn = document.getElementById('theme-toggle');
  const printBtn = document.getElementById('print-btn');
  const contactOpen = document.getElementById('contact-open');
  const contactModal = document.getElementById('contact-modal');
  const contactClose = document.getElementById('contact-close');
  const modalCancel = document.getElementById('modal-cancel');

  // Nav toggle for mobile
  if(navToggle){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      if(navList.style.display === 'flex'){
        navList.style.display = '';
      } else {
        navList.style.display = 'flex';
        navList.style.flexDirection = 'column';
      }
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(el=>{
    el.addEventListener('click', (e)=>{
      const href = el.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
        if(navList && window.getComputedStyle(navList).display === 'flex' && window.innerWidth < 900){
          navList.style.display = 'none';
          if(navToggle) navToggle.setAttribute('aria-expanded','false');
        }
      }
    });
  });

  // Theme toggle (persist)
  function applyTheme(theme){
    if(theme === 'light') document.body.classList.add('light');
    else document.body.classList.remove('light');
    if(theme === 'light') themeBtn.textContent = '🌞'; else themeBtn.textContent = '🌙';
    themeBtn.setAttribute('aria-pressed', theme === 'light');
  }

  try{
    const saved = localStorage.getItem('site-theme') || 'dark';
    applyTheme(saved);
  }catch(e){applyTheme('dark')}

  themeBtn.addEventListener('click', ()=>{
    const isLight = document.body.classList.toggle('light');
    try{localStorage.setItem('site-theme', isLight ? 'light' : 'dark');}catch(e){}
    applyTheme(isLight ? 'light' : 'dark');
  });

  // Print / download
  printBtn.addEventListener('click', ()=>{
    window.print();
  });

  // Modal functions
  function openModal(){
    contactModal.setAttribute('aria-hidden','false');
    contactModal.querySelector('input,textarea,button')?.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    contactModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    contactOpen.focus();
  }

  contactOpen?.addEventListener('click', openModal);
  contactClose?.addEventListener('click', closeModal);
  modalCancel?.addEventListener('click', closeModal);
  // Close button inside the simplified modal
  const modalCloseDone = document.getElementById('modal-close-done');
  modalCloseDone?.addEventListener('click', closeModal);

  // Close on escape
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && contactModal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Accessibility: trap focus in modal (basic)
  contactModal?.addEventListener('keydown', (e)=>{
    if(e.key !== 'Tab') return;
    const focusable = contactModal.querySelectorAll('a,button,input,textarea');
    if(!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length-1];
    if(e.shiftKey && document.activeElement === first){
      e.preventDefault(); last.focus();
    } else if(!e.shiftKey && document.activeElement === last){
      e.preventDefault(); first.focus();
    }
  });

})();
