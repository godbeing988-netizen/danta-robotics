'use strict';
(function(){
  const DATA=[].concat(
    (window.BUILDS||[]).map(x=>({t:x.title,d:x.copy,k:x.tag,href:'/#projects'})),
    (window.WINS||[]).map(x=>({t:x.title,d:x.copy,k:x.tag,href:'/#awards'})),
    (window.NOTES||[]).map(x=>({t:x.title,d:x.copy,k:'Research note',href:'/#research'}))
  );
  const extra=[{t:'Rab Bansal',d:'Founder of Bhramasheel Robotics. Began building robots in Class 11.',k:'About',href:'/#about'},
    {t:'Bhramasheel Robotics',d:'Independent robotics research and development studio.',k:'Studio',href:'/'},
    {t:'Brahmashira Astra',d:'The four-bladed form drawn around a luminous core.',k:'Studio',href:'/#about'}];
  const ALL=DATA.concat(extra);
  const q=document.getElementById('q'), out=document.getElementById('out');
  if(!q||!out) return;
  const yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
  function render(term){
    const t=term.trim().toLowerCase();
    const hits=(t?ALL.filter(x=>(x.t+' '+x.d+' '+x.k).toLowerCase().includes(t)):ALL).slice(0,24);
    out.innerHTML = hits.length
      ? hits.map(x=>'<article class="note"><label style="font:700 10px Montserrat,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:var(--sapphire)">'+esc(x.k)+'</label><h3 style="margin:7px 0 6px"><a href="'+esc(x.href)+'">'+esc(x.t)+'</a></h3><p>'+esc(x.d)+'</p></article>').join('')
      : '<p>No match. Try a shorter word.</p>';
  }
  q.addEventListener('input',()=>render(q.value));
  render('');
})();
