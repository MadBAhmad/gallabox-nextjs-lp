const $=s=>document.querySelector(s);
$('#menu').onclick=()=>$('#links').classList.toggle('open');
$('#links').onclick=()=>$('#links').classList.remove('open');

// Services: tap-to-expand list on mobile
const icons=['<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 8V4H8" />\n  <rect width="16" height="12" x="4" y="8" rx="2" />\n  <path d="M2 14h2" />\n  <path d="M20 14h2" />\n  <path d="M15 13v2" />\n  <path d="M9 13v2" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />\n  <path d="M20 2v4" />\n  <path d="M22 4h-4" />\n  <circle cx="4" cy="20" r="2" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />\n  <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />\n  <path d="M8 6v8" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />\n  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />\n  <path d="M16 3.128a4 4 0 0 1 0 7.744" />\n  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />\n  <circle cx="9" cy="7" r="4" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M16 10a4 4 0 0 1-8 0" />\n  <path d="M3.103 6.034h17.794" />\n  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />\n</svg>', '<svg aria-hidden="true"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 3v16a2 2 0 0 0 2 2h16" />\n  <path d="M18 17V9" />\n  <path d="M13 17V5" />\n  <path d="M8 17v-3" />\n</svg>'];
const cards=[...document.querySelectorAll('#services article')];
const show=card=>cards.forEach(c=>{
  c.classList.toggle('open',c===card);
  c.querySelector('button').setAttribute('aria-expanded',c===card);
});
cards.forEach((c,i)=>{
  const t=c.querySelector('h3');
  t.innerHTML=`<button type="button" class="svc-btn">${icons[i]}<span>${t.innerHTML}</span></button>`;
  c.insertAdjacentHTML('beforeend','<a class="more" href="#pricing">See plans →</a>');
  t.firstChild.onclick=()=>show(c.classList.contains('open')?null:c);
});
show(cards[0]);

// Testimonial dots
const track=document.querySelector('.quotes'),slides=[...track.children];
track.insertAdjacentHTML('afterend','<div class="dots">'+slides.map((s,i)=>`<button type="button" aria-label="Testimonial ${i+1}"></button>`).join('')+'</div>');
const dots=[...track.nextElementSibling.children];
const step=()=>slides[1].offsetLeft-slides[0].offsetLeft;
const mark=()=>{const n=Math.round(track.scrollLeft/step());dots.forEach((d,i)=>d.setAttribute('aria-current',i===n))};
dots.forEach((d,i)=>d.onclick=()=>track.scrollTo({left:i*step(),behavior:'smooth'}));
track.addEventListener('scroll',mark,{passive:true});
mark();

// Logo slider: a second copy of the logos makes the loop seamless
(()=>{
  const box=document.querySelector('.logos'),row=document.createElement('div');
  row.className='track';
  row.append(...box.children);
  [...row.children].forEach(item=>{const copy=item.cloneNode(true);copy.setAttribute('aria-hidden','true');row.append(copy)});
  box.append(row);
})();

// Book a demo
(()=>{
  const form=$('#demoForm'),fields=[...form.querySelectorAll('[required]')];
  const check=el=>{
    const box=el.closest('.f'),ok=el.checkValidity()&&el.value.trim()!=='';
    el.setAttribute('aria-invalid',!ok);
    box.querySelector('.err')?.remove();
    const bad=box.querySelector('[aria-invalid="true"]');
    if(bad) box.insertAdjacentHTML('beforeend',`<p class="err">${bad.value.trim()?'Enter a valid value.':'Enter a value for this field.'}</p>`);
    return ok;
  };
  fields.forEach(el=>el.onblur=()=>check(el));
  form.onsubmit=e=>{
    e.preventDefault();
    const bad=fields.filter(el=>!check(el));
    if(bad.length){bad[0].focus();return}
    const data=Object.fromEntries(new FormData(form));
    data.marketing=form.marketing.checked;
    data.consentVersion='2026-12-29';
    data.submittedAt=new Date().toISOString();
    // TODO: POST `data` to your server over HTTPS and store it as the consent record.
    $('#demoStatus').textContent='Demo only: your details have not been sent. Connect this form to your server.';
  };
})();
// Cookie consent (opt-in: nothing optional runs before a choice)
(()=>{
  const KEY='gb-consent',box=$('#cookie'),prefs=$('#prefs'),a=$('#cAnalytics'),m=$('#cMarketing'),manage=box.querySelector('[data-c="manage"]');
  let saved=null;
  try{saved=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  const load=c=>document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(s=>{
    if(!c[s.dataset.consent])return;
    const n=document.createElement('script');
    if(s.dataset.src)n.src=s.dataset.src;else n.text=s.text;
    s.replaceWith(n);
  });
  const save=(analytics,marketing)=>{
    const withdrawn=saved&&((saved.analytics&&!analytics)||(saved.marketing&&!marketing));
    saved={analytics,marketing,version:1,at:new Date().toISOString()};
    try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}
    box.hidden=true;
    if(withdrawn)location.reload();else load(saved);
  };
  const open=()=>{a.checked=!!saved?.analytics;m.checked=!!saved?.marketing;prefs.hidden=true;manage.textContent='Manage preferences';box.hidden=false};
  box.onclick=e=>{
    const c=e.target.dataset.c;
    if(c==='accept')save(true,true);
    if(c==='reject')save(false,false);
    if(c==='manage'){
      if(prefs.hidden){prefs.hidden=false;manage.textContent='Save my choices'}
      else save(a.checked,m.checked);
    }
  };
  $('#cookieOpen').onclick=open;
  if(saved?.version===1)load(saved);else open();
})();

// Navbar: mobile menu, scroll shadow and current-section highlight
(()=>{
  const bar=document.querySelector('header'),btn=$('#menu'),menu=$('#links');
  const set=open=>{menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)};
  btn.onclick=()=>set(!menu.classList.contains('open'));
  menu.onclick=e=>{if(e.target.closest('a'))set(false)};
  document.addEventListener('click',e=>{if(!bar.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
  const links=[...menu.querySelectorAll('a[href^="#"]')];
  const update=()=>{
    bar.classList.toggle('scrolled',scrollY>10);
    const current=[...document.querySelectorAll('main section')].filter(s=>s.getBoundingClientRect().top<160).pop();
    links.forEach(a=>a.classList.toggle('on',!!current&&a.hash==='#'+current.id));
  };
  addEventListener('scroll',update,{passive:true});update();
})();
