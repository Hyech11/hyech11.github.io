(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme');
  function applyTheme(value) {
    root.dataset.theme = value;
    theme.setAttribute('aria-label', `Switch to ${value === 'dark' ? 'light' : 'dark'} mode`);
    theme.innerHTML = value === 'dark' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 15a8.5 8.5 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z"/></svg>';
  }
  try { const stored = localStorage.getItem('hy-theme'); if (stored === 'light' || stored === 'dark') applyTheme(stored); } catch (_) {}
  theme.addEventListener('click', () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(next); try { localStorage.setItem('hy-theme', next); } catch (_) {} });
  const menu = document.querySelector('#menu'), nav = document.querySelector('#navigation');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); }
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation'); });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
  const filters = [...document.querySelectorAll('.filter')], cards = [...document.querySelectorAll('.project-card')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{ filters.forEach(b=>{ const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active)); }); cards.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&!card.dataset.category.split(' ').includes(btn.dataset.filter);}); }));
  const dialog = document.querySelector('#project-dialog'), content = document.querySelector('#dialog-content');
  let trigger;
  document.querySelectorAll('.project-open').forEach(btn=>btn.addEventListener('click',()=>{ trigger=btn; const template=document.getElementById('detail-'+btn.dataset.project); content.replaceChildren(template.content.cloneNode(true)); dialog.showModal(); document.querySelector('#close-dialog').focus(); }));
  document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{if(trigger)trigger.focus();});
})();
