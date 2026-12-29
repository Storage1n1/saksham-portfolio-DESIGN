const $=s=>document.querySelector(s), main=$('main'), art=d=>resource(d.id+'.webp'), num=i=>String(i).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prints=collection.filter(d=>!d.study), looks=prints.slice(0,5), products={tee:'T-shirt',shirt:'Camp shirt',tote:'Tote bag',pillow:'Cushion'};
const palette=d=>'<span class="palette">'+d.colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>';
const arrow=(c='')=>'<span class="arrow '+c+'" aria-hidden="true"></span>';
let cover=0,cloth,filter='All',query='',limit=9,product='tee',current=prints[0],stamp=0,timer;
const emailUrl=design=>'mailto:'+profile.email+(design?'?subject='+encodeURIComponent('Print enquiry – '+design.title):'');
$('.contact').href=emailUrl();
$('.contact').title=profile.email;
const footer=()=>'<footer><a href="#home">© '+new Date().getFullYear()+' '+esc(profile.name)+'</a><a href="#about">About</a><a href="'+esc(emailUrl())+'">Get in touch '+arrow('ne')+'</a><a href="#home">Back to top ↑</a></footer>';
const productURL=(d,key)=>'#mockups/'+d.id+'/'+key;
function notice(msg){$('#notice').textContent=msg;$('#notice').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#notice').classList.remove('show'),2000)}
function home(){
  main.innerHTML=`<section class="cover" id="home">
  <div class="silk runway"><a class="swatch" aria-label="Open the flat print"><img alt=""></a></div>
  <div class="intro"><small><i></i>${esc(profile.role)}</small>
  <h1>${esc(profile.name.split(' ')[0])}<br><em>${esc(profile.name.split(' ').slice(1).join(' '))}</em></h1>
  <p class="coverline">Prints for clothing and interiors, from the first drawing to the production file.</p>
  <div class="coverlinks"><a class="pill" href="#process">See how I work ${arrow('down')}</a><a class="textlink" href="#gallery">All prints</a></div></div>
  <div class="deck">
   <div class="advance"><button aria-label="Previous featured print" class="circle" id="previous">${arrow('back')}</button>
   <button aria-label="Next featured print" class="circle" id="next">${arrow()}</button></div>
   <div class="counter"><span id="order"></span><div><i></i></div> ${num(looks.length)}</div>
   <a id="caption" aria-live="polite"></a>
   <button id="pause" class="circle"></button>
  </div></section>
  ${processSection()}
  ${craftSection()}
  <section id="concepts" class="page"><div class="sectionhead"><h2>Concept <em>projects</em></h2><a href="#projects">All projects ${arrow('ne')}</a></div>${projectCards(6)}</section>
  <section id="gallery" class="page"><div class="sectionhead"><h2>Selected <em>work</em><sup>(${num(collection.length)})</sup></h2>
  <label class="search"><span></span><input type="search" aria-label="Search designs" placeholder="Search prints" value="${esc(query)}"></label></div>
  <div class="filters">${['All',...new Set(collection.map(d=>d.category))].map(c=>`<button aria-pressed="${c===filter}">${esc(c)}</button>`).join('')}</div>
  <div class="cards"></div><button class="outline" id="more">Show more +</button></section>
  <section id="applied" class="page"><div class="sectionhead"><h2>Prints <em>in use</em></h2><a href="#mockups">Explore mockups ${arrow('ne')}</a></div>
  <div class="applications">${Object.entries(products).map(([key,title],i)=>`<a href="${productURL(prints[[0,1,5,3][i]]||prints[0],key)}"><div id="item-${key}"></div><span>${title} ${arrow('ne')}</span></a>`).join('')}</div></section>
  ${productionSection()}
  ${footer()}`;
  bindProcess();bindCraft();
  // Cover = the featured prints worn by the models, changing every few seconds.
  let show;const tick=()=>{clearInterval(show);if(cloth.playing)show=setInterval(()=>slide(1),6000)};
  cloth={playing:!matchMedia('(prefers-reduced-motion: reduce)').matches,toggle(){this.playing=!this.playing;tick()},destroy(){clearInterval(show)}};
  $('#next').onclick=()=>{slide(1);tick()};$('#previous').onclick=()=>{slide(-1);tick()};
  function motion(){let p=$('#pause');p.innerHTML=cloth.playing?'<span class="pause"></span>':'<span class="play"></span>';p.title=cloth.playing?'Pause slideshow':'Play slideshow';p.setAttribute('aria-label',p.title)}
  coverCache.clear();$('#pause').onclick=()=>{cloth.toggle();motion()};motion();slide(0);tick();
  looks.forEach((d,i)=>{if(i)coverCache.set(i,onModel(d,coverLooks[i],$('.runway'),900,true))});
  let start;
  $('.silk').ontouchstart=e=>start=e.touches[0].clientX;
  $('.silk').ontouchend=e=>{let delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>55)slide(delta<0?1:-1)};
  $('.filters').onclick=e=>{if(!e.target.matches('button'))return;filter=e.target.textContent;limit=9;document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));grid()};
  $('.search input').oninput=e=>{query=e.target.value;limit=9;grid()};
  $('#more').onclick=()=>{limit+=24;grid()};grid();
  let io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){
    io.disconnect();Object.keys(products).forEach((key,i)=>{let box=$('#item-'+key);if(!box)return;let d=prints[[0,1,5,3][i]]||prints[0];box.style.setProperty('--ground',d.colors[0]);mock(box,d,key,100)})
  }},{rootMargin:'320px'});io.observe($('#applied'));
}
function slide(step){
  cover=(cover+step+looks.length)%looks.length;let d=looks[cover],key=coverLooks[cover],shown=cover;
  const stage=$('.runway');if(!stage)return;
  $('#order').textContent=num(cover+1);
  $('.counter i').style.width=(cover+1)/looks.length*100+'%';
  $('#caption').href='#print/'+d.id+'/'+key;$('#caption').innerHTML=esc(d.title)+' <span class="worn">· '+esc(modelNames[key])+'</span>'+arrow('ne');
  $('.cover').style.setProperty('--wash',d.colors[0]);
  $('.swatch').href='#print/'+d.id+'/'+key;$('.swatch img').src=art(d);$('.swatch img').className=d.id;
  if(!coverCache.has(cover))coverCache.set(cover,onModel(d,key,stage,900,true));
  coverCache.get(cover).then(c=>{
    if(!c){coverCache.delete(shown);return}
    if(cover!==shown||!stage.isConnected||c.parentNode===stage)return;
    stage.querySelectorAll('canvas').forEach(old=>{old.classList.remove('ready');setTimeout(()=>{if(!old.classList.contains('ready'))old.remove()},700)});
    stage.prepend(c);requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('ready')))
  })
}
const coverLooks=['wrap','gown','kurung','kaftan','robe'],coverCache=new Map();
const cardObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return;cardObserver.unobserve(e.target);
  const box=e.target,d=findDesign(box.dataset.id);
  onModel(d,box.dataset.key,box,640).then(c=>{if(c){box.querySelector('.model')?.remove();c.className='model';box.prepend(c);requestAnimationFrame(()=>c.classList.add('ready'))}})
}),{rootMargin:'400px'});
function grid(){
  let list=collection.filter(d=>(filter==='All'||d.category===filter)&&[d.title,d.category,d.note,d.id].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  $('.cards').innerHTML=list.slice(0,limit).map(d=>{const key=lookFor(d,collection.indexOf(d));return `<a class="card" href="#print/${d.id}/${key}"><div class="on-model" data-id="${d.id}" data-key="${key}" style="--ground:${d.colors[0]}"><span class="flat-chip"><img loading="lazy" src="${art(d)}" alt="${esc(d.title)} print" class="${d.id}"></span></div>
  <section><div><h3>${esc(d.title)}</h3><span>${esc(modelNames[key])} · ${esc(d.category)}${d.study?' · Archive study':''}</span></div>${palette(d)}</section></a>`}).join('')||'<p>No prints found. <button id="reset">Clear filters</button></p>';
  document.querySelectorAll('.on-model').forEach(box=>cardObserver.observe(box));
  $('#more').hidden=list.length<=limit;
  if($('#reset'))$('#reset').onclick=()=>{$('.search input').value=query='';$('.filters button').click()}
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
async function mock(box,d,key,zoom,adjust=false){
  const ticket=++stamp;box.dataset.ticket=ticket;
  let [model,design]=await Promise.all([bitmap(resource(key+'.png')),bitmap(d.id==='indigo'?resource('repeat.webp'):art(d))]);
  if(box.dataset.ticket!=ticket)return;
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),w=c.width=model.width,h=c.height=model.height;
  c.setAttribute('role','img');c.setAttribute('aria-label',d.title+' on a '+products[key]);
  ctx.drawImage(model,0,0);let rgb=ctx.getImageData(0,0,w,h),p=rgb.data;
  let tw=Math.round(Math.min(1320,design.width)),th=Math.round(tw*design.height/design.width);
  let tex=document.createElement('canvas');tex.width=tw;tex.height=th;
  let t=tex.getContext('2d',{willReadFrequently:true});t.drawImage(design,0,0,tw,th);
  // Local files can still use blend compositing in browsers with stricter file origins.
  let src=t.getImageData(0,0,tw,th).data;
  const z=zoom/100,sz=(isRepeat(d)?tw/(w*(d.repeat?.5:.72)):Math.min(tw/w,th/h))/z;
  const [A,B,C,D]=adjust?axes():[1,0,0,1];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const n=(x+w*y)*4;if(!p[n+3])continue;
    let lum=p[n]/239,dx=x/w-.5,dy=y/h-.5;
    let fold=(lum-.92)*19;
    let u=tw*.5+sz*(dx*w+fold+dx*dx*dx*115+5*Math.sin(y/72));
    let v=th*.5+sz*(dy*h+fold*.58+Math.sin(dx*6)*4+dy*dy*dy*80);
    const X=u-tw*.5,Y=v-th*.5;u=tw*.5+A*X+B*Y;v=th*.5+C*X+D*Y;
    if(isRepeat(d)){u=(u%tw+tw)%tw;v=(v%th+th)%th}
    else{u=tw-Math.abs(((u%(tw*2))+tw*2)%(tw*2)-tw);v=th-Math.abs(((v%(th*2))+th*2)%(th*2)-th)}
    let q=(Math.min(tw-1,u|0)+Math.min(th-1,v|0)*tw)*4;
    for(let j=0;j<3;j++)p[n+j]=src[q+j]*lum**1.9+Math.max(0,lum-.895)*86;
  }
  ctx.putImageData(rgb,0,0);box.replaceChildren(c);return c
}
function studio(d,key){
  selected=d;
  current=d;product=key;
  main.innerHTML=`<div class="studio page" style="--ground:${d.colors[0]}"><div class="crumb"><a href="#print/${d.id}">${arrow('back')} View print</a><span>PRODUCT MOCKUPS</span></div>
    <div class="spread"><div class="stage"></div><section class="text">
    <small>Mockup studio</small><h2>${esc(d.title)}</h2>
    <div class="choices">${Object.entries(products).map(([id,label])=>`<a aria-current="${id===key}" href="${productURL(d,id)}">${label}</a>`).join('')}</div>
    <div class="tiles">${prints.map(a=>`<a href="${productURL(a,key)}" aria-current="${a===d}" title="${esc(a.title)}"><img loading="lazy" alt="${esc(a.title)}" src="${art(a)}"></a>`).join('')}</div>
    ${toolsMarkup()}
    <button id="save" class="pill">Save mockup ${arrow('down')}</button><p class="fine">Concept preview · ${isRepeat(d)?'Repeat print':'Mirrored panel fill'}</p>
    </section></div></div>${footer()}`;
  let box=$('.stage'),render;
  const update=()=>{render=mock(box,d,key,fitZoom,true)};
  update();bindTools(update);
  $('#save').onclick=async()=>{let c=await mock(box,d,key,fitZoom,true);if(!c)return;let a=document.createElement('a');a.download=d.id+'-'+key+'.png';a.href=c.toDataURL();a.click()}
}
function about(){
  main.innerHTML=`<section class="about">
   <div class="bio"><h1>Hello,</h1><h2>I’m ${esc(profile.name)}</h2><p>${esc(profile.bio)}</p>
   <p class="market">${esc(profile.commercial)}</p><div class="stats"><span><b>${num(collection.length)}</b>Selected prints</span><span><b>${num(new Set(collection.map(a=>a.category)).size)}</b>Collections</span><span><b>${num(projects.length)}</b>Projects</span></div>
   <div class="contactline">
    <a class="pill email" href="${esc(emailUrl())}">${esc(profile.email)} ${arrow('ne')}</a>
    <button type="button" id="copyEmail" title="Copy email address" aria-label="Copy email address"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/></svg></button>
    <a class="network" href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ${arrow('ne')}</a>
   </div></div>
   <img class="portrait" src="${resource('saksham.webp')}" width="1024" height="1536" alt="Saksham Swami wearing a black blazer and a patterned shirt">
   </section>${profile.experience.length?'<section class="experience page"><h2>Experience</h2>'+profile.experience.map(x=>'<p>'+esc(x.dates)+' · '+esc(x.role)+' · '+esc(x.studio)+'</p>').join('')+'</section>':''}${footer()}`
}
const homeParts=['process','craft','concepts','gallery','applied','production'];
function route(){
  const [path,id,key]=location.hash.slice(1).split('/'),d=findDesign(id);
  document.querySelectorAll('dialog[open]').forEach(e=>e.close());
  if(panelStop){panelStop();panelStop=null} if(![...homeParts,'home',''].includes(path)&&cloth){cloth.destroy();cloth=null}
  let title='';
  if(path==='work'||path==='print'){
    selected=d||selected||prints[1];
    if(keys.includes(key)) model=key;
    fitting(selected); title=selected.title;
  }else if(path==='panels'){if(d&&!d.study)selected=d; panelRoom(!selected||selected.study?prints[1]:selected);title='Panel system'}
  else if(path==='mockups'){studio(d&&!d.study?d:selected&&!selected.study?selected:current,Object.hasOwn(products,key)?key:product);title='Mockups'}
  else if(path==='projects')title=projectPage(id);
  else if(path==='about'){about();title='About'}
  else if(!$('#home'))home();
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+(['gallery','print'].includes(path)?'work':path)));
  document.title=(title?title+' · ':'')+profile.name+' — '+profile.role;
  if(homeParts.includes(path)&&$('#'+path))$('#'+path).scrollIntoView();else scrollTo(0,0)
}
document.addEventListener('click',e=>{
  if(e.target.closest('#copyEmail')){
    const fallback=()=>{
      const range=document.createRange();range.selectNodeContents($('.email'));
      const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      notice('Email selected. Copy it with your device’s copy command.')
    };
    if(navigator.clipboard)navigator.clipboard.writeText(profile.email).then(()=>notice('Email copied'),fallback);
    else fallback()
  }
  if(e.target.tagName==='DIALOG' && e.target===document.querySelector('dialog[open]')){let r=e.target.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)e.target.close()}
  const link=e.target.closest('a');if(link&&link.hash===location.hash&&location.hash&&link.origin===location.origin){e.preventDefault();route()}
});
addEventListener('keydown',e=>{if(!cloth||scrollY>innerHeight*.55||$('dialog[open]')||e.target.matches('input'))return;if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)});
selected=prints[1]||prints[0];history.scrollRestoration='manual';addEventListener('hashchange',route);route();