// Four parametric surfaces unfold from a one-shoulder dress to matching flat print panels.
// The wrap angle controls the circular arcs. Front and back share side seams at full wrap.
function panelGeometry(side,skirt,u,v,progress,yaw){
  const tau=2*Math.PI,hand=side?1:-1;
  const eased=x=>{x=clamp01(x);return x*x*(3-2*x)};
  const wrap=eased((progress-.13)/.87),move=eased(progress/.93);
  const hem=Math.pow(v,1.24),theta=(u-.5)*Math.PI;
  const neckline=68-45*(Math.sin(theta)+1)/2;
  const waist=148;
  const width=skirt?49+105*hem:49+13*Math.sin((1-v)*Math.PI*.86)+3*(1-v);
  const height=skirt?waist+v*313:neckline+(waist-neckline)*v;
  const flatX=348+hand*169+(u-.5)*width*2;
  const flatY=height+(skirt?17:-4);
  const t=side?Math.PI-theta:theta;
  const pleat=skirt?hem*(7*Math.sin(14*t+.32)+3*Math.sin(25*t+1.7)+1.9*Math.cos(39*t)):1.8*Math.sin(6*t+9*v)*Math.sin(v*Math.PI);
  const r=width+pleat;
  const arc=theta*wrap,arcScale=wrap<.0001?u*2-1:Math.sin(arc)/Math.sin(wrap*Math.PI*.5);
  const px=r*arcScale;
  const pz=-hand*(width*(skirt?.65+.13*v:.65)+pleat)*Math.cos(arc);
  const turn=yaw*wrap;
  const z=pz*Math.cos(turn)-px*Math.sin(turn);
  let x=flatX*(1-move)+(348+px*Math.cos(turn)+pz*Math.sin(turn))*move;
  let y=flatY*(1-move)+(height+(skirt?pleat*.35:0)+z*.10)*move;
  const light=skirt?.86+.11*Math.cos(t+turn+.65)+.13*Math.cos(14*t+.3)*Math.sqrt(v)+.048*Math.cos(25*t+1.7)*hem:.9+.08*Math.cos(7*t+v*11)+.12*Math.cos(t+turn+.5);
  return {x,y,z:z*move,l:1+(light-1)*wrap,u,v};
}
function makePanels(canvas,d){
 const ctx=canvas.getContext('2d'),W=canvas.width=1250,H=canvas.height=Math.round(500*W/696);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const slider=$('#assembly'),toggle=$('#sew'),label=$('#phase');
 let alive=true,progress=reduced?1:0,playing=!reduced,yaw=-.22,last=0,elapsed=0,raf,texture=null,drag=null;
 const frame=ctx.createImageData(W,H),out=frame.data,depth=new Float32Array(W*H);
 const [A0,B0,C0,D0]=axes(),mag=100/fitZoom*(d.repeat?2.2:1);
 const N=84,M=22,s=W/696;
 function drawTriangle(a,b,c,skirt,side){
   let x=a.x*s,y=a.y*s,bx=b.x*s-x,by=b.y*s-y,cx=c.x*s-x,cy=c.y*s-y,A=bx*cy-by*cx;
   if(Math.abs(A)<.0001)return;
   let left=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),right=Math.min(W-1,x+Math.max(0,bx,cx));
   let top=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),bottom=Math.min(H-1,y+Math.max(0,by,cy));
   for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
     const r=((i-x)*cy-(j-y)*cx)/A,q=((j-y)*bx-(i-x)*by)/A,p=1-r-q;
     if(r<-.0001||q<-.0001||p<-.0001)continue;
     let z=p*a.z+r*b.z+q*c.z,n=i+j*W;
     if(z<depth[n])continue;
     depth[n]=z;
     const u=p*a.u+r*b.u+q*c.u,v=p*a.v+r*b.v+q*c.v;
     let U=skirt?.045+.91*u:.285+.36*u,V=skirt?.03+.94*v:.24+.39*v;
     if(isBorder(d.id)){U=skirt?(1-v)*.56:u*.35;V=skirt?u:v}
     if(side)V=1-V;
     const m=(U-.5)*mag,nv=(V-.5)*mag;
     U=.5+m*A0+nv*B0;V=.5+m*C0+nv*D0;
     if(isRepeat(d)){U-=Math.floor(U);V-=Math.floor(V)}
     else{U=1-Math.abs((U+4)%2-1);V=1-Math.abs((V+4)%2-1)}
     const at=(Math.min(1023,Math.max(0,U*1023|0))+Math.min(1023,Math.max(0,V*1023|0))*1024)*4;
     let lum=p*a.l+r*b.l+q*c.l;
     if((A>0)===!!side)lum*=1-.25*progress;
     if(Math.min(u,1-u,v*.7,(1-v)*.7)<.004)lum*=.72;
     for(let k=0;k<3;k++)out[n*4+k]=texture[at+k]*lum;
     out[n*4+3]=255;
   }
 }
 function render(){
  if(!texture||!alive)return;
  depth.fill(-1000);out.fill(0);
  for(let side=0;side<2;side++)for(let skirt=0;skirt<2;skirt++){
    let prev;
    for(let j=0;j<=M;j++){
      let row=[];
      for(let i=0;i<=N;i++){
        row.push(panelGeometry(side,skirt,i/N,j/M,progress,yaw));
        if(i&&j){drawTriangle(prev[i-1],prev[i],row[i],skirt,side);drawTriangle(prev[i-1],row[i],row[i-1],skirt,side)}
      }
      prev=row
    }
  }
  ctx.putImageData(frame,0,0);slider.value=Math.round(progress*100);
  label.textContent=progress<.12?'01  /  Flat panels':progress<.92?'02  /  Joining seams':'03  /  Assembled dress';
  $('.draft').style.setProperty('--labels',clamp01(1-progress*4));
  toggle.textContent=playing?'Pause':progress>=.999?'Replay':'Play';
 }
 function tick(now){
   if(!alive||!playing)return;
   if(now-last>=32){
     const dt=last?Math.min(.08,(now-last)*.001):0;last=now;elapsed+=dt;
     progress=clamp01((elapsed-1.35)/4.4);
     if(progress===1)yaw=-.22+Math.PI*2*clamp01((elapsed-5.75)/9);
     if(elapsed>=14.75)playing=false;
     render();
   }
   if(playing)raf=requestAnimationFrame(tick)
 }
 function pause(){playing=false;cancelAnimationFrame(raf);last=0}
 slider.oninput=()=>{pause();progress=+slider.value/100;elapsed=1.35+progress*4.4;yaw=-.22;render()};
 toggle.onclick=()=>{if(playing){pause();render()}else{if(progress>=.999){elapsed=0;progress=0;yaw=-.22}last=0;playing=true;raf=requestAnimationFrame(tick)}};
 $('#flat').onclick=()=>{slider.value=0;slider.oninput()};
 $('#assembled').onclick=()=>{slider.value=100;slider.oninput()};
 canvas.onpointerdown=e=>{pause();drag=e.clientX;canvas.setPointerCapture(e.pointerId);progress=1;render()};
 canvas.onpointermove=e=>{if(drag!==null){yaw+=(e.clientX-drag)*.014;drag=e.clientX;render()}};
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){pause();progress=1;yaw+=e.key==='ArrowLeft'?-.25:.25;render()}};
 bitmap(patternSrc(d)).then(im=>{
   if(!alive)return;
   const c=document.createElement('canvas');c.width=c.height=1024;
   const t=c.getContext('2d');t.drawImage(im,0,0,1024,1024);texture=t.getImageData(0,0,1024,1024).data;
   render();if(playing)raf=requestAnimationFrame(tick)
 }).catch(()=>{label.textContent='Open the standalone HTML for 3D preview'});
 return ()=>{alive=false;pause()}
}
function panelRoom(d){
 selected=d;
 main.innerHTML=`<article class="panels" style="--ground:${d.colors[0]}">
  <div class="pattern-room">
   <section class="cutcopy"><small>Process / 01</small><h1>Panel <em>system</em></h1>
    <p>See how the print moves from four flat pieces to a one-shoulder dress. The bodice and skirt meet at the waist, then the side seams close around the body.</p>
    <h3>${esc(d.title)}</h3>
    <div class="minirow">${(prints.some(a=>a.id===d.id)?prints:[d,...prints]).map(a=>mini(a,a.id===d.id)).join('')}</div>
    <a class="pill" href="#print/${d.id}/gown">View on model ${arrow('ne')}</a>
   </section>
   <div class="board"><div class="boardtitle"><small id="phase">01 / Flat panels</small><span>Drag to rotate</span></div>
    <div class="draft"><span>Front</span><span>Back</span><canvas tabindex="0" aria-label="Dress assembly in three dimensions. Use left and right arrows to rotate."></canvas></div>
    <div class="timeline"><button id="sew">Play</button><button id="flat">Flat</button><input type="range" min="0" max="100" value="0" aria-label="Assembly progress" id="assembly"><button id="assembled">3D</button></div>
   </div>
  </div>
  <div class="paired"><div><small>Process / 02</small><h2>Coordinated <em>panels</em></h2><p>A wider placement for the body pairs with a narrower repeat for the sleeves. Compare four colourways from the same collection.</p></div>
   <div class="pairswitch"></div><div class="pieces"></div>
  </div>
 </article>${footer()}`;
 $('.minirow').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.look!==d.id)location.hash='#panels/'+b.dataset.look});
 const codes={top12:'12',top14:'14',mulberry:'20',topD8:'D8'};
 function showSet(id){
   const a=findDesign(id);
   $('.pairswitch').innerHTML=Object.keys(codes).map(i=>`<button aria-pressed="${i===id}" data-pair="${i}">${esc(findDesign(i).title)}</button>`).join('');
   $('.pieces').innerHTML=[['Body panel',art(a)],['Sleeve panel',resource('sleeve'+codes[id]+'.webp')]].map(([label,src])=>`<button><img alt="${esc(a.title)} ${label}" src="${src}"><span>${label} ${arrow('ne')}</span></button>`).join('');
   document.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>showSet(b.dataset.pair));
   document.querySelectorAll('.pieces button').forEach(b=>b.onclick=()=>enlarge(b.firstChild.src,b.firstChild.alt))
 }
 showSet(codes[d.id]?d.id:'top12');
 panelStop=makePanels($('.draft canvas'),d)
}
