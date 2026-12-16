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
