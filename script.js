const $=s=>document.querySelector(s);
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
    
    data.consentVersion='2026-12-31';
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

// Pricing switch and customer tabs
const pick=(sel,fn)=>{const b=[...document.querySelectorAll(sel)];b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(x,i)})};
pick('.switch button',x=>document.querySelectorAll('[data-q]').forEach(p=>{p.textContent=p.dataset[x.value];p.nextElementSibling.textContent='per month, billed '+(x.value==='y'?'yearly':'quarterly')}));
pick('.tabs button',(x,i)=>document.querySelectorAll('.story').forEach((s,n)=>s.hidden=n!==i));

// Mobile pricing slider: plan tabs follow the swipe
(()=>{
  const track=document.querySelector('.plans'),cards=[...track.children];
  const nav=document.createElement('div');nav.className='pnav';
  nav.innerHTML=cards.map(c=>`<button type="button">${c.querySelector('h3').textContent}</button>`).join('');
  track.before(nav);
  const tabs=[...nav.children];
  const left=i=>cards[i].offsetLeft-cards[0].offsetLeft;
  const mark=()=>{
    const end=track.scrollLeft>=track.scrollWidth-track.clientWidth-4;
    const n=end?cards.length-1:Math.round(track.scrollLeft/(left(1)||1));
    tabs.forEach((t,i)=>t.setAttribute('aria-current',i===n));
  };
  tabs.forEach((t,i)=>t.onclick=()=>track.scrollTo({left:left(i),behavior:'smooth'}));
  track.addEventListener('scroll',mark,{passive:true});mark();
})();
