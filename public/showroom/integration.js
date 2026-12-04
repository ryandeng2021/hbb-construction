/* Shared behavior for the current-site integration preview. No analytics or submissions. */
(()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const menu=$('#offcanvas-nav'),toggle=$('[data-bs-target="#offcanvas-nav"]');
  let backdrop;
  function closeMenu(){if(!menu)return;menu.classList.remove('hbb-mobile-open');menu.setAttribute('aria-hidden','true');toggle?.setAttribute('aria-expanded','false');backdrop?.classList.remove('visible');document.body.style.overflow='';}
  if(menu&&toggle){
    backdrop=document.createElement('div');backdrop.className='hbb-preview-backdrop';document.body.append(backdrop);
    toggle.setAttribute('aria-expanded','false');
    toggle.addEventListener('click',()=>{const open=!menu.classList.contains('hbb-mobile-open');if(!open){closeMenu();return}menu.classList.add('hbb-mobile-open');menu.removeAttribute('aria-hidden');toggle.setAttribute('aria-expanded','true');backdrop.classList.add('visible');document.body.style.overflow='hidden';menu.querySelector('a,button')?.focus()});
    backdrop.addEventListener('click',closeMenu);
    menu.querySelector('[aria-label="Close"]')?.addEventListener('click',closeMenu);
    menu.querySelectorAll('a:not(.dropdown-toggle)').forEach(a=>a.addEventListener('click',closeMenu));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  }
  $$('[data-bs-toggle="dropdown"]').forEach(button=>button.addEventListener('click',e=>{e.preventDefault();const dropdown=button.parentElement.querySelector('.dropdown-menu');if(!dropdown)return;const open=dropdown.classList.toggle('show');button.setAttribute('aria-expanded',String(open));}));
  if(location.pathname.startsWith('/showroom'))$$('.nav-link[href="/showroom/"]').forEach(a=>a.setAttribute('aria-current','page'));
  // Existing project filters remain usable in the static preview.
  const filters=$$('.ed-filters select'),cards=$$('.ed-project-card');
  function filterProjects(){if(!filters.length||!cards.length)return;let count=0;cards.forEach(card=>{const text=card.textContent.toLowerCase();const matches=filters.every(select=>select.selectedIndex===0||text.includes(select.value.toLowerCase()));card.hidden=!matches;if(matches)count++});const results=$('.ed-results');if(results)results.textContent=count+' residences';}
  filters.forEach(select=>select.addEventListener('change',filterProjects));
  $('.ed-reset')?.addEventListener('click',()=>{filters.forEach(s=>s.selectedIndex=0);filterProjects()});
  // Links to individual existing residences stay on the official website.
  $$('a[href^="/projects/"]').forEach(a=>{if(a.getAttribute('href')!=='/projects/')a.href='https://www.hbbconstruction.com'+a.getAttribute('href')});
})();
