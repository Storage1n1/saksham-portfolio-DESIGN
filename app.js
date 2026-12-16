const $=s=>document.querySelector(s), main=$('main'), art=d=>'assets/'+d.id+'.webp', num=i=>String(i).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prints=collection.filter(d=>!d.study), looks=prints.slice(0,5), products={tee:'T-shirt',shirt:'Camp shirt',tote:'Tote bag',pillow:'Cushion'};
const palette=d=>'<span class="palette">'+d.colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>';
const arrow=(c='')=>'<span class="arrow '+c+'" aria-hidden="true"></span>';
let cover=0,cloth,filter='All',query='',limit=12,product='tee',current=prints[0],scale=100,stamp=0,timer;
const footer=()=>'<footer><a href="#home">© '+new Date().getFullYear()+' '+esc(profile.name)+'</a><a href="#about">About</a><button data-contact>Get in touch '+arrow('ne')+'</button><a href="#home">Back to top ↑</a></footer>';
const productURL=(d,key)=>'#mockups/'+d.id+'/'+key;
function notice(msg){$('#notice').textContent=msg;$('#notice').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#notice').classList.remove('show'),2000)}
function home(){
  main.innerHTML=`<section class="cover" id="home">
  <div class="silk"><canvas aria-label="Animated drape of the featured print"></canvas></div>
  <div class="intro"><small><i></i>${esc(profile.role)}</small>
  <h1>${esc(profile.name.split(' ')[0])}<br><em>${esc(profile.name.split(' ').slice(1).join(' '))}</em></h1>
  <a class="pill" href="#work">Explore work ${arrow('down')}</a></div>
  <div class="deck">
   <div class="advance"><button aria-label="Previous featured print" class="circle" id="previous">${arrow('back')}</button>
   <button aria-label="Next featured print" class="circle" id="next">${arrow()}</button></div>
   <div class="counter"><span id="order"></span><div><i></i></div> ${num(looks.length)}</div>
   <a id="caption" aria-live="polite"></a>
   <button id="pause" class="circle"></button>
  </div></section>
  <section id="work" class="page"><div class="sectionhead"><h2>Selected <em>work</em><sup>(${num(collection.length)})</sup></h2>
  <label class="search"><span></span><input type="search" aria-label="Search designs" placeholder="Search prints" value="${esc(query)}"></label></div>
  <div class="filters">${['All',...new Set(collection.map(d=>d.category))].map(c=>`<button aria-pressed="${c===filter}">${esc(c)}</button>`).join('')}</div>
  <div class="cards"></div><button class="outline" id="more">Show more +</button></section>
  <section id="applied" class="page"><div class="sectionhead"><h2>Prints <em>in use</em></h2><a href="#mockups">Explore mockups ${arrow('ne')}</a></div>
  <div class="applications">${Object.entries(products).map(([key,title],i)=>`<a href="${productURL(prints[[0,1,5,3][i]]||prints[0],key)}"><div id="item-${key}"></div><span>${title} ${arrow('ne')}</span></a>`).join('')}</div></section>
  ${footer()}`;
  cloth=fabric($('canvas'),art(looks[cover]));
  $('#next').onclick=()=>slide(1);$('#previous').onclick=()=>slide(-1);
  function motion(){let p=$('#pause');p.innerHTML=cloth.playing?'<span class="pause"></span>':'<span class="play"></span>';p.title=cloth.playing?'Pause motion':'Play motion';p.setAttribute('aria-label',p.title)}
  $('#pause').onclick=()=>{cloth.toggle();motion()};motion();slide(0);
  let start;
  $('.silk').ontouchstart=e=>start=e.touches[0].clientX;
  $('.silk').ontouchend=e=>{let delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>55)slide(delta<0?1:-1)};
  $('.filters').onclick=e=>{if(!e.target.matches('button'))return;filter=e.target.textContent;limit=12;document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));grid()};
  $('.search input').oninput=e=>{query=e.target.value;limit=12;grid()};
  $('#more').onclick=()=>{limit+=24;grid()};grid();
  let io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){
    io.disconnect();Object.keys(products).forEach((key,i)=>{let box=$('#item-'+key);if(!box)return;let d=prints[[0,1,5,3][i]]||prints[0];box.style.setProperty('--ground',d.colors[0]);mock(box,d,key,100)})
  }},{rootMargin:'320px'});io.observe($('#applied'));
}
function slide(step){
  cover=(cover+step+looks.length)%looks.length;let d=looks[cover];
  if(step)cloth.load(art(d));
  $('#order').textContent=num(cover+1);
  $('.counter i').style.width=(cover+1)/looks.length*100+'%';
  $('#caption').href='#print/'+d.id;$('#caption').innerHTML=esc(d.title)+arrow('ne');
  $('.cover').style.setProperty('--wash',d.colors[0]);
  $('.silk canvas').setAttribute('aria-label',d.title+' draped in three dimensions');
}
function grid(){
  let list=collection.filter(d=>(filter==='All'||d.category===filter)&&[d.title,d.category,d.note,d.id].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  $('.cards').innerHTML=list.slice(0,limit).map(d=>`<a class="card" href="#print/${d.id}"><div style="--ground:${d.colors[0]}"><img loading="lazy" src="${art(d)}" alt="${esc(d.title)} print" class="${d.id}"></div>
  <section><div><h3>${esc(d.title)}</h3><span>${esc(d.category)}${d.study?' · Archive study':''}</span></div>${palette(d)}</section></a>`).join('')||'<p>No prints found. <button id="reset">Clear filters</button></p>';
  $('#more').hidden=list.length<=limit;
  if($('#reset'))$('#reset').onclick=()=>{$('.search input').value=query='';$('.filters button').click()}
}
function detail(d){
  let i=collection.indexOf(d),next=collection[(i+1)%collection.length],prev=collection[(i+collection.length-1)%collection.length];
  main.innerHTML=`<article class="detail page" style="--ground:${d.colors[0]}">
  <div class="crumb"><a href="#work">${arrow('back')} All prints</a><span>${num(i+1)} / ${num(collection.length)}</span></div>
  <div class="spread">
  <button class="sample" aria-label="Enlarge ${esc(d.title)}"><img class="${d.id}" src="${art(d)}" alt="${esc(d.title)} artwork"><span>＋</span></button>
  <div class="text"><small>${esc(d.category)} · ${d.study?'Archive study':'Selected print'}</small><h2>${esc(d.title)}</h2><p>${esc(d.note)}</p>
  <div class="swatches">${d.colors.map((c,i)=>`<button data-color="${c}" aria-label="Copy ${c}${i===0?', base colour':''}"><i style="background:${c}"></i><span>${c}</span></button>`).join('')}</div>
  <div class="key"><span>Base colour</span><span>Click to copy HEX</span></div>
  ${d.study?'<p class="fine">Archive preview from a design sheet.</p><button data-contact class="pill">Enquire about this print '+arrow('ne')+'</button>':'<a href="'+productURL(d,'tee')+'" class="pill">View on products '+arrow('ne')+'</a>'}</div></div>
  <div class="crumb"><a href="#print/${prev.id}">${arrow('back')} ${esc(prev.title)}</a><a href="#print/${next.id}">${esc(next.title)} ${arrow()}</a></div></article>${footer()}`;
  $('.sample').onclick=()=>enlarge(art(d),d.title);
  document.querySelectorAll('[data-color]').forEach(b=>b.onclick=async()=>{
    try{await navigator.clipboard.writeText(b.dataset.color);notice(b.dataset.color+' copied')}catch{let r=document.createRange();r.selectNodeContents(b.querySelector('span'));getSelection().removeAllRanges();getSelection().addRange(r);notice('Colour selected · press Ctrl or ⌘ + C')}
  })
}
function enlarge(src,alt){
  let view=$('#viewer'),im=$('#viewer img'),input=$('#viewer input');
  im.src=src;im.alt=alt;input.value=1;im.style.transform='none';view.showModal();
  input.oninput=()=>im.style.transform='scale('+input.value+')';
  im.onpointermove=e=>{let r=view.getBoundingClientRect();im.style.transformOrigin=((e.clientX-r.left)/r.width)*100+'% '+((e.clientY-r.top)/r.height)*100+'%'};
  im.onclick=()=>{input.value=input.value>1?1:2;input.oninput()}
}
const cache=new Map();
function bitmap(src){
  if(!cache.has(src)&&cache.size>=9)cache.delete(cache.keys().next().value);
  if(!cache.has(src))cache.set(src,new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src}));
  return cache.get(src)
}
async function mock(box,d,key,zoom){
  const ticket=++stamp;box.dataset.ticket=ticket;
  let [model,design]=await Promise.all([bitmap('assets/'+key+'.png'),bitmap(d.id==='indigo'?'assets/repeat.webp':art(d))]);
  if(box.dataset.ticket!=ticket)return;
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),w=c.width=model.width,h=c.height=model.height;
  c.setAttribute('role','img');c.setAttribute('aria-label',d.title+' on a '+products[key]);
  ctx.drawImage(model,0,0);let rgb=ctx.getImageData(0,0,w,h),p=rgb.data;
  let tw=Math.round(Math.min(1320,design.width)),th=Math.round(tw*design.height/design.width);
  let tex=document.createElement('canvas');tex.width=tw;tex.height=th;
  let t=tex.getContext('2d',{willReadFrequently:true});t.drawImage(design,0,0,tw,th);
  // Local files can still use blend compositing in browsers with stricter file origins.
  let src=t.getImageData(0,0,tw,th).data;
  const z=zoom/100,sz=(d.id==='indigo'?tw/(w*.72):Math.min(tw/w,th/h))/z;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const n=(x+w*y)*4;if(!p[n+3])continue;
    let lum=p[n]/239,dx=x/w-.5,dy=y/h-.5;
    let fold=(lum-.92)*19;
    let u=tw*.5+sz*(dx*w+fold+dx*dx*dx*115+5*Math.sin(y/72));
    let v=th*.5+sz*(dy*h+fold*.58+Math.sin(dx*6)*4+dy*dy*dy*80);
    if(d.id==='indigo'){u=(u%tw+tw)%tw;v=(v%th+th)%th}
    else{u=tw-Math.abs((u+tw*4)%(tw*2)-tw);v=th-Math.abs((v+th*4)%(th*2)-th)}
    let q=(Math.min(tw-1,u|0)+Math.min(th-1,v|0)*tw)*4;
    for(let j=0;j<3;j++)p[n+j]=src[q+j]*lum**1.9+Math.max(0,lum-.895)*86;
  }
  ctx.putImageData(rgb,0,0);box.replaceChildren(c);return c
}
function studio(d,key){
  current=d;product=key;
  main.innerHTML=`<div class="studio page" style="--ground:${d.colors[0]}"><div class="crumb"><a href="#print/${d.id}">${arrow('back')} View print</a><span>PRODUCT MOCKUPS</span></div>
    <div class="spread"><div class="stage"></div><section class="text">
    <small>Mockup studio</small><h2>${esc(d.title)}</h2>
    <div class="choices">${Object.entries(products).map(([id,label])=>`<a aria-current="${id===key}" href="${productURL(d,id)}">${label}</a>`).join('')}</div>
    <div class="tiles">${prints.map(a=>`<a href="${productURL(a,key)}" aria-current="${a===d}" title="${esc(a.title)}"><img loading="lazy" alt="${esc(a.title)}" src="${art(a)}"></a>`).join('')}</div>
    <label class="scale">Print scale <output>${scale}%</output><input type="range" min="55" max="200" value="${scale}" step="5"></label>
    <button id="save" class="pill">Save mockup ${arrow('down')}</button><p class="fine">Concept preview · ${d.id==='indigo'?'Repeat print':'Mirrored panel fill'}</p>
    </section></div></div>${footer()}`;
  let box=$('.stage'),render;
  const update=()=>{render=mock(box,d,key,scale)};
  update();$('.scale input').oninput=e=>{scale=+e.target.value;$('output').textContent=scale+'%';update()};
  $('#save').onclick=async()=>{let c=await render;if(!c)return;let a=document.createElement('a');a.download=d.id+'-'+key+'.png';a.href=c.toDataURL();a.click()}
}
function about(){
  main.innerHTML=`<section class="about">
   <div class="bio"><h1>Hello,</h1><h2>I’m ${esc(profile.name)}</h2><p>${esc(profile.bio)}</p>
   <div class="stats"><span><b>${num(collection.length)}</b>Selected prints</span><span><b>${num(new Set(collection.map(a=>a.category)).size)}</b>Collections</span><span><b>04</b>Applications</span></div>
   <button data-contact class="pill">Get in touch ${arrow('ne')}</button></div>
   <svg class="portrait" viewBox="0 0 390 540" role="img" aria-label="Portrait of Saksham Swami"><defs><clipPath id="cut"><path d="M18 540L31 479 40 436 44 416 54 360 61 315 67 285 64 272 78 260 88 226 103 204 114 201 110 188 116 184Q90 189 88 173L89 166 85 162 89 157 83 154 85 144 Q72 140 80 131L85 125Q68 104 77 100L84 100 84 88 91 77 89 70 83 74 85 63 80 65 86 57 81 53 89 52 82 46 100 47 95 40 103 43 111 38 119 40 129 31 129 36 144 27 151 29 160 19 161 25 170 20 170 26 183 19 180 25 190 22 186 30 202 27 194 32 206 38 202 40Q220 63 210 106L210 151 228 149 238 173Q293 194 308 226L329 272 332 314 341 331 344 382 353 412 362 469 367 514 370 540Z"/></clipPath></defs><image href="assets/saksham.webp" width="600" height="800" x="-186" y="-260" clip-path="url(#cut)"/></svg>
   </section>${profile.experience.length?'<section class="experience page"><h2>Experience</h2>'+profile.experience.map(x=>'<p>'+esc(x.dates)+' · '+esc(x.role)+' · '+esc(x.studio)+'</p>').join('')+'</section>':''}${footer()}`
}
function route(){
  const [path,id,key]=location.hash.slice(1).split('/'),d=collection.find(a=>a.id===id);
  document.querySelectorAll('dialog[open]').forEach(e=>e.close());
  if(!['work','home',''].includes(path)&&cloth){cloth.destroy();cloth=null}
  let title='';
  if(path==='print'&&d){detail(d);title=d.title}
  else if(path==='mockups'){studio(d&&!d.study?d:current,Object.hasOwn(products,key)?key:product);title='Mockups'}
  else if(path==='about'){about();title='About'}
  else if(!$('#home'))home();
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+(path==='print'?'work':path)));
  document.title=(title?title+' · ':'')+profile.name+' — '+profile.role;
  if(path==='work')$('#work').scrollIntoView();else scrollTo(0,0)
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-contact]')){
    $('#links').innerHTML=(profile.email?'<a class="pill" href="mailto:'+esc(profile.email)+'">'+esc(profile.email)+arrow('ne')+'</a>':'')+'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+esc(profile.linkedin)+'">LinkedIn '+arrow('ne')+'</a>';
    $('#contact').showModal()
  }
  if(e.target.tagName==='DIALOG' && e.target===document.querySelector('dialog[open]')){let r=e.target.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)e.target.close()}
  const link=e.target.closest('a');if(link&&link.hash===location.hash&&location.hash&&link.origin===location.origin){e.preventDefault();route()}
});
addEventListener('keydown',e=>{if(!cloth||scrollY>innerHeight*.55||$('dialog[open]')||e.target.matches('input'))return;if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)});
history.scrollRestoration='manual';addEventListener('hashchange',route);route();