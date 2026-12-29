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
const modelNames={wrap:'Wrap dress',jacket:'Bomber jacket',kurung:'Baju kurung',qipao:'Qipao',gown:'Draped gown',resort:'Camp shirt',kaftan:'Kaftan',skirt:'Pleated skirt',robe:'Robe',shirtdress:'Shirt dress',set:'Shirt and trousers',maxi:'Maxi dress'};
const styleNames={wrap:'Day',jacket:'Streetwear',kurung:'Malaysia',qipao:'East Asia',gown:'Evening',resort:'Resort',kaftan:'Resort',skirt:'Day',robe:'Lounge',shirtdress:'Day',set:'Lounge',maxi:'Summer'};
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
 return `<div class="wardrobe" role="group" aria-label="Choose a look">${keys.map(key=>`<button data-model="${key}" aria-label="${styleNames[key]} · ${modelNames[key]}" title="${styleNames[key]} · ${modelNames[key]}"><img alt="" src="${baseSrc(key)}"><span>${modelNames[key]}</span></button>`).join('')}</div>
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
// Faceless mannequins. Each entry says how the print lies on that garment, measured on the picture m-<key>.webp.
// Part: when(x,y) picks the pixels, turn is the lean of a sleeve in degrees around [x,y], flare widens a skirt between two
// heights, hem is where the edge of the cloth is, so border prints know where to sit.
// Smooths the cloth mask so its edge is even, then firms it up again.
function smoothMask(a,w,h){
 const b=new Float32Array(a.length),R=2,k=1/(2*R+1);
 for(let y=0;y<h;y++){let s=0,o=y*w;for(let x=0;x<=R;x++)s+=a[o+x];for(let x=0;x<w;x++){b[o+x]=s*k;s+=(x+R+1<w?a[o+x+R+1]:0)-(x-R>=0?a[o+x-R]:0)}}
 for(let x=0;x<w;x++){let s=0;for(let y=0;y<=R;y++)s+=b[y*w+x];for(let y=0;y<h;y++){a[y*w+x]=clamp01((s*k-.3)/.3);s+=(y+R+1<h?b[(y+R+1)*w+x]:0)-(y-R>=0?b[(y-R)*w+x]:0)}}
}
const flared=(y,a,b,f)=>1+f*clamp01((y-a)/(b-a));
const mannequins={
 wrap:{x:430,y:380,card:[400,20,1420],parts:[
  {when:(x,y)=>y<655&&x<296-(y-370)*.04,at:[270,380],turn:12,hem:235},
  {when:(x,y)=>y<655&&x>592+(y-370)*.03,at:[620,380],turn:-12,hem:235},
  {when:(x,y)=>y<738,slant:.32,hem:1010},
  {when:()=>1,flare:[738,1390,.62],lean:-70,hem:1010}]},
 gown:{x:392,y:400,card:[392,20,1560],parts:[
  {when:(x,y)=>x>(y<1350?540:598)&&y<1590,shift:180,hem:1200},
  {when:(x,y)=>y<800,slant:-.42,hem:1600},
  {when:()=>1,flare:[1000,1980,.42],hem:1600}]},
 kurung:{x:365,y:400,card:[400,20,1500],parts:[
  {when:(x,y)=>y<1050&&x<206-(y-450)*.075,at:[170,420],turn:8,hem:610},
  {when:(x,y)=>y<1050&&x>530+(y-450)*.1,at:[570,420],turn:-8,hem:610},
  {when:(x,y)=>y<1340,flare:[600,1330,.16],hem:930},
  {when:()=>1,shift:90,hem:1500}]},
 qipao:{x:318,y:360,card:[360,20,1500],parts:[{when:()=>1,hem:1290}]},
 resort:{x:360,y:400,card:[355,20,1200],file:'shirt',parts:[
  {when:(x,y)=>y<705&&x<166-(y-430)*.02,at:[130,410],turn:9,hem:270},
  {when:(x,y)=>y<705&&x>562+(y-430)*.045,at:[600,410],turn:-9,hem:270},
  {when:()=>1,hem:670}]},
 jacket:{x:358,y:400,card:[355,20,1200],file:'bomber',parts:[
  {when:(x,y)=>x<150-(y-480)*.015,at:[110,420],turn:3,hem:620},
  {when:(x,y)=>x>574-(y-480)*.01,at:[610,420],turn:-3,hem:620},
  {when:(x,y)=>x>360,shift:60,hem:645},
  {when:()=>1,hem:645}]},
 kaftan:{x:760,y:360,zoom:1.281,card:[760,20,1980],parts:[{when:()=>1,hem:1400,droop:.16}]},
 maxi:{x:640,y:480,zoom:1.281,scale:1.12,card:[775,20,2040],parts:[
  {when:(x,y)=>y<860,hem:1480},
  {when:()=>1,flare:[860,1960,.3],lean:150,hem:1480}]},
 set:{x:345,y:400,card:[520,20,1540],parts:[
  {when:(x,y)=>y<1085&&x<178-(y-440)*.045,at:[140,430],turn:5,hem:640},
  {when:(x,y)=>y<830&&x>566+(y-440)*.05,at:[620,420],turn:-20,hem:420},
  {when:(x,y)=>y<1088,hem:680},
  {when:(x,y)=>x<300+(y-1100)*.02,turn:0,at:[210,1090],hem:780},
  {when:()=>1,at:[420,1090],turn:12,shift:120,hem:780}]},
 robe:{x:550,y:320,card:[550,20,1500],parts:[
  {when:(x,y)=>y<1100&&x<346-(y-420)*.03,at:[330,400],turn:14,hem:640},
  {when:(x,y)=>y<1100&&x>764+(y-420)*.01,at:[770,400],turn:-14,hem:640},
  {when:()=>1,hem:1590}]},
 skirt:{x:690,y:770,card:[650,250,1460],parts:[{when:()=>1,fan:[712,520],hem:1080}]},
 shirtdress:{x:350,y:480,card:[520,0,1720],parts:[
  {when:(x,y)=>y<640&&x<232-(y-520)*.05,at:[220,530],turn:130,hem:210},
  {when:(x,y)=>y>470&&y<880&&x>520+(y-520)*.12&&x>530,at:[560,520],turn:-38,hem:380},
  {when:(x,y)=>y<845,hem:1030},
  {when:()=>1,flare:[845,1500,.5],hem:1030}]}
};
const baseSrc=key=>resource('m-'+(mannequins[key].file||key)+'.webp');
let surface, inkMap;
function buildSurface(base,key){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
 const w=canvas.width=base.width,h=canvas.height=base.height,m=mannequins[key],zoom=m.zoom||1,size=.95*(m.scale||1);
 ctx.drawImage(base,0,0);
 const frame=ctx.getImageData(0,0,w,h),p=frame.data,cover=new Float32Array(w*h),levels=new Uint32Array(256);
 let total=0;
 for(let n=0,i=0;i<w*h;i++,n+=4){
  if(p[n+3]<5){cover[i]=-1;continue}
  const r=p[n],g=p[n+1],b=p[n+2],lum=(r+2*g+b)*.25;
  const mask=clamp01((lum-100)/42)*clamp01((46-Math.max(r-b,r-g,g-b))/18);
  if(mask>.01){cover[i]=mask;levels[lum|0]++;total++}
 }
 let white=255,left=total*.12;while(white>120&&(left-=levels[white])>0)white--;
 // outside the figure the mask copies the nearest cloth, so outer edges are printed right up to the rim
 for(let y=0;y<h;y++){let o=y*w,last=0,gap=9;for(let x=0;x<w;x++){if(cover[o+x]>=0){last=cover[o+x];gap=0}else cover[o+x]=++gap<9?last:0}
  last=0;gap=9;for(let x=w-1;x>=0;x--){if(p[(o+x)*4+3]>=5){last=cover[o+x];gap=0}else if(++gap<9)cover[o+x]=Math.max(cover[o+x],last)}}
 smoothMask(cover,w,h);
 total=0;for(let i=0;i<w*h;i++){if(p[i*4+3]<5)cover[i]=0;if(cover[i]>0)total++}
 const rest=new Uint8ClampedArray(total*3);
 const index=new Uint32Array(total),uv=new Float32Array(total*4),lighting=new Float32Array(total*2);
 let count=0;
 for(let py=0;py<h;py++)for(let px=0;px<w;px++){
  const i=py*w+px,mask=cover[i];if(!mask)continue;
  const n=i*4,x=px*zoom,y=py*zoom,lum=(p[n]+2*p[n+1]+p[n+2])*.25,tone=Math.min(1.04,lum/white),fold=tone-.93;
  const part=m.parts.find(a=>a.when(x,y));
  let u,v;
  if(part.at){
   const a=part.turn*Math.PI/180,dx=x-part.at[0],dy=y-part.at[1];
   u=dx*Math.cos(a)+dy*Math.sin(a)+(part.at[0]-m.x);v=dy*Math.cos(a)-dx*Math.sin(a)
  }else if(part.fan){
   const dx=x-part.fan[0],dy=y-part.fan[1],r=Math.hypot(dx,dy);
   u=Math.atan2(dx,dy)*(330+.42*r);v=r-250
  }else{
   u=x-m.x;v=y-m.y;
   if(part.flare)u=(u-(part.lean||0)*clamp01((y-part.flare[0])/(part.flare[1]-part.flare[0])))/flared(y,...part.flare);
   if(part.slant)u+=v*part.slant;
   if(part.droop)v-=Math.abs(u)*part.droop;
  }
  const hem=part.hem-v;
  u=(u+(part.shift||0)+fold*42)/size;v=(v+fold*30)/size;
  index[count]=n;uv[4*count]=u;uv[4*count+1]=v;uv[4*count+2]=Math.abs(hem)/size;uv[4*count+3]=0;
  lighting[2*count]=mask*Math.min(1.02,tone**2.1);lighting[2*count+1]=Math.max(0,tone-.97)*110*mask;
  for(let j=0;j<3;j++)rest[3*count+j]=p[n+j]*(1-mask);
  count++
 }
 return {base,key,canvas,ctx,frame,index,uv,lighting,rest,count}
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
 const {canvas,ctx,frame,index,uv,lighting,rest,count}=surface,{tw,th,src}=inkMap,p=frame.data;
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
   p[n]=src[q]*shade+hi+rest[3*i];p[n+1]=src[q+1]*shade+hi+rest[3*i+1];p[n+2]=src[q+2]*shade+hi+rest[3*i+2];
 }
 ctx.putImageData(frame,0,0);
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',d.title+' on a '+modelNames[key].toLowerCase());return canvas
}

// Landing page: each print on a model. One job at a time, grouped by garment so the cut is built once.
const modelJobs=[];let modelBusy=false;
const lookFor=(d,i)=>d.look?d.look:isBorder(d.id)?['kurung','robe','qipao','kaftan'][i%4]:keys[i%keys.length];
// Cards show a 3:4 view of the garment (card: centre x, top, height). Pass whole for the full figure.
function onModel(d,key,owner,width=720,whole=false){return new Promise(done=>{modelJobs.push({d,key,owner,width,whole,done});pumpModels()})}
async function pumpModels(){
 if(modelBusy)return;modelBusy=true;
 while(modelJobs.length){
  let i=modelJobs.findIndex(j=>j.key===surface?.key);if(i<0)i=0;
  const {d,key,owner,width,whole,done}=modelJobs.splice(i,1)[0];
  try{
   if(!owner.isConnected){done(null);continue}
   const [base,design]=await Promise.all([bitmap(baseSrc(key)),bitmap(patternSrc(d))]);
   if(!owner.isConnected){done(null);continue}
   const c=dressModel(base,design,d,key,100,true),out=document.createElement('canvas');
   if(whole){out.width=c.width;out.height=c.height;out.getContext('2d').drawImage(c,0,0)}
   else{const z=mannequins[key].zoom||1,[cx,top,tall]=mannequins[key].card.map(a=>a/z),k=width/(tall*.75);
    out.width=width;out.height=Math.round(width/.75);
    const x=out.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,(tall*.375-cx)*k,-top*k,c.width*k,c.height*k)}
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
    const [base,design]=await Promise.all([bitmap(baseSrc(model)),bitmap(patternSrc(d))]);
    if(wear.dataset.ticket!=token||!wear.isConnected)return;
    const c=dressModel(base,design,d,model,fitZoom);
    wear.className='wear '+model;if(wear.firstChild!==c)wear.replaceChildren(c)
   }catch(e){wear.innerHTML='<img alt="Flat print preview" src="'+art(d)+'">';notice('Open the standalone preview or GitHub Pages for model rendering')}
 };
 bindTools(refresh);
 refresh();
}
