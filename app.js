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
  const size=kind==='ambient-bubble'?13+(i*17)%64:10+(i*13)%32;
  const x=5+(i*37)%90;
  const duration=(kind==='ambient-bubble'?15:9)+(i*7)%13;
  b.style.setProperty('--bs',size+'px');
  b.style.setProperty('--bx',x+'%');
  b.style.setProperty('--bd',duration+'s');
  b.style.setProperty('--bl',(-duration*(i+1)/n)+'s');
  b.style.setProperty('--bo',kind==='ambient-bubble'?String(.36+(i%4)*.07):String(.36+(i%4)*.1));
  b.style.setProperty('--sway',((i%2?1:-1)*(9+(i%4)*10))+'px');
  b.style.setProperty('--rise',rise+'px');
  layer.append(b);
 }
};
const globalBubbles=document.createElement('div');
globalBubbles.className='site-bubbles motion-visible';
globalBubbles.setAttribute('aria-hidden','true');document.body.prepend(globalBubbles);
makeBubbles(globalBubbles,'ambient-bubble',26,window.innerHeight+100);
motionLayers.push(globalBubbles);
const reefEffects=document.querySelector('.reef-map-effects');
if(reefEffects){
 const water=reefEffects.querySelector('.reef-water-bubbles');
 makeBubbles(water,'reef-water-bubble',25,reefEffects.clientHeight+50);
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
const mapMotion=document.querySelector('.reef-map');
if('IntersectionObserver' in window){
 if(mapMotion)new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('reef-visible',e.isIntersecting)),{rootMargin:'150px'}).observe(mapMotion);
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
}else{motionLayers.forEach(layer=>layer.classList.add('motion-visible'));mapMotion?.classList.add('reef-visible');}
/* Arrecife: cada diente encontrado ilumina una parte de la historia. */
const reefExplorer=document.querySelector('#reef-explorer');
if(reefExplorer){
 const points=[...reefExplorer.querySelectorAll('[data-reef-point]')];
 const panels=[...reefExplorer.querySelectorAll('[data-reef-panel]')];
 const lights=[...reefExplorer.querySelectorAll('[data-reef-light]')];
 const map=reefExplorer.querySelector('.reef-map');
 const reset=reefExplorer.querySelector('#reef-reset');
 const dialog=reefExplorer.querySelector('#reef-dialog');
 const closeButton=dialog.querySelector('.reef-dialog-close');
 let opener=null;
 const showPoint=(id,source)=>{
  const panel=panels.find(p=>p.dataset.reefPanel===id);
  if(!panel)return;
  if(!dialog.open)opener=source||document.activeElement;
  points.forEach(point=>point.setAttribute('aria-expanded',String(point.dataset.reefPoint===id)));
  panels.forEach(p=>p.hidden=p!==panel);
  dialog.setAttribute('aria-labelledby',panel.querySelector('h3').id);
  if(!dialog.open){
   dialog.showModal();
   document.body.classList.add('reef-dialog-open');
   closeButton.focus({preventScroll:true});
  }else{
   const heading=panel.querySelector('h3');
   heading.tabIndex=-1;heading.focus({preventScroll:true});
  }
 };
 function closeReef(){if(dialog.open)dialog.close();}
 closeButton.addEventListener('click',closeReef);
 dialog.querySelector('.reef-dialog-return').addEventListener('click',closeReef);
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeReef();
 });
 dialog.addEventListener('close',()=>{
  document.body.classList.remove('reef-dialog-open');
  points.forEach(point=>point.setAttribute('aria-expanded','false'));
  panels.forEach(panel=>panel.hidden=true);
  if(opener?.isConnected)opener.focus({preventScroll:true});
  opener=null;
 });
 const foundLights=lights.map(()=>false);
 function syncMission(){
  const count=foundLights.filter(Boolean).length;
  lights.forEach((light,i)=>{
   const active=foundLights[i];
   light.setAttribute('aria-pressed',String(active));
   light.setAttribute('aria-label',(active?'Apagar luz de ':'Encender luz de ')+(light.title||'el arrecife').toLowerCase());
  });
  document.querySelector('#reef-progress').value=count;
  document.querySelector('#reef-count').textContent=count+' de '+lights.length;
  document.querySelector('#reef-map-count').textContent=count+' de '+lights.length+' luces';
  map.dataset.lights=String(count);
  reefExplorer.classList.toggle('mission-complete',count===lights.length);
  document.querySelector('#reef-result').textContent=count===lights.length?'¡Misión cumplida! El arrecife vuelve a brillar. ¡Ya eres Guardián de las Sonrisas!':'';
  if(reset)reset.hidden=count===0;
 }
 function toggleLight(index){
  if(!lights[index])return;
  foundLights[index]=!foundLights[index];
  syncMission();
  if(foundLights[index]){oceanPip(600+index*140,.24);if(foundLights.every(Boolean))oceanCelebrate();}
 }
 points.forEach(point=>point.addEventListener('click',()=>{showPoint(point.dataset.reefPoint,point);oceanPip(420,.14);}));
 reefExplorer.querySelectorAll('[data-reef-go]').forEach(button=>button.addEventListener('click',()=>showPoint(button.dataset.reefGo,button)));
 lights.forEach(light=>light.addEventListener('click',()=>{
  toggleLight(Number(light.dataset.reefLight));
  if(map.dataset.lights==='3')showPoint('mission',light);
 }));
 reset?.addEventListener('click',()=>{
  foundLights.fill(false);
  syncMission();closeReef();
 });
 syncMission();
}


/* Música original: una pequeña aventura marina, sintetizada en el navegador. */
const soundToggle=document.querySelector('.sound-toggle');
let oceanAudio=null,oceanEnabled=false,oceanMaster=null,oceanTimer=null,musicBus=null,musicTimer=null,nextBeat=0,musicStep=0,soundRevision=0;
function oceanPip(freq=540,length=.32,offset=0){
 if(!oceanEnabled||!oceanAudio||oceanAudio.state!=='running')return;
 const ac=oceanAudio,t=ac.currentTime+offset,o=ac.createOscillator(),g=ac.createGain();
 o.type='sine';o.frequency.setValueAtTime(freq*.78,t);o.frequency.exponentialRampToValueAtTime(freq*1.16,t+length*.54);o.frequency.exponentialRampToValueAtTime(freq*.93,t+length);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.060,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+length);
 o.connect(g).connect(oceanMaster);o.start(t);o.stop(t+length+.02);
}
function oceanCelebrate(){[660,830,990,1320].forEach((f,i)=>oceanPip(f,.38,.10+i*.13));}
function initializeOcean(){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)throw new Error('Audio no disponible');
 const ac=new Audio();oceanAudio=ac;oceanMaster=ac.createGain();oceanMaster.gain.value=0;oceanMaster.connect(ac.destination);
 musicBus=ac.createGain();musicBus.gain.value=.95;musicBus.connect(oceanMaster);
 const length=ac.sampleRate*5,buffer=ac.createBuffer(1,length,ac.sampleRate),samples=buffer.getChannelData(0);
 let last=0;
 for(let i=0;i<length;i++){last=(last+Math.random()*.035-.0175)/1.018;samples[i]=last*3;}
 const source=ac.createBufferSource();source.buffer=buffer;source.loop=true;
 const low=ac.createBiquadFilter();low.type='lowpass';low.frequency.value=340;low.Q.value=.47;
 const surf=ac.createGain();surf.gain.value=.082;source.connect(low).connect(surf).connect(oceanMaster);
 const tide=ac.createOscillator();tide.type='sine';tide.frequency.value=.18;const tideGain=ac.createGain();tideGain.gain.value=.025;tide.connect(tideGain).connect(surf.gain);
 source.start();tide.start();
}
// Melodía original, ocho compases: celesta, bajo pulsado y pequeños acentos.
const beatLength=60/108;
const oceanSong=[
 {bass:48,chord:[60,64,67],notes:[[0,76,.72],[.75,79,.32],[1.5,81,.42],[2,79,.65],[3,76,.35],[3.5,74,.45]]},
 {bass:45,chord:[57,60,64],notes:[[0,72,.85],[1,76,.45],[1.5,79,.5],[2.5,81,.44],[3,79,.7]]},
 {bass:41,chord:[57,60,65],notes:[[0,77,.64],[.75,76,.35],[1.5,74,.45],[2,72,.65],[3,74,.4],[3.5,76,.45]]},
 {bass:43,chord:[55,59,62],notes:[[0,79,.62],[.75,74,.42],[1.5,71,.3],[2,74,.45],[3,79,.85]]},
 {bass:48,chord:[60,64,67],notes:[[0,76,.45],[.5,79,.36],[1,84,.7],[2,81,.5],[2.75,79,.4],[3.5,76,.45]]},
 {bass:50,chord:[57,62,65],notes:[[0,74,.7],[1,77,.4],[1.5,81,.5],[2.5,77,.45],[3,74,.7]]},
 {bass:43,chord:[55,59,62],notes:[[0,79,.45],[.5,81,.4],[1,79,.55],[2,74,.45],[2.5,77,.4],[3.5,79,.42]]},
 {bass:48,chord:[60,64,67],notes:[[0,76,.5],[.75,74,.38],[1.5,72,.8],[2.75,76,.32],[3.25,72,.65]]}
];
function pluck(note,at,dur,volume,kind='bell'){
 const ac=oceanAudio;
 if(!ac||!musicBus)return;
 const freq=440*Math.pow(2,(note-69)/12);
 const envelope=ac.createGain(),tone=ac.createOscillator();
 tone.type=kind==='bass'?'triangle':'sine';tone.frequency.value=freq;
 envelope.gain.setValueAtTime(.0001,at);
 envelope.gain.exponentialRampToValueAtTime(volume,at+.012);
 envelope.gain.exponentialRampToValueAtTime(.0001,at+dur);
 tone.connect(envelope).connect(musicBus);tone.start(at);tone.stop(at+dur+.018);
 if(kind==='bell'){
  const harmonic=ac.createOscillator(),glint=ac.createGain();harmonic.type='sine';harmonic.frequency.value=freq*2.01;
  glint.gain.setValueAtTime(volume*.18,at);glint.gain.exponentialRampToValueAtTime(.0001,at+Math.min(dur,.16));
  harmonic.connect(glint).connect(musicBus);harmonic.start(at);harmonic.stop(at+Math.min(dur,.16)+.015);
 }
}
function musicTick(){
 if(!oceanEnabled||!oceanAudio||oceanAudio.state!=='running')return;
 const now=oceanAudio.currentTime;
 if(nextBeat<now-.30)nextBeat=now+.06;
 while(nextBeat<now+.20){
  const bar=oceanSong[Math.floor(musicStep/16)%oceanSong.length],beat=(musicStep%16)/4;
  for(const [when,note,dur] of bar.notes)if(when===beat)pluck(note,nextBeat,beatLength*dur+.06,.096);
  if(beat===0||beat===2)pluck(bar.bass+(beat===2?7:0),nextBeat,beatLength*.67,.054,'bass');
  if(beat===1||beat===3)bar.chord.forEach((note,i)=>pluck(note,nextBeat+i*.023,beatLength*.46,.026,'bell'));
  musicStep=(musicStep+1)%(oceanSong.length*16);nextBeat+=beatLength/4;
 }
}
function startMusic(){
 clearInterval(musicTimer);
 nextBeat=oceanAudio.currentTime+.06;
 musicTick();musicTimer=setInterval(musicTick,55);
}
function scheduleBubbles(){
 clearTimeout(oceanTimer);
 if(!oceanEnabled)return;
 oceanTimer=setTimeout(()=>{oceanPip(300+Math.random()*220,.28+Math.random()*.18);scheduleBubbles();},2300+Math.random()*4200);
}
function stopAudioTimers(){clearTimeout(oceanTimer);clearInterval(musicTimer);oceanTimer=null;musicTimer=null;}
function updateSoundControl(){
 if(!soundToggle)return;
 soundToggle.setAttribute('aria-pressed',String(oceanEnabled));
 soundToggle.setAttribute('aria-label',oceanEnabled?'Silenciar música del océano':'Activar música del océano');
 soundToggle.querySelector('.sound-toggle-label').textContent=oceanEnabled?'Silenciar música':'Activar música';
}
soundToggle?.addEventListener('click',async()=>{
 const revision=++soundRevision;
 try{
  if(!oceanAudio)initializeOcean();
  oceanEnabled=!oceanEnabled;updateSoundControl();
  if(oceanEnabled){await oceanAudio.resume();if(revision!==soundRevision||!oceanEnabled)return;oceanMaster.gain.setTargetAtTime(.72,oceanAudio.currentTime,.12);startMusic();scheduleBubbles();}
  else{stopAudioTimers();oceanMaster.gain.setTargetAtTime(0,oceanAudio.currentTime,.10);}
 }catch(error){if(revision===soundRevision){oceanEnabled=false;stopAudioTimers();soundToggle.title='El navegador no permite reproducir sonido en este momento';}}
 updateSoundControl();
});
document.addEventListener('visibilitychange',async()=>{
 if(!oceanAudio)return;
 if(document.hidden){stopAudioTimers();try{await oceanAudio.suspend();}catch{}}
 else if(oceanEnabled){try{await oceanAudio.resume();if(oceanEnabled){startMusic();scheduleBubbles();}}catch{}}
});
