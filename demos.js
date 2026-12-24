/* Small browser-only illustrations of project functionality. All records are fictional. */
(function(){
 const templates=[
   ['Welcome','Welcome to the platform','Thanks for joining. Your account is ready.'],
   ['Receipt','Your receipt','Your demo order has been received.'],
   ['Password reset','Reset your password','Use the requested reset link.']
 ];
 const kb=[
  {title:'Local models',type:'notes.md',text:'Ollama runs language models locally. Documents can be processed without a remote model API.'},
  {title:'Context retrieval',type:'architecture.md',text:'Document text is indexed and relevant passages are retrieved to supply context to a language model.'},
  {title:'Learning maps',type:'design.md',text:'A knowledge tree groups related document concepts into linked topics for exploration.'},
  {title:'Document indexing',type:'notes.md',text:'Documents are split into smaller chunks, enriched with metadata and added to an index.'}
 ];
 const documents=[
  {name:'Identity notes.pdf',type:'Personal',date:'12 Dec',favorite:true},
  {name:'Architecture.pdf',type:'Work',date:'18 Dec',favorite:false},
  {name:'Certification.pdf',type:'Personal',date:'20 Dec',favorite:false},
  {name:'Project brief.pdf',type:'Work',date:'22 Dec',favorite:true}
 ];
 const fields=[['id','integer',1],['name','string','Akash'],['email','string','demo@example.com'],['active','boolean',true],['role','string','developer']];
 const keys=[{name:'RELAYMAIL_API_KEY',value:'demo_relay_7x1p'},{name:'DATABASE_TOKEN',value:'demo_db_3m4q'},{name:'APP_SECRET',value:'demo_app_8c2z'}];
 function el(root,selector){return root.querySelector(selector)}
 function frame(root,title,body){root.innerHTML='<div class="demo-top"><div class="demo-mark"><span aria-hidden="true"></span>'+title+'</div><span class="demo-label">LOCAL DEMO</span></div><div class="demo-body">'+body+'</div>';root.className='demo-shell';}
 function relay(root){
  frame(root,'RelayMail','<div class="demo-headline"><h4>Compose a test message</h4><span class="demo-note">Sample data · no email sent</span></div><div class="demo-form"><label for="mail-template">Template</label><select id="mail-template">'+templates.map((t,i)=>'<option value="'+i+'">'+t[0]+'</option>').join('')+'</select><div class="mail-preview"><span class="demo-note">TO</span><span>demo@example.com</span><span class="demo-note">SUBJECT</span><strong id="mail-subject"></strong><p id="mail-body"></p></div><button class="demo-primary" id="send-demo">Simulate dispatch</button></div><div class="demo-output" aria-live="polite" id="mail-status"><span class="output-dot"></span>Ready to simulate</div>');
  const update=()=>{const t=templates[Number(el(root,'#mail-template').value)];el(root,'#mail-subject').textContent=t[1];el(root,'#mail-body').textContent=t[2];el(root,'#mail-status').innerHTML='<span class="output-dot"></span>Ready to simulate';};
  update();el(root,'#mail-template').onchange=update;
  el(root,'#send-demo').onclick=()=>{el(root,'#mail-status').innerHTML='<span class="output-dot success"></span><span>Simulated dispatch complete<br><small>Accepted · queued · delivered (local)</small></span>'};
 }
 function vaultKeys(root){
  frame(root,'AnarchKey','<div class="demo-headline"><h4>Project secrets</h4><span class="demo-note">Dummy tokens only</span></div><div id="key-list" class="key-list"></div><div class="demo-output" id="key-status" aria-live="polite"><span class="output-dot"></span>All values are fictional</div>');
  const list=el(root,'#key-list');keys.forEach((k,i)=>{const row=document.createElement('div');row.className='key-row';row.innerHTML='<div><strong>'+k.name+'</strong><code class="key-value">••••••••••••</code></div><button class="demo-secondary" aria-label="Reveal '+k.name+'">Reveal</button>';let visible=false;row.querySelector('button').onclick=()=>{visible=!visible;row.querySelector('code').textContent=visible?k.value:'••••••••••••';row.querySelector('button').textContent=visible?'Hide':'Reveal';row.querySelector('button').setAttribute('aria-label',(visible?'Hide ':'Reveal ')+k.name);el(root,'#key-status').textContent=visible?'Showing a fictional example token':'Example token concealed'};list.appendChild(row);});
 }
 function mind(root){
  frame(root,'MindVault','<div class="demo-headline"><h4>Search your knowledge</h4><span class="demo-note">Sample local documents</span></div><label class="input-caption" for="kb-query">Find a topic</label><input id="kb-query" class="demo-input" placeholder="Try “Ollama” or “document”" type="search" value="local"><div id="kb-results" class="kb-results" aria-live="polite"></div>');
  const q=el(root,'#kb-query'),results=el(root,'#kb-results');
  const update=()=>{const words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);const filtered=kb.filter(k=>words.every(w=>(k.title+' '+k.text+' '+k.type).toLowerCase().includes(w)));results.replaceChildren();const info=document.createElement('div');info.className='demo-note';info.textContent=filtered.length+' matching document'+(filtered.length===1?'':'s');results.appendChild(info);filtered.forEach(k=>{const item=document.createElement('article');item.className='kb-result';const t=document.createElement('strong');t.textContent=k.title;const d=document.createElement('p');d.textContent=k.text;const tag=document.createElement('span');tag.className='demo-note';tag.textContent=k.type;item.append(t,d,tag);results.appendChild(item)});if(!filtered.length){const p=document.createElement('p');p.className='demo-note';p.textContent='No matching sample documents. Try “index” or “local”.';results.appendChild(p)}};
  q.oninput=update;update();
 }
 function proto(root){
  frame(root,'ProtoBase','<div class="demo-headline"><h4>Build a mock response</h4><span class="demo-note">Choose fields to generate JSON</span></div><div class="schema-endpoint"><span>GET</span><code>/api/users/1</code></div><div class="schema-split"><div class="field-list">'+fields.map((f,i)=>'<label><input type="checkbox" data-field="'+i+'" '+(i<3?'checked':'')+'><span>'+f[0]+'<small>'+f[1]+'</small></span></label>').join('')+'</div><pre class="json-preview" id="json-preview" aria-live="polite"></pre></div><button class="demo-secondary" id="copy-json">Copy response</button>');
  const update=()=>{const val={};root.querySelectorAll('[data-field]').forEach(b=>{if(b.checked){const f=fields[Number(b.dataset.field)];val[f[0]]=f[2]}});el(root,'#json-preview').textContent=JSON.stringify(val,null,2);el(root,'#copy-json').textContent='Copy response'};
  root.querySelectorAll('[data-field]').forEach(b=>b.onchange=update);update();
  el(root,'#copy-json').onclick=async()=>{try{await navigator.clipboard.writeText(el(root,'#json-preview').textContent);el(root,'#copy-json').textContent='Copied'}catch{el(root,'#copy-json').textContent='Select JSON to copy'}};
 }
 function docs(root){
  let items=documents.map(d=>({...d}));let filter='All';
  frame(root,'AnarchVault','<div class="demo-headline"><h4>Document library</h4><span class="demo-note">Sample documents</span></div><div class="vault-filters" role="group" aria-label="Filter documents"><button data-filter="All" aria-pressed="true">All</button><button data-filter="Personal" aria-pressed="false">Personal</button><button data-filter="Work" aria-pressed="false">Work</button><button data-filter="Favorites" aria-pressed="false">Favorites</button></div><div class="doc-list" id="doc-list" aria-live="polite"></div>');
  const render=()=>{root.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));const target=el(root,'#doc-list');target.replaceChildren();items.filter(d=>filter==='All'||(filter==='Favorites'?d.favorite:d.type===filter)).forEach(d=>{const row=document.createElement('div');row.className='doc-row';row.innerHTML='<span class="file-icon" aria-hidden="true">PDF</span><div><strong>'+d.name+'</strong><small>'+d.type+' · '+d.date+'</small></div><button class="fav-button" aria-label="'+(d.favorite?'Remove from':'Add to')+' favorites: '+d.name+'" aria-pressed="'+d.favorite+'">'+(d.favorite?'★':'☆')+'</button>';row.querySelector('button').onclick=()=>{d.favorite=!d.favorite;render()};target.appendChild(row)});if(!target.children.length)target.textContent='No sample documents in this filter.'};
  root.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});render();
 }
 window.renderProjectDemo=(index,root)=>[relay,vaultKeys,mind,proto,docs][index](root);
})();
