// Fills a template from window.DOC. Load order: data file, then fill.js.
(function(){
  const D = window.DOC || {};
  const get = (p) => p.split('.').reduce((o,k)=> (o==null?undefined:o[k]), D);
  const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
  window.inr = inr;
  // Indian-system amount in words
  const a=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const b=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  const two=n=> n<20?a[n]:b[Math.floor(n/10)]+(n%10?'-'+a[n%10]:'');
  const three=n=> (n>=100? a[Math.floor(n/100)]+' hundred'+(n%100?' and ':''):'')+(n%100?two(n%100):'');
  window.words = (n)=>{ n=Math.round(n); if(!n) return 'Zero';
    const parts=[]; const cr=Math.floor(n/1e7); n%=1e7; const l=Math.floor(n/1e5); n%=1e5; const t=Math.floor(n/1e3); n%=1e3;
    if(cr) parts.push(two(cr)+' crore'); if(l) parts.push(two(l)+' lakh'); if(t) parts.push(two(t)+' thousand'); if(n) parts.push(three(n));
    const s=parts.join(' '); return 'Rupees '+s+' only'; };
  document.querySelectorAll('[data-f]').forEach(el=>{
    const v=get(el.dataset.f);
    if(v===undefined||v===''||v===null){ el.textContent='{'+el.dataset.f+'}'; el.classList.add('missing'); }
    else el.textContent = el.dataset.fmt==='inr'? inr(v) : v;
  });
  document.querySelectorAll('[data-if]').forEach(el=>{ const v=get(el.dataset.if); if(!v||(Array.isArray(v)&&!v.length)) el.remove(); });
  document.querySelectorAll('[data-ifnot]').forEach(el=>{ if(get(el.dataset.ifnot)) el.remove(); });
  if (window.render) window.render(D);
})();
