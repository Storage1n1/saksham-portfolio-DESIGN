const editions = {
  "sprigrose": ["Sprig Rosewood", ["#7A2E38", "#F2EFE8", "#BFD4E6"]],
  "sprigice": ["Sprig Ice", ["#BFD4E6", "#3E2C26", "#F2EFE8"]],
  "wavedenim": ["Wave Denim", ["#3F6291", "#F2EFE8", "#BFD4E6"]],
  "waveolive": ["Wave Olive", ["#F2EFE8", "#6F6B3F", "#3E2C26"]],
  "rivernight": ["River Night", ["#161B2B", "#24406E", "#C9902F", "#8C2F2A", "#F1EBDD"]],
  "riversand": ["River Sand", ["#D9C3A0", "#24406E", "#8C2F2A", "#C9902F", "#161B2B"]],
  "top08": [
    "Pistachio Bloom",
    [
      "#E9E2BB",
      "#F37683",
      "#908855",
      "#F7E6C5",
      "#AB524B"
    ]
  ],
  "top12": [
    "Apricot Sorbet",
    [
      "#FEE2CD",
      "#F092A7",
      "#F1BE7A",
      "#AB5E5E",
      "#FFF3E4"
    ]
  ],
  "top13": [
    "Desert Rose",
    [
      "#F6D0C4",
      "#943C47",
      "#E39A8C",
      "#714038",
      "#E8CCB8"
    ]
  ],
  "top14": [
    "Morning Frost",
    [
      "#C1D7E3",
      "#EEA1A8",
      "#687D94",
      "#F1DDDD",
      "#A17682"
    ]
  ],
  "topD8": [
    "Pearl Blush",
    [
      "#F6F1E5",
      "#CCC6BB",
      "#70585A",
      "#EEACBA",
      "#9E9188"
    ]
  ],
  "blue": [
    "Porcelain Edge",
    [
      "#825141",
      "#95B4CA",
      "#EBB368",
      "#E37C5E",
      "#DEB4A3"
    ]
  ],
  "mauve": [
    "Orchid Edge",
    [
      "#895546",
      "#BD4346",
      "#E0ACC4",
      "#E57B62",
      "#D9B172"
    ]
  ],
  "burgundy": [
    "Garnet Edge",
    [
      "#895445",
      "#561716",
      "#B16C5C",
      "#DD9964",
      "#EFB594"
    ]
  ]
};

const resource=name=>typeof files==='undefined'?'assets/'+name:files[name];
const waterIDs=['monsoon','top08','lilac','peony','top12','top13','top14','mulberry','topD8'];
const claretIDs=['wine','mauve','blue','burgundy'];
const repeatFamilies=[['rivermarch','rivernight','riversand'],['sprig','sprigrose','sprigice'],['wave','wavedenim','waveolive']];
// Prints that come with the projects in added.js
collection.splice(collection.findIndex(d=>d.study),0,...added.prints);
added.families.forEach(f=>{repeatFamilies.push(f.ids);f.ways.forEach(w=>editions[w.id]=[w.title,w.colors])});
const familyOf=id=>[waterIDs,claretIDs,...repeatFamilies].find(f=>f.includes(id))||[id];
const isBorder=id=>[...claretIDs,'saffron','aqua','mist','damask'].includes(id);
const allDesigns=()=>collection.concat(Object.entries(editions).map(([id,[title,colors]])=>{
 const family=repeatFamilies.find(f=>f.includes(id)),parent=family&&collection.find(d=>d.id===family[0]);
 return parent?{...parent,id,title,colors,note:'A colourway of '+parent.title+'.'}:{
 id,title,colors,category:waterIDs.includes(id)?'Watercolour':'Ornamental',
 note:waterIDs.includes(id)?'A colourway of the Monsoon series.':'A border variation of Claret Court.'
}}));
const findDesign=id=>allDesigns().find(d=>d.id===id);
let selected,model='wrap',fitZoom=100,panelStop=null;
let angle=0,flipX=false,flipY=false;
const modelNames={wrap:'Wrap dress',jacket:'Bomber jacket',kurung:'Baju kurung',qipao:'Qipao',gown:'Draped gown',resort:'Camp shirt'};
const styleNames={wrap:'Western',jacket:'Streetwear',kurung:'Malaysia',qipao:'East Asia',gown:'Evening',resort:'Resort'};
const keys=Object.keys(modelNames);
const flipIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 1v22" stroke-dasharray="2 2"/><path d="M9 5v14H2Z" fill="currentColor"/><path d="M15 5v14h7Z"/></svg>';
function toolsMarkup(){
 return `<div class="pattern-tools">
 <div class="zoom-row"><label for="fitZoom">Print scale</label><input id="fitZoom" type="range" min="55" max="200" step="5" value="${fitZoom}"><output for="fitZoom">${fitZoom}%</output></div>
 <div class="dial-row"><div class="turn" role="slider" tabindex="0" aria-label="Rotate print" aria-valuemin="0" aria-valuemax="359" title="Drag to rotate or use arrow keys"><i></i></div>
 <button class="quarter" title="Rotate 90 degrees clockwise" aria-label="Rotate 90 degrees clockwise">Rotate <span></span></button>
 <button class="flip horiz" title="Flip horizontally" aria-label="Flip horizontally">${flipIcon}</button>
 <button class="flip vert" title="Flip vertically" aria-label="Flip vertically">${flipIcon}</button>
 <button class="restore" aria-label="Reset print adjustments">Reset</button></div></div>`
}
function bindTools(render){
 const dial=$('.turn'),zoom=$('#fitZoom'),h=$('.horiz'),v=$('.vert');
 let raf;
 function sync(refresh=true){
   zoom.value=fitZoom;$('.zoom-row output').textContent=fitZoom+'%';
   angle=(angle%360+360)%360;
   dial.style.setProperty('--angle',angle+'deg');
   dial.setAttribute('aria-valuenow',angle);dial.setAttribute('aria-valuetext',angle+' degrees');
   $('.quarter span').textContent=angle+'°';
   h.setAttribute('aria-pressed',flipX);v.setAttribute('aria-pressed',flipY);
   if(refresh){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(dial.isConnected)render()})}
 }
 function point(e){
   const b=dial.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
   if(Math.hypot(x,y)<4)return;
   angle=Math.round(Math.atan2(x,-y)*180/Math.PI);
   if(Math.abs(angle-Math.round(angle/45)*45)<3)angle=Math.round(angle/45)*45;
   sync()
 }
 dial.onpointerdown=e=>{if(e.button!==0)return;dial.setPointerCapture(e.pointerId);point(e)};
 dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))point(e)};
 dial.onkeydown=e=>{
   const tick=e.shiftKey?15:1;
   const steps={ArrowRight:tick,ArrowUp:tick,ArrowLeft:-tick,ArrowDown:-tick,PageUp:45,PageDown:-45,Home:-angle,End:359-angle};
   if(!Object.hasOwn(steps,e.key))return;
   e.preventDefault();angle+=steps[e.key];sync()
 };
 zoom.oninput=()=>{fitZoom=+zoom.value;sync()};
 $('.quarter').onclick=()=>{angle+=90;sync()};
 h.onclick=()=>{flipX=!flipX;sync()};v.onclick=()=>{flipY=!flipY;sync()};
 $('.restore').onclick=()=>{fitZoom=100;angle=0;flipX=flipY=false;sync()};
 sync(false)
}
function wardrobe(){
 return `<div class="wardrobe" role="group" aria-label="Choose a look">${keys.map(key=>`<button data-model="${key}" aria-label="${styleNames[key]} · ${modelNames[key]}" title="${styleNames[key]} · ${modelNames[key]}"><img alt="" src="${resource(key+'.webp')}"><span>${modelNames[key]}</span></button>`).join('')}</div>
 <div class="look-label"><button id="lookPrev" aria-label="Previous outfit">${arrow('back')}</button><div aria-live="polite"><span></span><strong></strong></div><button id="lookNext" aria-label="Next outfit">${arrow()}</button></div>`
}
function pickLook(change,d){
 const idx=keys.indexOf(model);
 $('.stamp span').textContent=num(idx+1)+' / '+num(keys.length);
 $('.look-label span:not(.arrow)').textContent=styleNames[model];
 $('.look-label strong').textContent=modelNames[model];
 function choose(key){if(key!==model){model=key;change(d)}}
 $('#lookPrev').onclick=()=>choose(keys[(idx+keys.length-1)%keys.length]);
 $('#lookNext').onclick=()=>choose(keys[(idx+1)%keys.length]);
 document.querySelectorAll('[data-model]').forEach(b=>{b.setAttribute('aria-pressed',model===b.dataset.model);b.onclick=()=>choose(b.dataset.model)})
}

const original=d=>waterIDs.includes(d.id)&&editions[d.id]?'monsoon':claretIDs.includes(d.id)?'wine':repeatFamilies.find(f=>f.includes(d.id))?.[0]||d.id;
const isRepeat=d=>d.id==='indigo'||!!d.repeat;
const clamp01=n=>Math.max(0,Math.min(1,n));
function patternSrc(d){return d.id==='indigo'?resource('repeat.webp'):art(d)}
function getRect(d,img){
 const trim={study14:[.05,.05],study2:[.005,.143],study3:[.065,.092],study16:[.003,.144],study20:[.004,.143],study35:[.004,.166],study42:[.003,.152]};
 const [x,y]=trim[d.id]||[0,0];return [img.width*x,img.height*y,img.width*(1-2*x),img.height*(1-2*y)]
}
// Garment-specific texture coordinates. Cache only the current cut and artwork.
let surface, inkMap;
function buildSurface(base,key){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
 const w=canvas.width=base.width,h=canvas.height=base.height;
 ctx.drawImage(base,0,0);
 const frame=ctx.getImageData(0,0,w,h),p=frame.data;
 const top={wrap:350,kurung:300,qipao:321,jacket:305,gown:233,resort:294}[key];
 const end=key==='resort'?1240:key==='jacket'?1380:h;
 const origin={wrap:370,kurung:510,qipao:504,jacket:502,gown:429,resort:500}[key];
 const nMax=w*(end-top),index=new Uint32Array(nMax),uv=new Float32Array(nMax*4),lighting=new Float32Array(nMax*2);
 let count=0;
 for(let y=top;y<end;y++){
  const k=clamp01((y-523)/1000),bodice=y<524;
  for(let x=0;x<w;x++){
   const n=(y*w+x)*4;
   if(p[n+3]<5)continue;
   const r=p[n],g=p[n+1],b=p[n+2],lum=(r+2*g+b)*.25;
   const mask=clamp01((lum-(key==='jacket'?90:55))/50)*clamp01((30-Math.max(r-b,r-g,g-b))/16);
   if(mask<.01)continue;
   const tone=lum/(key==='jacket'?238:227),fold=tone-.95,dx=x-origin;
   let u,v,hem,off=0;
   if(key==='wrap'){
     const sleeve=y<780&&(x<178+.10*(y-390)||x>565-.125*(y-405));
     if(sleeve){
       u=dx-Math.sign(dx)*(y-405)*.32+fold*25;
       v=y-383+fold*16;hem=363-v;
     }else if(y<730){
       const bias=x<375+(y-567)*.67?-1:1;
       u=dx*1.08+(y-563)*bias*.41+fold*23;
       v=y-360-dx*bias*.34+fold*34;hem=y-366;
     }else if(y<786-(x-380)*.04){
       u=y-760;v=x-228;hem=u+23;
     }else{
       const t=(y-777)/759;
       u=(dx-128*t*t)/(.67+.56*t)+fold*34+5*Math.sin(dx*.062);
       v=y-788+fold*27-100*t*t*dx/550;hem=731-v;off=.085
     }
   }else if(key==='kurung'){
     const cuff=y<973&&Math.abs(dx)>(y<587?197-(y-340)*.18:152+(y-587)*.18);
     if(cuff){u=dx-Math.sign(dx)*(y-346)*.21+fold*12;v=y-350+fold*14;hem=609-v}
     else if(y<1284-5*Math.cos((x-567)/66)){
       u=dx/(.92+.21*clamp01((y-640)/640))+fold*17;
       v=y-326+fold*19;hem=954-v
     }else{u=dx*1.18+fold*23;v=y-1200+fold*12;hem=305-v;off=.15}
   }else if(key==='qipao'){
     u=dx*1.02+.000003*dx**3+fold*24;
     v=y-347+15*Math.cos(dx/91)+fold*26;hem=1180-v;
     if(y<435){u=dx*.93;v=(y-382)*1.12;hem=y-340}
   }else if(key==='jacket'){
     const arm=Math.abs(dx)>277+(y-480)*.039&&y>470;
     u=dx*(arm?1.13:1)+fold*29;
     v=y-370+fold*26+11*Math.cos(dx/117);
     if(arm){u-=Math.sign(dx)*(y-468)*.135;v-=92}
     hem=(arm?1039:885)-v;
   }else if(key==='gown'){
     const delta=dx-32*k,wing=x>(y<855?571+(y-300)*.172:653+(y-855)*.70);
     if(wing){u=(x-540-(y-262)*.33)*1.12+fold*33;v=y-282+fold*22}
     else if(bodice){u=delta*1.26-(y-385)*.34+fold*19;v=(y-370)*1.06+delta*.44+fold*35}
     else{const wide=.58+.48*k;u=delta/wide+fold*28+9*Math.sin(delta/wide*.052);v=y-518+fold*27+23*Math.cos(delta/145)}
     hem=bodice?v+155:993-v;off=bodice?0:.095;
   }else{
     const arm=Math.abs(dx)>(231-(y-520)*.037)&&y<843;
     u=dx+fold*20+.00000045*dx**3;
     v=y-315+18*Math.cos(dx/99)+fold*21;
     if(arm){u+=Math.sign(dx)*(y-441)*.32;v-=Math.abs(dx)*.27}
     hem=896-v
   }
   let glint=Math.max(0,tone-.915)*85;
   if(key==='resort'&&Math.abs(x-506)<24&&Math.abs((y-621+1260)%121-60)<7&&lum>218)glint+=40;
   index[count]=n;uv[4*count]=u;uv[4*count+1]=v;uv[4*count+2]=Math.abs(hem);uv[4*count+3]=off;
   lighting[count*2]=mask*tone**1.8;lighting[count*2+1]=glint*mask+(1-mask)*lum;
   count++;
  }
 }
 return {base,key,canvas,ctx,frame,index,uv,lighting,count}
}
function sampleFabric(design,d){
 const rect=getRect(d,design),tex=document.createElement('canvas');
 const tw=tex.width=Math.round(rect[2]),th=tex.height=Math.round(rect[3]);
 const tx=tex.getContext('2d',{willReadFrequently:true});tx.drawImage(design,...rect,0,0,tw,th);
 return {design,tw,th,src:tx.getImageData(0,0,tw,th).data}
}
function axes(){
 const radians=angle*Math.PI/180;
 const co=Math.cos(radians),si=Math.sin(radians),xx=flipX?-1:1,yy=flipY?-1:1;
 return [xx*co,yy*si,-xx*si,yy*co]
}
function dressModel(base,design,d,key,zoom,neutral=false){
 if(surface?.base!==base||surface.key!==key)surface=buildSurface(base,key);
 if(inkMap?.design!==design)inkMap=sampleFabric(design,d);
 const {canvas,ctx,frame,index,uv,lighting,count}=surface,{tw,th,src}=inkMap,p=frame.data;
 const border=isBorder(d.id),repeat=isRepeat(d),size=(d.repeat||(repeat?660:0)||(d.study?380:border?910:900))*zoom/100;
 const [A,B,C,D]=neutral?[1,0,0,1]:axes(),step=th/size;
 const period=repeat?1:2;
 for(let i=0;i<count;i++){
   const u=uv[4*i],v=uv[4*i+1],hem=uv[4*i+2],off=uv[4*i+3];
   const a=border?(hem/size*.56-.5)*tw:off*tw+u*step;
   const b=border?u*step:(-.31-off)*th+v*step;
   let X=(tw*.5+A*a+B*b)%(period*tw),Y=(th*.5+C*a+D*b)%(period*th);
   if(X<0)X+=period*tw;if(Y<0)Y+=period*th;
   X=Math.min(tw-1,(X>=tw?2*tw-X:X)|0);Y=Math.min(th-1,(Y>=th?2*th-Y:Y)|0);
   const q=(Y*tw+X)*4,n=index[i],shade=lighting[2*i],hi=lighting[2*i+1];
   p[n]=src[q]*shade+hi;p[n+1]=src[q+1]*shade+hi;p[n+2]=src[q+2]*shade+hi;
 }
 ctx.putImageData(frame,0,0);
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',d.title+' on a '+modelNames[key].toLowerCase());return canvas
}

// Landing page: each print on a model. One job at a time, grouped by garment so the cut is built once.
const modelJobs=[];let modelBusy=false;
const lookFor=(d,i)=>d.look?d.look:isBorder(d.id)?['kurung','gown','qipao'][i%3]:keys[i%keys.length];
function onModel(d,key,owner,width=720){return new Promise(done=>{modelJobs.push({d,key,owner,width,done});pumpModels()})}
async function pumpModels(){
 if(modelBusy)return;modelBusy=true;
 while(modelJobs.length){
  let i=modelJobs.findIndex(j=>j.key===surface?.key);if(i<0)i=0;
  const {d,key,owner,width,done}=modelJobs.splice(i,1)[0];
  try{
   if(!owner.isConnected){done(null);continue}
   const [base,design]=await Promise.all([bitmap(resource(key+'.webp')),bitmap(patternSrc(d))]);
   if(!owner.isConnected){done(null);continue}
   const c=dressModel(base,design,d,key,100,true),out=document.createElement('canvas');
   out.width=width;out.height=Math.round(width*c.height/c.width);
   out.getContext('2d').drawImage(c,0,0,out.width,out.height);
   out.setAttribute('role','img');out.setAttribute('aria-label',d.title+' on a '+modelNames[key].toLowerCase());
   done(out)
  }catch(e){done(null)}
  await new Promise(r=>setTimeout(r,0))
 }
 modelBusy=false
}
function mini(d,active,cls=''){
 return `<button class="thumb ${cls}" data-look="${d.id}" title="${esc(d.title)}" aria-label="${esc(d.title)}" aria-pressed="${active}"><img loading="lazy" src="${art(d)}" alt="" class="${d.id}"></button>`
}
function fitting(d){
 if(!$('.fitting')){
 main.innerHTML=`<div class="fitting">
 <div class="aura"></div>
 <div class="fitting-body">
  <div class="modelview">
   <div class="stamp">ON MODEL <span>01 / 06</span></div>
   <button type="button" class="wear" aria-label="Enlarge model preview"></button>
   ${wardrobe()}
  </div>
  <div class="spec"></div>
 </div>
 <div class="carousel"><div class="rail-top"><small>Explore prints</small><a href="#gallery">All prints ${arrow('ne')}</a></div>
 <div class="rail"><button class="circle left-step" aria-label="Previous design">${arrow('back')}</button>
 <div class="film">${collection.map(a=>mini(a,false)).join('')}</div>
 <button class="circle right-step" aria-label="Next design">${arrow()}</button></div></div>
 </div>${footer()}`;
 }
 const mount=$('.fitting'),spec=$('.spec'),wear=$('.wear');
 mount.style.setProperty('--ground',d.colors[0]);mount.style.setProperty('--accent',d.colors[2]);
 const series=familyOf(d.id);
 const variants=series.map(findDesign);
 const index=collection.findIndex(a=>a.id===original(d));
 const jump=step=>change(collection[(index+collection.length+step)%collection.length]);
 function change(next){
   if(!next)return;selected=next;
   history.replaceState(null,'','#print/'+next.id+'/'+model);
   document.title=next.title+' · '+profile.name;fitting(next)
 }
 $('.left-step').onclick=()=>jump(-1);$('.right-step').onclick=()=>jump(1);
 pickLook(change,d);
 const film=$('.film');film.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 const active=film.children[index];
 if(active)film.scrollLeft=active.offsetLeft-(film.clientWidth-active.offsetWidth)/2;
 spec.innerHTML=`<small>${d.study?'Archive study':esc(d.category)} <span> / </span> ${num(index+1)}</small>
 <h1>${esc(d.title)}</h1>
 <div class="sheetrow">
  <button class="flat" aria-label="Enlarge flat print"><img src="${art(d)}" alt="${esc(d.title)} textile print" class="${d.id}"><span>＋</span></button>
  ${series.length===1?'':`<div class="versions"><span>${series===claretIDs?'Borders':'Colourways'}</span><div>${variants.map(a=>mini(a,a.id===d.id)).join('')}</div></div>`}
 </div>
 <div class="inks">${d.colors.map((hex,i)=>`<button data-ink="${hex}" title="${i?'Copy':'Base colour · copy'} ${hex}" aria-label="Copy ${hex}"><i style="background:${hex}"></i>${hex}</button>`).join('')}</div>
 ${toolsMarkup()}
 <div class="actions">${d.study?'<a href="'+esc(emailUrl(d))+'">Enquire about this print '+arrow('ne')+'</a>':'<a href="'+productURL(d,'tee')+'">Product mockups '+arrow('ne')+'</a><a href="#panels/'+d.id+'">Panel system '+arrow('ne')+'</a>'}</div>`;
 const currentVariant=$('.versions button[aria-pressed=true]');
 if(currentVariant){let row=currentVariant.parentElement;row.scrollLeft=currentVariant.offsetLeft-(row.clientWidth-currentVariant.offsetWidth)/2}
 mount.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>change(findDesign(b.dataset.look)));
 $('.flat').onclick=()=>enlarge(art(d),d.title);
 wear.onclick=()=>{let c=wear.querySelector('canvas');if(c)enlarge(c.toDataURL(),d.title+' · '+modelNames[model])};
 spec.querySelectorAll('[data-ink]').forEach(b=>b.onclick=async()=>{
   try{await navigator.clipboard.writeText(b.dataset.ink);notice(b.dataset.ink+' copied')}
   catch{const r=document.createRange();r.selectNodeContents(b);getSelection().removeAllRanges();getSelection().addRange(r);notice('Selected '+b.dataset.ink)}
 });
 const refresh=async()=>{
   let token=++stamp;wear.dataset.ticket=token;
   try{
    const [base,design]=await Promise.all([bitmap(resource(model+'.webp')),bitmap(patternSrc(d))]);
    if(wear.dataset.ticket!=token||!wear.isConnected)return;
    const c=dressModel(base,design,d,model,fitZoom);
    wear.className='wear '+model;if(wear.firstChild!==c)wear.replaceChildren(c)
   }catch(e){wear.innerHTML='<img alt="Flat print preview" src="'+art(d)+'">';notice('Open the standalone preview or GitHub Pages for model rendering')}
 };
 bindTools(refresh);
 refresh();
}
