/* Alles wat beweegt en knalt: confetti, vonken, aftellen, binnenkomen en meetellen */
const STIL=matchMedia("(prefers-reduced-motion:reduce)").matches,VEER="cubic-bezier(.2,1.5,.4,1)",FEEST=["#ff3fa0","#ffc800","#8cf000","#20c8ff","#7a4cff","#ff7a00","#fff"];
const beweeg=(e,k,ms=400,na=0,ease=VEER)=>STIL||!e?null:e.animate(k,{duration:ms,delay:na,easing:ease,fill:"backwards"});
const wacht=ms=>new Promise(r=>setTimeout(r,ms));
const tril=ms=>{try{navigator.vibrate?.(ms)}catch{}};

/* ---------- confetti en vonken: 1 canvas dat alleen draait als er iets te zien is ---------- */
const lucht=maak("canvas",{className:"lucht"}),stukjes=[];let luchtLoopt=0;document.querySelector("#stage").append(lucht);
/* midden van een element, in pixels van het speelveld */
function midden(e){const s=document.querySelector("#stage"),a=s.getBoundingClientRect(),b=e.getBoundingClientRect(),k=a.width/s.offsetWidth;return[(b.left+b.width/2-a.left)/k,(b.top+b.height/2-a.top)/k]}
function strooi(L){if(STIL)return;stukjes.push(...L);if(stukjes.length>700)stukjes.splice(0,stukjes.length-700);if(!luchtLoopt){luchtLoopt=performance.now();requestAnimationFrame(waai)}}
function waai(t){const s=document.querySelector("#stage"),B=s.offsetWidth,H=s.offsetHeight,g=lucht.getContext("2d"),d=Math.min(.04,(t-luchtLoopt)/1000);luchtLoopt=t;if(lucht.width!==B||lucht.height!==H){lucht.width=B;lucht.height=H}g.clearRect(0,0,B,H);
 for(let i=stukjes.length;i--;){const p=stukjes[i];p.na-=d;if(p.na>0)continue;p.t-=d;if(p.t<0||p.y>H+30){stukjes.splice(i,1);continue}const w=Math.exp(-p.rem*d);p.vx*=w;p.vy=p.vy*w+p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;p.a+=p.va*d;
  g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.min(1,p.t*3);g.fillStyle=p.k;
  if(p.ster){const r=p.z*Math.min(1,p.t*3);g.beginPath();for(let j=0;j<10;j++){const q=j%2?r*.45:r,h=j*Math.PI/5;g.lineTo(Math.sin(h)*q,-Math.cos(h)*q)}g.fill()}else{g.scale(1,Math.cos(p.a*2.3+p.f));g.fillRect(-p.z/2,-p.z*.32,p.z,p.z*.64)}g.restore()}
 if(stukjes.length)requestAnimationFrame(waai);else luchtLoopt=0}
const kies1=L=>L[Math.random()*L.length|0];
/* knal vanaf een punt */
function confetti(x,y,n=90,kracht=900){strooi(Array.from({length:n},()=>{const h=Math.random()*Math.PI*2,v=kracht*(.25+Math.random()*.75);return{x,y,vx:Math.cos(h)*v,vy:Math.sin(h)*v-kracht*.35,g:900,rem:2.2,t:1.6+Math.random()*1.2,na:0,a:Math.random()*6,va:(Math.random()-.5)*14,f:Math.random()*6,z:10+Math.random()*10,k:kies1(FEEST),ster:Math.random()<.15}}))}
/* regen van boven */
function regen(sec=4,n=260){const B=document.querySelector("#stage").offsetWidth;strooi(Array.from({length:n},()=>({x:Math.random()*B,y:-20,vx:(Math.random()-.5)*120,vy:120+Math.random()*120,g:160,rem:.5,t:6,na:Math.random()*sec,a:Math.random()*6,va:(Math.random()-.5)*10,f:Math.random()*6,z:11+Math.random()*10,k:kies1(FEEST),ster:Math.random()<.12})))}
function vonken(x,y,n=9){strooi(Array.from({length:n},(_,i)=>{const h=i/n*Math.PI*2+Math.random()*.5,v=170+Math.random()*150;return{x,y,vx:Math.cos(h)*v,vy:Math.sin(h)*v,g:200,rem:3,t:.45+Math.random()*.2,na:0,a:Math.random(),va:6,f:0,z:7+Math.random()*6,k:kies1(["#fff","#ffe040","#c8ff30"]),ster:true}}))}
addEventListener("pointerdown",e=>{const b=e.target.closest?.("button,a.icoon");if(!b||b.disabled||b.closest("#show"))return;const s=document.querySelector("#stage"),a=s.getBoundingClientRect(),k=a.width/s.offsetWidth;vonken((e.clientX-a.left)/k,(e.clientY-a.top)/k)});

/* ---------- kaarten kantelen mee met de muis ---------- */
let schuin=null;
addEventListener("pointermove",e=>{if(STIL||e.pointerType!=="mouse")return;const k=e.target.closest?.(".raak>.kaart,.wissel .kaart,.modus .kaart,.eerst .kaart,.duo .kaart");if(schuin&&schuin!==k)schuin.style.transform="";schuin=k;if(!k)return;const r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;k.style.transform=`perspective(700px) rotateY(${x*22}deg) rotateX(${-y*18}deg)`});

/* ---------- een nieuw scherm komt stuk voor stuk binnen ---------- */
function binnenkomen(delen){let i=0;for(const e of delen){if(e.matches(".terug,.strook"))continue;if(e.matches(".draaischijf"))beweeg(e,[{transform:"translateY(560px) rotate(-60deg)"},{transform:"none"}],700,60,"cubic-bezier(.2,1.2,.4,1)");else if(e.tagName==="H1")beweeg(e,[{transform:"translateY(-120px)"},{transform:"none"}],480);else beweeg(e,[{transform:"translateY(46px) scale(.9)",opacity:0},{transform:"none",opacity:1}],420,60+60*i++)}}

/* getal telt op */
function telOp(e,van,naar,ms=700,tik){if(STIL||van===naar){e.textContent=naar;return}e.textContent=van;const t0=performance.now();let v=van;(function f(){if(!e.isConnected)return;const p=Math.min(1,(performance.now()-t0)/ms),n=Math.round(van+(naar-van)*p);if(n!==v){v=n;e.textContent=n;tik?.(p)}if(p<1)requestAnimationFrame(f);else beweeg(e,[{scale:1.7},{scale:1}],350)})()}

/* ---------- 3, 2, 1 ---------- */
async function aftellen(P,W){const ms=aftellen.ms??850;if(!ms)return;
 const cijfer=maak("div",{className:"cijfer"}),links=maak("div",{className:"tel-l"},maak("img",{src:los(P.id),alt:"",className:VOL.includes(P.id)?"heelvol":""}),plaat(P.naam,"",300,44)),rechts=maak("div",{className:"tel-r"},W?maak("img",{src:los(W.id),alt:"",className:VOL.includes(W.id)?"heelvol":""}):maak("b",{textContent:"?"}),plaat(W?W.naam:"Wie is dit?","",300,44)),o=maak("div",{className:"aftel"},maak("i"),links,rechts,cijfer);
 let door,klaar=false;const sla=()=>{klaar=true;door?.()},toets=e=>{if(!e.repeat&&[" ","Enter","ArrowRight"].includes(e.key)){e.preventDefault();sla()}};o.onclick=sla;document.querySelector("#stage").append(o);addEventListener("keydown",toets);
 beweeg(o,[{clipPath:"circle(0% at 50% 60%)"},{clipPath:"circle(120% at 50% 60%)"}],380,0,"ease-in");beweeg(links,[{transform:"translateX(-700px) rotate(-30deg)"},{transform:"none"}],600,150);beweeg(rechts,[{transform:"translateX(700px) rotate(30deg)"},{transform:"none"}],600,300);
 for(const[i,t]of["3","2","1","Los!"].entries()){if(klaar)break;o.dataset.n=i;cijfer.replaceChildren(tekst(t,{stijl:i===3?"lime":"wit",z:i===3?230:400,max:document.querySelector("#stage").offsetWidth*.86,r:[-6,5,-4,-5][i]}));beweeg(cijfer,[{transform:"scale(3.2)",opacity:0},{transform:"scale(.88)",opacity:1,offset:.45},{transform:"scale(1)"}],380,0,"ease-out");geluid.tel(i);tril(i===3?120:40);if(i===3)confetti(...midden(cijfer),120,1100);
  await new Promise(r=>{door=r;setTimeout(r,i===3?ms*.7:ms)})}
 removeEventListener("keydown",toets);o.style.pointerEvents="none";
 /* de voorstelling staat er al onder: het doek gaat open */
 const a=()=>{const w=beweeg(o,[{clipPath:"circle(120% at 50% 60%)"},{clipPath:"circle(0% at 50% 50%)"}],380,0,"ease-in");if(w)w.onfinish=()=>o.remove();else o.remove()};setTimeout(a,30)}
