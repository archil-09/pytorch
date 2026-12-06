gsap.registerPlugin(ScrollTrigger);
const items=[...document.querySelectorAll('[data-from]')];
const marks=[...document.querySelectorAll('[data-f],[data-b]')];
const has=(list,n)=>(list||'').split(',').includes(String(n));
function setStep(n){
  items.forEach(el=>gsap.to(el,{opacity:n>=+el.dataset.from?1:0,duration:.4}));
  marks.forEach(el=>{el.classList.toggle('f',has(el.dataset.f,n));el.classList.toggle('b',has(el.dataset.b,n));});
  document.querySelectorAll('.step').forEach(s=>s.classList.toggle('active',+s.dataset.step===n));
}
document.querySelectorAll('.step').forEach(s=>{
  ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',
    onToggle:self=>{if(self.isActive)setStep(+s.dataset.step)}});
});
setStep(0);
