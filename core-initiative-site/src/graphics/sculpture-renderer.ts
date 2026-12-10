/** Native WebGL sculpture: six lens-shaped shells and a faceted central seed. */
const vertexSource = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute float aGroup;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uProgress;
uniform float uFormation;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vGroup;
mat3 rotateX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rotateY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotateZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){
 float angle=aGroup*1.04719755;
 vec3 p=aPosition,normal=aNormal;
 if(aGroup<5.5){
  vec3 radial=vec3(cos(angle),sin(angle),0.),tangent=vec3(-sin(angle),cos(angle),0.);
  float fold=uFormation*.95,c=cos(fold),s=sin(fold),r=dot(p,radial),h=p.z;
  p=radial*(r*c-h*s)+tangent*dot(p,tangent)+vec3(0.,0.,r*s+h*c);
  float nr=dot(normal,radial),nh=normal.z;
  normal=radial*(nr*c-nh*s)+tangent*dot(normal,tangent)+vec3(0.,0.,nr*s+nh*c);
  p+=vec3(cos(angle),sin(angle),sin(angle*2.)*.35)*(1.-uFormation)*1.25;
 }
 else {p*=.65+.35*uFormation;}
 mat3 rotation=rotateX(-.32+uPointer.y*.12)*rotateY(-.22+uProgress*1.5+uPointer.x*.2)*rotateZ(.30-uProgress*.8);
 float zoom=.74+smoothstep(.72,1.,uProgress)*2.6;
 p=rotation*p*zoom;
 vPosition=p;vNormal=rotation*normal;vGroup=aGroup;
 p.z-=6.4;
 float aspect=uResolution.x/uResolution.y;
 gl_Position=vec4(p.x*2.7/aspect,p.y*2.7,-1.002*p.z-.2002,-p.z);
}`;
const fragmentSource = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vGroup;
void main(){
 vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
 vec3 view=normalize(vec3(0.,0.,6.4)-vPosition);
 vec3 reflected=reflect(-view,n);
 vec3 light=normalize(vec3(-2.,3.,5.));
 float facing=max(dot(n,view),0.);
 float fresnel=pow(1.-facing,2.4);
 float diffuse=max(dot(n,light),0.);
 float strip=pow(max(0.,1.-abs(reflected.x*.65+reflected.y*.55-.2)),16.);
 float secondStrip=pow(max(0.,1.-abs(reflected.y+.48)),24.);
 vec3 pearl=.5+.5*cos(6.28318*(vec3(.04,.31,.57)+facing*.7+vGroup*.025));
 vec3 silver=vec3(.63,.68,.70);
 vec3 base=mix(silver,pearl,.12);
 vec3 colour=base*(.13+diffuse*.66);
 colour+=vec3(.90,.92,.89)*strip*.87;
 colour+=vec3(.48,.58,.72)*secondStrip*.42;
 colour+=mix(vec3(.48,.58,.67),pearl,.35)*fresnel*.48;
 colour+=vec3(1.,.92,.8)*pow(max(dot(reflect(-light,n),view),0.),64.)*.9;
 colour+=vec3(.065,.075,.09);
 gl_FragColor=vec4(pow(colour,vec3(.88)),1.);
}`;

type Vec3 = [number,number,number];
function mesh(){
  const vertices:number[]=[];
  function triangle(a:Vec3,b:Vec3,c:Vec3,group:number,normals?:Vec3[]){
    const u=b.map((v,i)=>v-a[i]),v=c.map((n,i)=>n-a[i]);
    const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const length=Math.hypot(...normal)||1;
    [a,b,c].forEach((point,i)=>vertices.push(...point,...(normals?.[i]??normal.map(n=>n/length)),group));
  }
  for(let group=0;group<6;group++){
    const angle=group*Math.PI/3;
    function point(t:number,turn:number):Vec3{
      const width=Math.pow(Math.max(0,Math.sin(t*Math.PI)),.85),theta=turn*Math.PI*2+t*.55;
      const x=.12+t*1.95,y=Math.cos(theta)*width*.46,z=Math.sin(theta)*width*.30+width*.20;
      return [x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle),z];
    }
    function surface(t:number,turn:number){
      const p=point(t,turn),a=point(Math.max(.0001,t-.0005),turn),b=point(Math.min(.9999,t+.0005),turn),c=point(t,turn-.0005),d=point(t,turn+.0005);
      const u=b.map((v,i)=>v-a[i]),v=d.map((n,i)=>n-c[i]);
      const normal:Vec3=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];
      const length=Math.hypot(...normal)||1;
      return {p,n:normal.map(n=>n/length) as Vec3};
    }
    for(let i=0;i<28;i++)for(let j=0;j<32;j++){
      const a=surface(i/28,j/32),b=surface((i+1)/28,j/32),c=surface((i+1)/28,(j+1)/32),d=surface(i/28,(j+1)/32);
      triangle(a.p,c.p,b.p,group,[a.n,c.n,b.n]);triangle(a.p,d.p,c.p,group,[a.n,d.n,c.n]);
    }
  }
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3,b=(i+1)*Math.PI/3;
    const p:Vec3=[Math.cos(a)*.64,Math.sin(a)*.64,.1],q:Vec3=[Math.cos(b)*.64,Math.sin(b)*.64,.1];
    triangle([0,0,.78],p,q,6);triangle([0,0,-.52],q,p,6);
  }
  return new Float32Array(vertices);
}

export function createSculpture(canvas:HTMLCanvasElement){
  let gl:WebGLRenderingContext|null;
  try { gl=canvas.getContext("webgl",{alpha:true,antialias:true,powerPreference:"low-power",preserveDrawingBuffer:false}); }
  catch { return null; } // Browser or device policy can reject context creation by throwing.
  if(!gl)return null;
  const shaders:WebGLShader[]=[];
  function compile(kind:number,source:string){
    const shader=gl!.createShader(kind);if(!shader)throw new Error("Shader allocation failed.");
    shaders.push(shader);gl!.shaderSource(shader,source);gl!.compileShader(shader);
    if(!gl!.getShaderParameter(shader,gl!.COMPILE_STATUS))throw new Error("Sculpture shader compilation failed.");
    return shader;
  }
  let program:WebGLProgram|null=null,buffer:WebGLBuffer|null=null;
  function dispose(){if(buffer)gl!.deleteBuffer(buffer);if(program)gl!.deleteProgram(program);shaders.forEach(shader=>gl!.deleteShader(shader));}
  try{
    program=gl.createProgram();if(!program)throw new Error("Program allocation failed.");
    gl.attachShader(program,compile(gl.VERTEX_SHADER,vertexSource));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragmentSource));gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error("Sculpture linking failed.");
    gl.useProgram(program);buffer=gl.createBuffer();if(!buffer)throw new Error("Buffer allocation failed.");
    const data=mesh();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    for(const [name,size,offset] of [["aPosition",3,0],["aNormal",3,12],["aGroup",1,24]] as const){
      const location=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,size,gl.FLOAT,false,28,offset);
    }
    const resolution=gl.getUniformLocation(program,"uResolution"),pointer=gl.getUniformLocation(program,"uPointer"),progress=gl.getUniformLocation(program,"uProgress"),formation=gl.getUniformLocation(program,"uFormation");
    gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
    return {
      draw(p:number,x:number,y:number){
        if(gl.isContextLost())return;
        const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
        const dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1_600_000/(rect.width*rect.height)));
        const width=Math.max(1,Math.round(rect.width*dpr)),height=Math.max(1,Math.round(rect.height*dpr));
        if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
        gl.viewport(0,0,width,height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);
        const spread=Math.sin(Math.min(1,p/.70)*Math.PI);
        gl.uniform2f(resolution,width,height);gl.uniform2f(pointer,x,y);gl.uniform1f(progress,p);gl.uniform1f(formation,Math.max(0,Math.min(1,.82-spread*.75+p*.45)));
        gl.drawArrays(gl.TRIANGLES,0,data.length/7);
      },dispose,
    };
  }catch{dispose();return null;}
}
