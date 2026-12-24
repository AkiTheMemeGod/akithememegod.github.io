const $=id=>document.getElementById(id);
const projects=[
{name:'RelayMail',type:'Infrastructure',desc:'High-performance SMTP routing service designed around parallel mail delivery, webhook events and dispatch queues. Built as a drop-in alternative to traditional mailing engines.',tags:['Python','Flask','SQLAlchemy','SMTP'],url:'https://relaymail.pythonanywhere.com',flow:['Application','RelayMail','SMTP delivery'],color:'#dbddd3'},
{name:'AnarchKey',type:'Security',desc:'Credentials vault and API key controller for storing and managing developer secrets, with encryption and key management.',tags:['Node.js','Express.js','MongoDB','Redis','RelayMail'],url:'https://anarchkey.vercel.app',flow:['Client SDK','Secrets vault','Key storage'],color:'#d0d9d1'},
{name:'MindVault',type:'AI platform',desc:'Local LLM knowledge synthesizer that indexes documents, processes context and constructs interactive learning node trees through local Ollama deployments.',tags:['Node.js','MongoDB','Ollama','Express.js'],url:'https://github.com/AkiTheMemeGod/MindVault',flow:['Documents','Local LLM','Knowledge tree'],color:'#d9d5df'},
{name:'ProtoBase',type:'DevTools',desc:'Declarative database schema designer and mocking server. Provisions sandboxed SQLite schemas, generates mock JSON models and builds REST endpoints with OpenAPI synchronization.',tags:['Python','Flask','SQL','JavaScript','Tailwind'],url:'https://protobase.pythonanywhere.com',flow:['Schema','SQLite sandbox','REST API'],color:'#dbe0cf'},
{name:'AnarchVault',type:'Security',desc:'A personal document vault for organizing files with tags and favorites, built with a MERN stack and containerized deployment.',tags:['MongoDB','Express','React','Node.js','Docker'],url:'https://bytheseus.me',flow:['Documents','Vault API','MongoDB'],color:'#d7d8d6'}
];
const labs=[
{name:'KnowItAll',type:'Local AI',desc:'Multimodal semantic search experiment using OpenCLIP, Qdrant and FastAPI.',tags:['OpenCLIP','Qdrant','FastAPI'],url:'https://github.com/AkiTheMemeGod',flow:['Files','Embeddings','Search']},
{name:'Tach',type:'Mobile concept',desc:'An Android motorcycle dashboard concept with GPS speed, odometer, trip tracking and mileage calculations.',tags:['Flutter','Android'],url:'https://github.com/AkiTheMemeGod',flow:['GPS','Trip logger','Dashboard']},
{name:'Entangled',type:'Mobile',desc:'A Flutter and Firebase real-time chat application.',tags:['Flutter','Firebase'],url:'https://getentangled.bytheseus.me',flow:['Client','Firebase','Client']},
{name:'tinyGPT',type:'Machine learning experiment',desc:'A compact GPT architecture experiment implemented in PyTorch.',tags:['Python','PyTorch'],url:'https://github.com/AkiTheMemeGod',flow:['Tokens','Transformer','Prediction']}
];
let current=0;
const diagram=p=>p.flow.map(x=>'<span class="node">'+x+'</span>').join('<span class="connector">→</span>');
const projectHooks=['Deliver messages without losing the thread.','Keep credentials out of your source code.','Turn local documents into useful knowledge.','Go from a schema to a mock API.','Make personal documents easier to find.'];
function selectProject(index){
 current=index;const p=projects[index];
 document.querySelectorAll('.project-row').forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',i===index)});
 $('project-type').textContent=p.type;$('project-title').textContent=p.name;
 $('project-hook').textContent=projectHooks[index];$('project-desc').textContent=p.desc;
 $('project-tags').textContent=p.tags.join(' / ');$('project-live').href=p.url;
 $('project-live').textContent=p.url==='https://bytheseus.me'?'Visit project archive':'Visit project';
 $('film-count').textContent=String(index+1).padStart(2,'0')+'/'+String(projects.length).padStart(2,'0');
 $('prev-project').disabled=index===0;$('next-project').disabled=index===projects.length-1;
 renderProjectDemo(index,$('project-visual'));
}
$('prev-project').onclick=()=>{if(current>0)selectProject(current-1)};
$('next-project').onclick=()=>{if(current<projects.length-1)selectProject(current+1)};
projects.forEach((p,i)=>{const b=document.createElement('button');b.className='project-row';b.innerHTML='<span class="number">'+String(i+1).padStart(2,'0')+'</span><strong>'+p.name+'</strong><small>'+p.type+'</small>';b.addEventListener('click',()=>selectProject(i));$('project-list').append(b)});
selectProject(0);
function openProject(p){$('modal-type').textContent=p.type;$('modal-title').textContent=p.name;$('modal-desc').textContent=p.desc;$('modal-stack').textContent=p.tags.join(' / ');$('modal-diagram').textContent=p.flow.join('  →  ');$('modal-link').href=p.url;$('modal-link').textContent=p.url.endsWith('AkiTheMemeGod')?'Explore GitHub profile':p.url==='https://bytheseus.me'?'Open project archive':'Open project';$('project-dialog').showModal()}
$('open-project').onclick=$('details-link').onclick=()=>openProject(projects[current]);
labs.forEach(p=>{const b=document.createElement('button');b.className='lab-item';b.innerHTML='<div><strong>'+p.name+'</strong><span>'+p.type+'</span></div><span>+</span>';b.onclick=()=>openProject(p);$('lab-list').append(b)});
const skillGroups={'Languages':['Python','JavaScript','TypeScript','C','SQL','Bash'],'Infrastructure':['Linux','Docker','Kubernetes','Git','Raspberry Pi'],'Backend':['Node.js','Express.js','FastAPI','Flask'],'Data':['MongoDB','Redis','PostgreSQL','SQLite'],'AI & intelligence':['Ollama','MCP Servers','OpenCLIP','Qdrant'],'Frontend':['React','Tailwind CSS','Flutter']};
function setSkill(i){[...$('skill-tabs').children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});$('skill-content').innerHTML=Object.values(skillGroups)[i].map(s=>'<span>'+s+'</span>').join('')}
Object.keys(skillGroups).forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('role','tab');b.onclick=()=>setSkill(i);b.onkeydown=e=>{if(['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const j=(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+Object.keys(skillGroups).length)%Object.keys(skillGroups).length;setSkill(j);$('skill-tabs').children[j].focus()}};$('skill-tabs').appendChild(b)});setSkill(0);
const dossierTabs=[...document.querySelectorAll('.dossier-tabs [role=tab]')];
function setDossier(tabId){dossierTabs.forEach(t=>{const selected=t.id===tabId;t.setAttribute('aria-selected',selected);t.tabIndex=selected?0:-1;$(t.getAttribute('aria-controls')).hidden=!selected;});}
dossierTabs.forEach((t,i)=>{t.onclick=()=>setDossier(t.id);t.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const j=(i+(e.key==='ArrowRight'?1:-1)+dossierTabs.length)%dossierTabs.length;setDossier(dossierTabs[j].id);dossierTabs[j].focus();}}});
setDossier('bio-tab');
if(location.hash==='#experience'){setDossier('record-tab');requestAnimationFrame(()=>$('about').scrollIntoView());}
if(location.hash==='#tech-panel'){setDossier('tech-tab');requestAnimationFrame(()=>$('about').scrollIntoView());}

const palette=$('palette'), search=$('search');let resultIndex=0,filtered=[];
const commands=[['Home','Section','#home'],['Selected works','Section','#work'],['About','Section','#about'],['Technical toolkit','Section','#tech-panel'],['Experience','Section','#experience'],['The Lab','Section','#lab'],['Contact','Section','#contact'],['GitHub','External','https://github.com/AkiTheMemeGod'],['LinkedIn','External','https://www.linkedin.com/in/akash-k19052022/'],['Résumé','PDF','https://akashcodes.run.place/resume.pdf'],...projects.concat(labs).map(p=>[p.name,'Project',p])];
function renderResults(){let q=search.value.toLowerCase().trim();filtered=commands.filter(c=>(c[0]+' '+c[1]).toLowerCase().includes(q));resultIndex=0;$('results').replaceChildren();if(!filtered.length){$('results').textContent='No matching items.';return}filtered.forEach((c,i)=>{const b=document.createElement('button');b.className='result'+(i===0?' selected':'');b.innerHTML='<span>'+c[0]+'</span><small>'+c[1]+'</small>';b.onclick=()=>runCommand(c);b.onmousemove=()=>highlight(i);$('results').append(b)})}
function highlight(i){resultIndex=i;[...$('results').children].forEach((b,j)=>b.classList.toggle('selected',i===j))}
function runCommand(c){palette.close();if(typeof c[2]==='object'){openProject(c[2]);return}if(c[2].startsWith('#')){if(c[2]==='#experience'||c[2]==='#tech-panel'||c[2]==='#about'){setDossier(c[2]==='#experience'?'record-tab':c[2]==='#tech-panel'?'tech-tab':'bio-tab');$('about').scrollIntoView({behavior:'smooth'})}else document.querySelector(c[2]).scrollIntoView({behavior:'smooth'});history.replaceState(null,'',c[2])}else window.open(c[2],'_blank','noopener')}
function openPalette(){if(palette.open){palette.close();return}if($('project-dialog').open)$('project-dialog').close();search.value='';renderResults();palette.showModal();search.focus()}
$('command').onclick=openPalette;search.oninput=renderResults;document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette();return}if(!palette.open)return;if(['ArrowDown','ArrowUp'].includes(e.key)&&filtered.length){e.preventDefault();highlight((resultIndex+(e.key==='ArrowDown'?1:-1)+filtered.length)%filtered.length);$('results').children[resultIndex].scrollIntoView({block:'nearest'})}if(e.key==='Enter'&&filtered.length&&document.activeElement===search){e.preventDefault();runCommand(filtered[resultIndex])}});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})});
$('copy-email').onclick=async()=>{try{await navigator.clipboard.writeText('k.akashkumar@gmail.com');$('copy-email').textContent='Copied';setTimeout(()=>$('copy-email').textContent='Copy',1800)}catch(e){$('copy-email').textContent='Select the email to copy'}};
document.documentElement.classList.add('js');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');observer.unobserve(x.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));document.querySelectorAll('.chapter-rail a').forEach(a=>a.classList.toggle('selected',a.hash==='#'+e.target.id))}}),{rootMargin:'-25% 0px -55% 0px'});document.querySelectorAll('main>section,footer').forEach(s=>navObserver.observe(s))}else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));
if(!reduce){let scheduled=false;window.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{const y=Math.min(window.scrollY,window.innerHeight);document.querySelector('.hero').style.setProperty('--name-y',-y*.21+'px');document.querySelector('.hero').style.setProperty('--photo-y',y*.12+'px');scheduled=false})},{passive:true})}
