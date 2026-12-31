/* De achtergrond naast de slides: verf die langzaam ronddraait, in grote pixels. Draait alleen tijdens een presentatie. */
const kolk=(()=>{const c=document.querySelector(".crt canvas"),g=c.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});if(!g)return{start(){}};
const VERF=`precision highp float;uniform vec2 maat;uniform float t,rood;
void main(){
 vec2 p=(gl_FragCoord.xy-.5*maat)/maat.y;float r=length(p);
 /* draaikolk: de verf wordt in lange slierten rondgetrokken */
 float h=atan(p.y,p.x)+t*.05+3.6*log(r+.35)+.2*sin(t*.06);
 vec2 q=vec2(cos(h),sin(h))*(r+.25)*4.2;
 /* een paar keer roeren, elke keer een stukje gedraaid */
 for(int i=0;i<5;i++){float n=float(i);q+=.62*vec2(sin(1.25*q.y+n*1.9+t*.12),cos(1.1*q.x-n*1.3-t*.10));q=mat2(.86,.51,-.51,.86)*q*1.09;}
 /* drie verfkleuren met een zachte maar duidelijke rand, en een lichte glans langs de rand */
 float v=.5+.5*sin(q.x*.95+sin(q.y*.6)),u=.5+.5*sin(q.y*.8-q.x*.35+1.);
 float a=smoothstep(.50,.60,v),b=smoothstep(.60,.70,u)*(1.-.55*a),l=smoothstep(.10,.0,abs(v-.57));
 vec3 donker=mix(vec3(.040,.026,.080),vec3(.07,.012,.03),rood),paars=mix(vec3(.20,.095,.38),vec3(.40,.05,.10),rood),blauw=mix(vec3(.05,.175,.30),vec3(.22,.03,.06),rood);
 vec3 k=mix(donker,blauw,b);k=mix(k,paars,a*.85);k*=.8+.35*v;k+=l*.07*vec3(.8,.65,1.);
 gl_FragColor=vec4(k,1.);}`;
const S=(t,b)=>{const s=g.createShader(t);g.shaderSource(s,b);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(s));return s},P=g.createProgram();
g.attachShader(P,S(g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));g.attachShader(P,S(g.FRAGMENT_SHADER,VERF));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return{start(){}};g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,"a");g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),um=U("maat"),ut=U("t"),ur=U("rood");let loopt=false,vorig=0,rood=0;const t0=Math.random()*400,stil=matchMedia("(prefers-reduced-motion:reduce)");c.classList.add("aan");
function beeld(nu){if(!document.body.classList.contains("toont")){loopt=false;return}requestAnimationFrame(beeld);if(nu-vorig<30)return;const d=Math.min(.1,(nu-vorig)/1000);vorig=nu;
 const w=Math.round(innerWidth/4),h=Math.round(innerHeight/4);if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
 const haast=!!document.querySelector("#show.bijna");rood+=((haast?1:0)-rood)*Math.min(1,d*2);
 g.uniform2f(um,w,h);g.uniform1f(ut,t0+(stil.matches?0:nu/1000));g.uniform1f(ur,rood);g.drawArrays(g.TRIANGLES,0,3)}
return{start(){if(!loopt){loopt=true;vorig=0;requestAnimationFrame(beeld)}}}})();
