
const menuBtn=document.getElementById('menuBtn');const menu=document.getElementById('menu');if(menuBtn&&menu){menuBtn.addEventListener('click',()=>menu.classList.toggle('is-open'));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('is-open')))}
window.addEventListener('load',()=>{const p=document.getElementById('preloader');if(p&&window.gsap){gsap.timeline().to('.preloader__line',{width:'42vw',duration:.9,ease:'power3.out'}).to(p,{yPercent:-100,duration:.9,ease:'power4.inOut',delay:.25})}else if(p){p.style.display='none'}});
if(window.gsap){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.reveal').forEach(el=>{gsap.from(el.querySelectorAll('h2,p,.section-num,article,figure,.strip img'),{y:50,opacity:0,duration:1.05,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:el,start:'top 78%'}})});gsap.utils.toArray('.page-hero img,.hero__photo img').forEach(img=>{gsap.to(img,{scale:1.08,ease:'none',scrollTrigger:{trigger:img.closest('section'),start:'top top',end:'bottom top',scrub:true}})});gsap.utils.toArray('.blue-title,.page-title,.hero__title').forEach(t=>{gsap.from(t,{y:40,opacity:0,duration:1.2,ease:'expo.out',delay:.15})})}


// Video popup and audio visualizer controls
(function(){
  const modal=document.getElementById('videoModal');
  const close=document.getElementById('modalClose');
  document.querySelectorAll('.js-video-open').forEach(btn=>btn.addEventListener('click',()=>{ if(modal){ modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false'); }}));
  if(close) close.addEventListener('click',()=>{ modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); });
  if(modal) modal.addEventListener('click',e=>{ if(e.target===modal){ modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); }});
  const visualizer=document.getElementById('visualizer');
  const tracks=document.querySelectorAll('.track');
  tracks.forEach(track=>track.addEventListener('click',()=>{
    tracks.forEach(t=>t.classList.remove('is-active'));
    track.classList.add('is-active');
    if(visualizer) visualizer.classList.add('is-playing');
  }));
})();
