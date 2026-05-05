document.addEventListener('DOMContentLoaded',()=>{
  // Слайдер карточек
  const track=document.getElementById('sliderTrack');
  const prev=document.getElementById('sliderPrev');
  const next=document.getElementById('sliderNext');
  const card=track.querySelector('.smoothie-card');
  const scrollAmount=card?card.offsetWidth+32:312;

  prev.addEventListener('click',()=>track.scrollBy({left:-scrollAmount,behavior:'smooth'}));
  next.addEventListener('click',()=>track.scrollBy({left:scrollAmount,behavior:'smooth'}));

  // Подсветка активной карточки
  const cards=track.querySelectorAll('.smoothie-card');
  const observer=new IntersectionObserver((e)=>{
    e.forEach(en=>{if(en.isIntersecting)cards.forEach(c=>c.style.opacity='.6');en.target.style.opacity='1';});
  },{root:track,threshold:.7});
  cards.forEach(c=>{c.style.transition='opacity .3s';observer.observe(c);});
});