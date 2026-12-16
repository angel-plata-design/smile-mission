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

/* Puntos interactivos y misión del arrecife: sin guardar datos personales */
const reefExplorer=document.querySelector('#reef-explorer');
if(reefExplorer){
 const points=[...reefExplorer.querySelectorAll('[data-reef-point]')];
 const panels=[...reefExplorer.querySelectorAll('[data-reef-panel]')];
 const showPoint=id=>{
  points.forEach(point=>point.setAttribute('aria-pressed',String(point.dataset.reefPoint===id)));
  panels.forEach(panel=>panel.hidden=panel.dataset.reefPanel!==id);
 };
 points.forEach(point=>point.addEventListener('click',()=>showPoint(point.dataset.reefPoint)));
 reefExplorer.querySelectorAll('[data-reef-go]').forEach(button=>button.addEventListener('click',()=>{
  showPoint(button.dataset.reefGo);
  const selected=reefExplorer.querySelector('[data-reef-panel="'+button.dataset.reefGo+'"] h3');
  if(selected){selected.tabIndex=-1;selected.focus({preventScroll:true});}
 }));
 const tasks=[...reefExplorer.querySelectorAll('.mission-task')];
 tasks.forEach(task=>task.addEventListener('click',()=>{
  task.setAttribute('aria-pressed',String(task.getAttribute('aria-pressed')!=='true'));
  const count=tasks.filter(item=>item.getAttribute('aria-pressed')==='true').length;
  document.querySelector('#reef-progress').value=count;
  document.querySelector('#reef-count').textContent=count+' de 3';
  document.querySelector('#reef-result').textContent=count===tasks.length?'¡Misión cumplida, Guardián de las Sonrisas!':'';
 }));
}
