const phone='526699323499';
const link = message => 'https://wa.me/'+phone+'?text='+encodeURIComponent(message);
document.querySelectorAll('.wa').forEach(a=>{
 const service=a.dataset.service;
 const generic=service==='una cita'||service==='una primera valoración'||service==='una primera consulta';
 a.href=link(generic?'Hola, me gustaría agendar '+service+' en Smile Mission. ¿Me pueden ayudar con la disponibilidad?':'Hola, me interesa el servicio de '+service+' en Smile Mission. ¿Me pueden dar información y ayudar a agendar una cita?');
 a.target='_blank';a.rel='noopener noreferrer';
});
const select=document.querySelector('#service');
document.querySelectorAll('.service-content .wa').forEach(a=>{let o=document.createElement('option');o.value=a.dataset.service;o.textContent=a.firstChild.textContent.trim();select.append(o)});
document.querySelector('#booking').addEventListener('submit',e=>{e.preventDefault();const v=select.value;const note=document.querySelector('#message').value.trim();let message=v==='una primera valoración'?'Hola, me gustaría agendar una primera valoración en Smile Mission.':v==='información general'?'Hola, me gustaría recibir información sobre Smile Mission.':'Hola, me interesa el servicio de '+v+' en Smile Mission. Me gustaría agendar una cita.';if(note)message+=' '+note;window.open(link(message),'_blank','noopener,noreferrer')});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));document.querySelectorAll('.service-group').forEach(g=>g.hidden=b.dataset.filter!=='all'&&g.dataset.category!==b.dataset.filter)}));
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú')}));


/* Océano animado: capas contenidas por sección, sin bloquear enlaces ni formularios. */
const motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused=motionQuery.matches;
const motionToggle=document.querySelector('.motion-toggle');
function applyMotionPreference(){
 document.body.classList.toggle('motion-paused',motionPaused);
 if(motionToggle){
  motionToggle.hidden=motionQuery.matches;
  motionToggle.setAttribute('aria-pressed',String(motionPaused));
  motionToggle.setAttribute('aria-label',motionPaused?'Reanudar animaciones':'Pausar animaciones');
  motionToggle.querySelector('.motion-toggle-label').textContent=motionPaused?'Reanudar movimiento':'Pausar movimiento';
 }
}
if(motionToggle){
 motionToggle.addEventListener('click',()=>{motionPaused=!motionPaused;applyMotionPreference();});
}
motionQuery.addEventListener?.('change',event=>{motionPaused=event.matches;applyMotionPreference();});
applyMotionPreference();
const motionLayers=[];
const makeBubbles=(layer,kind,n,rise)=>{
 for(let i=0;i<n;i++){
  const b=document.createElement('i');
  b.className=kind;
  const size=kind==='ambient-bubble'?15+(i*17)%46:8+(i*13)%26;
  const x=5+(i*37)%90;
  const duration=(kind==='ambient-bubble'?17:10)+(i*7)%11;
  b.style.setProperty('--bs',size+'px');
  b.style.setProperty('--bx',x+'%');
  b.style.setProperty('--bd',duration+'s');
  b.style.setProperty('--bl',(-duration*(i+1)/n)+'s');
  b.style.setProperty('--bo',kind==='ambient-bubble'?String(.23+(i%3)*.055):String(.36+(i%4)*.1));
  b.style.setProperty('--sway',((i%2?1:-1)*(9+(i%4)*10))+'px');
  b.style.setProperty('--rise',rise+'px');
  layer.append(b);
 }
};
document.querySelectorAll('main>section,footer').forEach(region=>{
 region.classList.add('motion-region');
 const layer=document.createElement('div');layer.className='ambient-bubbles';
 layer.setAttribute('aria-hidden','true');
 region.prepend(layer);
 makeBubbles(layer,'ambient-bubble',9,region.clientHeight+90);
 motionLayers.push(layer);
});
const reefEffects=document.querySelector('.reef-map-effects');
if(reefEffects){
 const water=reefEffects.querySelector('.reef-water-bubbles');
 makeBubbles(water,'reef-water-bubble',15,reefEffects.clientHeight+50);
 motionLayers.push(reefEffects);
}
if('ResizeObserver' in window){
 const resizeMotion=new ResizeObserver(entries=>entries.forEach(entry=>{
  const target=entry.target;
  const bubbles=target.querySelectorAll('.ambient-bubble,.reef-water-bubble');
  const rise=target.clientHeight+70;
  bubbles.forEach(b=>b.style.setProperty('--rise',rise+'px'));
 }));
 motionLayers.forEach(layer=>resizeMotion.observe(layer));
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('motion-visible',entry.isIntersecting)),{rootMargin:'80px 0px'});
 motionLayers.forEach(layer=>observer.observe(layer));
 if(!motionQuery.matches){
  const revealObserver=new IntersectionObserver((entries,o)=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('motion-shown');o.unobserve(entry.target);}
  }),{threshold:.05});
  document.querySelectorAll('.section-intro,.consult-art,.consult-copy,.service-group,.faq-items,.contact-grid').forEach(el=>{
   el.classList.add('motion-reveal');
   if(el.getBoundingClientRect().top<window.innerHeight)el.classList.add('motion-shown');else revealObserver.observe(el);
  });
 }
}else motionLayers.forEach(layer=>layer.classList.add('motion-visible'));
/* Arrecife: los tres dientes luminosos y los hábitos comparten el mismo estado. */
const reefExplorer=document.querySelector('#reef-explorer');
if(reefExplorer){
 const points=[...reefExplorer.querySelectorAll('[data-reef-point]')];
 const panels=[...reefExplorer.querySelectorAll('[data-reef-panel]')];
 const tasks=[...reefExplorer.querySelectorAll('.mission-task')];
 const lights=[...reefExplorer.querySelectorAll('[data-reef-light]')];
 const map=reefExplorer.querySelector('.reef-map');
 const reset=reefExplorer.querySelector('#reef-reset');
 const showPoint=id=>{
  points.forEach(point=>point.setAttribute('aria-pressed',String(point.dataset.reefPoint===id)));
  panels.forEach(panel=>panel.hidden=panel.dataset.reefPanel!==id);
 };
 function syncMission(){
  const count=tasks.filter(task=>task.getAttribute('aria-pressed')==='true').length;
  lights.forEach((light,i)=>{
   const active=tasks[i].getAttribute('aria-pressed')==='true';
   light.setAttribute('aria-pressed',String(active));
   light.setAttribute('aria-label',(active?'Apagar luz de ':'Encender luz de ')+tasks[i].innerText.replace('✓','').trim().toLowerCase());
  });
  document.querySelector('#reef-progress').value=count;
  document.querySelector('#reef-count').textContent=count+' de 3';
  document.querySelector('#reef-map-count').textContent=count+' de 3 luces';
  map.dataset.lights=String(count);
  reefExplorer.classList.toggle('mission-complete',count===tasks.length);
  document.querySelector('#reef-result').textContent=count===tasks.length?'¡Misión cumplida! El arrecife vuelve a brillar.':'';
  if(reset)reset.hidden=count===0;
 }
 function toggleTask(index){
  const task=tasks[index];
  if(!task)return;
  task.setAttribute('aria-pressed',String(task.getAttribute('aria-pressed')!=='true'));
  syncMission();
 }
 points.forEach(point=>point.addEventListener('click',()=>showPoint(point.dataset.reefPoint)));
 reefExplorer.querySelectorAll('[data-reef-go]').forEach(button=>button.addEventListener('click',()=>{
  showPoint(button.dataset.reefGo);
  const selected=reefExplorer.querySelector('[data-reef-panel="'+button.dataset.reefGo+'"] h3');
  if(selected){selected.tabIndex=-1;selected.focus({preventScroll:true});}
 }));
 tasks.forEach((task,index)=>task.addEventListener('click',()=>toggleTask(index)));
 lights.forEach(light=>light.addEventListener('click',()=>{
  showPoint('mission');toggleTask(Number(light.dataset.reefLight));
 }));
 reset?.addEventListener('click',()=>{
  tasks.forEach(task=>task.setAttribute('aria-pressed','false'));
  syncMission();showPoint('tibu');
  points.find(point=>point.dataset.reefPoint==='tibu')?.focus({preventScroll:true});
  map.scrollIntoView({block:'center',behavior:motionPaused?'instant':'smooth'});
 });
 syncMission();
}
