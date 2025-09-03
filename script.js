
// IntersectionObserver reveals
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
},{threshold:.2});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Simple slider
(function(){
  const slider = document.getElementById('project-slider');
  if(!slider) return;
  const slides = slider.querySelectorAll('.slide');
  let idx = 0;
  const show = (i)=>{
    slides[idx].classList.remove('active');
    idx = (i+slides.length)%slides.length;
    slides[idx].classList.add('active');
  };
  slider.querySelector('.prev').addEventListener('click',()=>show(idx-1));
  slider.querySelector('.next').addEventListener('click',()=>show(idx+1));
  setInterval(()=>show(idx+1), 5000);
})();
