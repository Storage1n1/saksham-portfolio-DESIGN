// Parametric cloth mesh. Positions, moving normals, light and occlusion are evaluated per vertex.
// The software rasterizer keeps the same folds on machines without WebGL.
function fabric(canvas, url) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
  const W=gl?158:85,H=gl?159:79,N=(W+1)*(H+1),data=new Float32Array(N*7),indices=new Uint16Array(W*H*6);
  const sin=Math.sin,cos=Math.cos,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  let image,raf,stopped=false,motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phaseTime=0,t=2.35,last=0,px=0,py=0,tx=0,ty=0,context,draw,pixels,frame,zbuf,texture,request=0;
  for(let j=0,k=0;j<=H;j++) for(let i=0;i<=W;i++) {
    const a=j*(W+1)+i,b=a+W+1;
    data[7*a+3]=i/W;data[7*a+4]=j/H;
    if(i<W && j<H){indices.set([a,b,a+1,b,b+1,a+1],k);k+=6}
  }
  if(gl) {
    const program=gl.createProgram();
    function shader(type,source){
      let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s);
    }
    shader(gl.VERTEX_SHADER,'attribute vec3 pos; attribute vec2 uv,light; varying vec2 v,l; void main(){gl_Position=vec4(pos.x/500.-1.,1.-pos.y/450.,-pos.z/600.,1.);v=uv;l=light;}');
    shader(gl.FRAGMENT_SHADER,`precision highp float;
    uniform sampler2D art; varying vec2 v,l;
    void main(){
     vec3 base=texture2D(art,v).rgb;
     vec2 edge=min(v,1.-v);
     float e=min(edge.x,edge.y);
     float hem=smoothstep(.002,.003,e)-smoothstep(.003,.005,e);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
     float thread=sin(v.y*3850.)*sin(v.x*2980.);
     vec3 col=base*(l.x+.024*thread+grain*.065)+l.y*vec3(.89,.91,1.)+hem*.09+grain*.018;
     gl_FragColor=vec4(col,1.);
    }`);
    gl.linkProgram(program);gl.useProgram(program);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    for(let [name,n,offset] of [['pos',3,0],['uv',2,12],['light',2,20]]){
      const l=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,28,offset)
    }
    gl.enable(gl.DEPTH_TEST);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    for(const p of [gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_S])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    draw=()=>{gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)};
  } else {context=canvas.getContext('2d');draw=software}
  function software(){
    let w=canvas.width,h=canvas.height,s=w/1000,out=frame.data;
    out.fill(0);zbuf.fill(-999);
    for(let k=0;k<indices.length;k+=3){
      const a=indices[k]*7,b=indices[k+1]*7,c=indices[k+2]*7;
      let x=data[a]*s,y=data[a+1]*s,bx=data[b]*s-x,by=data[b+1]*s-y,cx=data[c]*s-x,cy=data[c+1]*s-y;
      let area=bx*cy-by*cx;if(Math.abs(area)<.001)continue;
      let x0=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),y0=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),x1=Math.min(w-1,x+Math.max(0,bx,cx)),y1=Math.min(h-1,y+Math.max(0,by,cy));
      for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
        let r=((i-x)*cy-(j-y)*cx)/area,q=((j-y)*bx-(i-x)*by)/area,p=1-q-r;
        if(Math.min(p,r,q)<-.0001)continue;
        let z=p*data[a+2]+r*data[b+2]+q*data[c+2],n=i+j*w;
        if(z<zbuf[n])continue;zbuf[n]=z;
        let u=1023*(p*data[a+3]+r*data[b+3]+q*data[c+3]),v=1023*(p*data[a+4]+r*data[b+4]+q*data[c+4]);
        let id=((u|0)+(v|0)*1024)*4,m=p*data[a+5]+r*data[b+5]+q*data[c+5],l=(p*data[a+6]+r*data[b+6]+q*data[c+6])*244;
        for(let ch=0;ch<3;ch++)out[n*4+ch]=pixels[id+ch]*m+l;
        out[n*4+3]=255;
      }
    }
    context.putImageData(frame,0,0)
  }
  function mesh(){
    for(let k=0;k<data.length;k+=7){
      let u=data[k+3],v=data[k+4],a=u-.5;
      let phase=t*.65-5*v,flare=Math.pow(v,3);
      let f=u+.036*sin(6*v+3*u+t*.55)+.06*sin(4*u+3*v-1+t*.62)+.025*px*sin(v*5);
      let s=6.283185*f;
      let ripple=sin(3.6*s+phase*.47)+.42*sin(6.1*s-3*v+t*.53)+.14*sin(10.8*s+4*v-t*.46);
      let bow=sin(6.3*v+u*3-t*.6);
      let x=1130-719*v+a*(558-208*sin(v*3.14))+43*bow-30*sin(4*u-v*5+t*.45);
      let y=316+297*v+a*486-97*sin(4.8*v+1.9*u-.44+t*.37)+32*sin(9*u+4*v+t*.5);
      let z=58*ripple+104*sin(2*s-v*3+t*.55)+85*bow;
      x+=ripple*(22+26*flare)+px*21+z*px*.16;
      y+=ripple*(31+8*flare)+py*20+z*py*.15;
      data[k]=x<255?255-143*Math.tanh((255-x)/143):x;data[k+1]=y<130?130-104*Math.tanh((130-y)/104):y>749?749+131*Math.tanh((y-749)/131):y;data[k+2]=z;
    }
    for(let k=0;k<data.length;k+=7){
      let i=k/7%(W+1),j=Math.floor(k/7/(W+1));
      let r=i<W?k+7:k,l=i?k-7:k,b=j<H?k+(W+1)*7:k,h=j?k-(W+1)*7:k;
      let ax=data[r]-data[l],ay=data[r+1]-data[l+1],az=data[r+2]-data[l+2],bx=data[b]-data[h],by=data[b+1]-data[h+1],bz=data[b+2]-data[h+2];
      let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,L=(nz<0?-1:1)/Math.sqrt(nx*nx+ny*ny+nz*nz+.00001);
      nx*=L;ny*=L;nz*=L;
      let soft=clamp(.74+data[k+2]*.0021,.24,1),diffuse=clamp(-.36*nx-.58*ny+.73*nz);
      let spec=clamp(-.24*nx-.45*ny+.86*nz);
      data[k+5]=(.37+.83*diffuse)*(.53+.61*soft);
      data[k+6]=soft*(.17*spec**17+.05*spec**3+.068*(1-nz)**3);
    }
    draw()
  }
  function resize(){
    const w=gl?Math.min(2100,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio))):Math.min(940,Math.round(canvas.clientWidth*1.15));
    canvas.width=Math.max(2,w);canvas.height=Math.round(canvas.width*.9);
    if(gl)gl.viewport(0,0,canvas.width,canvas.height);
    else {frame=context.createImageData(canvas.width,canvas.height);zbuf=new Float32Array(canvas.width*canvas.height)}
    if(image)mesh();
  }
  function load(src){
    let next=new Image(),ticket=++request;
    next.onload=()=>{
      if(stopped||ticket!==request)return;
      let tex=document.createElement('canvas');tex.width=tex.height=gl?2048:1024;
      let ct=tex.getContext('2d');ct.drawImage(next,0,0,tex.width,tex.height);
      if(gl){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex);gl.generateMipmap(gl.TEXTURE_2D)}
      else pixels=ct.getImageData(0,0,1024,1024).data;
      image=next;mesh();canvas.classList.add('ready');
    };
    next.src=src;
  }
  function animate(now){
    if(stopped)return;
    if(motion&&image&&!document.hidden&&scrollY<innerHeight&&now-last>(gl?24:49)){
      phaseTime+=Math.min(.06,(now-last)*.001);t=2.35+1.65*Math.sin(phaseTime*.39)+.24*Math.sin(phaseTime*.85);last=now;px+=(tx-px)*.075;py+=(ty-py)*.075;mesh()
    }
    raf=requestAnimationFrame(animate)
  }
  function move(e){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}
  resize();load(url);raf=requestAnimationFrame(animate);
  addEventListener('resize',resize);addEventListener('pointermove',move);
  return {load,get playing(){return motion},toggle(){motion=!motion},destroy(){stopped=true;cancelAnimationFrame(raf);removeEventListener('resize',resize);removeEventListener('pointermove',move);gl?.getExtension('WEBGL_lose_context')?.loseContext()}};
}