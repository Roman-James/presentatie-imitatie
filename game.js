const $=s=>document.querySelector(s), el=(t,p={})=>Object.assign(document.createElement(t),p);
const foto=(p,n)=>`img/slides/${p.id}-${n}.jpg`, kop=w=>`img/wie/${w.id}.png`, tijd=s=>`${s/60|0}:${String(s%60).padStart(2,"0")}`;
const OPSLAG="nadoen-v1";
let S={spelers:[],beurt:0,duur:120,op1:[],op2:[],krabbels:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(OPSLAG)))}catch{}
const bewaar=()=>{try{localStorage.setItem(OPSLAG,JSON.stringify(S))}catch{}};

/* ---------- scherm ---------- */
function pas(){const k=Math.min(innerWidth/1280,innerHeight/720);$("#stage").style.transform=`scale(${k}) translate(-50%,-50%)`}
addEventListener("resize",pas);pas();
const uur=()=>$("#uur").textContent=new Date().toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"});uur();setInterval(uur,5000);
["shrek","puber","arnold","maxima","oom","yoda","trump"].forEach(id=>$("#koppen").append(el("img",{src:`img/wie/${id}.png`,alt:""})));

/* ---------- geluid ---------- */
let ac;const geluid=()=>{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();return ac};
function toon(f,d=.08,v=.05,t=0,type="square"){try{const a=geluid(),o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d)}catch{}}
const tada=()=>[523,659,784,1047].forEach((f,i)=>toon(f,.3,.07,i*.11));
const LIED=[["Hamsterdans","0 4 7 4 9 7 4 7 5 9 12 9 7 4 2 -",190],["Breezer Beat","0 - 0 3 - 0 5 3 0 - 0 7 - 5 3 -",150],["xXx_l0ve_xXx","12 11 7 4 9 7 4 0 5 4 2 0 7 5 4 2",240]];
let lied=0,speelt=false,tik=0,klokje;
function noot(){const[,n]=LIED[lied],r=n.split(" "),x=r[tik%16],v=$("#show").hidden?.025:0;if(v){if(x!=="-")toon(440*2**((+x-9)/12),.15,v);if(tik%4===0)toon(110*2**((tik%32<16?3:8)/12)/1.0,.2,v*1.6,0,"triangle")}
 tik++;const c=$("#eq").getContext("2d");c.clearRect(0,0,60,30);for(let i=0;i<10;i++){const h=3+Math.random()*26;c.fillStyle=`hsl(${120-h*4} 100% 50%)`;c.fillRect(i*6,30-h,5,h)}}
function muziek(aan){speelt=aan;clearInterval(klokje);if(aan)klokje=setInterval(noot,LIED[lied][2]);$("#liedje").textContent=LIED[lied][0];$("#muziekstatus").textContent=aan?"speelt nu ♪":"uit";$("#speel").textContent=aan?"❚❚":"►"}

/* ---------- raderen ---------- */
const KLEUR=["#ff4fa8","#ffd21e","#3fa9f5","#7ed321","#ff8a1a","#b05cff"];
function rad(id,lijst,src,op){
 const c=$(id),g=c.getContext("2d"),plaat=lijst.map(x=>{const i=new Image();i.onload=()=>teken();i.src=src(x);return i}),stap=Math.PI*2/lijst.length;let hoek=0;
 function teken(){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,330,330);g.translate(165,165);
  lijst.forEach((x,i)=>{g.save();g.rotate(hoek+i*stap);const weg=S[op].includes(x.id);
   g.beginPath();g.moveTo(0,0);g.arc(0,0,158,-Math.PI/2-stap/2,-Math.PI/2+stap/2);g.closePath();g.fillStyle=weg?"#bbb":KLEUR[i%6];g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke();
   if(plaat[i].naturalWidth){const p=plaat[i],m=Math.min(p.naturalWidth,p.naturalHeight);g.imageSmoothingEnabled=false;g.globalAlpha=weg?.25:1;g.drawImage(p,(p.naturalWidth-m)/2,(p.naturalHeight-m)/3,m,m,-17,-151,34,34);g.drawImage(p,(p.naturalWidth-m)/2,(p.naturalHeight-m)/3,m,m,-11,-111,22,22)}g.restore()});
  g.beginPath();g.arc(0,0,158,0,7);g.lineWidth=7;g.strokeStyle="#f58410";g.stroke();
  g.beginPath();g.arc(0,0,38,0,7);g.fillStyle="#fff";g.fill();g.lineWidth=5;g.stroke();g.fillStyle="#ff2fa0";g.font="44px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("♥",0,3)}
 teken();
 return{teken,draai(i,ms){return new Promise(k=>{const van=hoek,vol=Math.PI*2;let naar=-i*stap+(Math.random()-.5)*stap*.6;while(naar<van+vol*5)naar+=vol;const t0=performance.now();let vorig=0;
  (function f(){const p=Math.min(1,(performance.now()-t0)/ms);hoek=van+(naar-van)*(1-(1-p)**3.2);const n=Math.floor(hoek/stap);if(n!==vorig){vorig=n;toon(900,.03,.03)}teken();p<1?requestAnimationFrame(f):(toon(200,.2,.08),k())})()})}}
}
const R1=rad("#rad1",PRESENTATIES,p=>foto(p,1),"op1"),R2=rad("#rad2",PERSONAGES,kop,"op2");
function kies(lijst,op){let over=lijst.filter(x=>!S[op].includes(x.id));if(!over.length){S[op]=[];over=lijst}return over[Math.random()*over.length|0]}

/* ---------- spelers ---------- */
const nu=()=>S.spelers.length?S.spelers[S.beurt%S.spelers.length]:{naam:"Jij",kop:"kleuter"};
function toonThuis(){const s=nu();$("#mijnnaam").textContent=s.naam;$("#mijnfoto").src=`img/wie/${s.kop}.png`;$("#pad").textContent=s.naam.toLowerCase().replace(/\s+/g,"-")+"-xx";
 $("#tijden").replaceChildren(...[60,120,180].map(d=>el("button",{textContent:d/60+" min",className:S.duur===d?"aan":"",onclick(){S.duur=d;bewaar();toonThuis()}})));
 const score=n=>S.krabbels.filter(k=>k.naam===n).reduce((a,k)=>a+k.info+k.imp,0);
 $("#top").replaceChildren(...[...S.spelers].map(p=>[p,score(p.naam)]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([p,n])=>{const l=el("li");l.append(el("img",{src:`img/wie/${p.kop}.png`,alt:""}),el("span",{textContent:p.naam}),el("b",{textContent:n+" ♥"}));return l}))}
const volgende=()=>{if(S.spelers.length)S.beurt=(S.beurt+1)%S.spelers.length;bewaar();toonThuis()};

/* ---------- vensters ---------- */
let dichtMag=true;
function venster(titel,...inhoud){const v=el("div",{className:"venster"}),t=el("div",{className:"xp-title"}),b=el("div",{className:"binnen"});t.append(el("span",{textContent:titel}));if(dichtMag){const x=el("button",{className:"xb rood",textContent:"×",onclick:dicht});x.setAttribute("aria-label","Sluiten");t.append(x)}b.append(...inhoud);v.append(t,b);$("#laag").replaceChildren(v);$("#laag").hidden=false;toon(660,.1,.04)}
const dicht=()=>{$("#laag").hidden=true;dichtMag=true};
const knop=(tekst,onclick,saai)=>el("button",{className:"knop"+(saai?" saai":""),textContent:tekst,onclick});

function vrienden(){
 const f=el("form",{className:"wie-in"}),i=el("input",{placeholder:"naam",maxLength:14}),lijst=el("div",{className:"vriendjes"});f.append(i,el("button",{className:"knop",textContent:"+"}));
 const toon2=()=>lijst.replaceChildren(...S.spelers.map((s,n)=>{const b=el("button",{title:"Weghalen",onclick(){S.spelers.splice(n,1);if(n<S.beurt)S.beurt--;if(S.beurt>=S.spelers.length)S.beurt=0;bewaar();toon2();toonThuis()}});b.append(el("img",{src:`img/wie/${s.kop}.png`,alt:""}),s.naam);return b}));
 f.onsubmit=e=>{e.preventDefault();const naam=i.value.trim();if(!naam||S.spelers.some(s=>s.naam.toLowerCase()===naam.toLowerCase()))return i.select();const vrij=PERSONAGES.filter(p=>!S.spelers.some(s=>s.kop===p.id)),bron=vrij.length?vrij:PERSONAGES;S.spelers.push({naam,kop:bron[Math.random()*bron.length|0].id});i.value="";bewaar();toon2();toonThuis();toon(880,.1)};
 toon2();venster("Wie doen er mee?",f,lijst,knop("Klaar!",dicht));i.focus()}

function krabbels(){const l=el("div",{className:"lijst"});l.append(...S.krabbels.slice().reverse().map(k=>{const p=PRESENTATIES.find(x=>x.id===k.over),w=PERSONAGES.find(x=>x.id===k.als),d=el("div",{className:"krab"}),t=el("div");t.append(el("b",{textContent:k.naam}),el("br"),`${p?.naam} als ${w?.naam}`);d.append(el("img",{src:`img/wie/${k.als}.png`,alt:""}),t,el("i",{textContent:`🧠 ${k.info}  🎭 ${k.imp}`}));return d}));
 if(!S.krabbels.length)l.append(el("p",{className:"vraag",textContent:"Nog niks :("}));venster("Krabbels",l,knop("Oké",dicht))}

/* ---------- beurt ---------- */
let P,W;
async function draai(){if($("#draai").disabled)return;$("#draai").disabled=true;geluid();
 if(S.op1.length>=PRESENTATIES.length)S.op1=[];if(S.op2.length>=PERSONAGES.length)S.op2=[];
 P=kies(PRESENTATIES,"op1");W=kies(PERSONAGES,"op2");
 await Promise.all([R1.draai(PRESENTATIES.indexOf(P),3600),R2.draai(PERSONAGES.indexOf(W),5200)]);await new Promise(r=>setTimeout(r,500));$("#draai").disabled=false;tada();uitslag()}
function uitslag(){const d=el("div",{className:"duo"}),fig=(src,t,k)=>{const f=el("figure"),c=el("figcaption");c.append(el("span",{className:"glit "+k,textContent:t}));f.append(el("img",{src,alt:""}),c);return f};
 d.append(fig(foto(P,1),P.naam,"blauw"),el("div",{className:"als",textContent:"als"}),fig(kop(W),W.naam,""));
 dichtMag=false;venster(nu().naam+" is aan de beurt!",d,el("div",{className:"pak",textContent:`Pak papiertje ${PRESENTATIES.indexOf(P)+1} en kaartje ${PERSONAGES.indexOf(W)+1}`}),knop("START ►",begin),knop("Nog een keer draaien",()=>{dicht();draai()},true))}

/* ---------- presentatie ---------- */
let dia=0,rest=0,teller,einde=0;
const PLEK=[[[340,150,600,440],[640,20],[70,300],[1090,60]],[[60,160,560,410],[640,24],[760,330],[1020,190]],[[660,160,560,410],[640,24],[90,200],[390,340]],[[350,180,580,410],[640,28],[110,200],[1040,350]],[[90,40,600,430],[640,496],[800,60],[1040,250]]];
function toonDia(){let kleur=(PRESENTATIES.indexOf(P)+dia)%5;if(kleur===2&&["roze","hartjes","ruit"].includes(P.bg))kleur=1;
 const[t]=P.slides[dia],[[x,y,b,h],[tx,ty],s1,s2]=PLEK[dia],d=el("div",{className:`dia bg-${P.bg}`}),st=[...new Intl.Segmenter("nl",{granularity:"grapheme"}).segment(P.emo)].map(x=>x.segment);
 const f=el("img",{className:"foto",src:foto(P,dia+1),alt:""});f.style.cssText=`left:${x}px;top:${y}px;width:${b}px;height:${h}px;rotate:${[-3,4,-5,3,-4][dia]}deg`;
 const k=el("h1",{className:"wa w"+kleur,textContent:t});
 const plak=([l,b],n)=>{const s=el("div",{className:"sticker",textContent:st[n%st.length]});s.style.cssText=`left:${l}px;top:${b}px;animation-delay:-${n*.5}s`;return s};
 d.append(f,plak(s1,0),plak(s2,1),k);$("#slide").replaceChildren(d);
 const m=Math.min(1,1180/k.offsetWidth);k.style.cssText=`top:${ty}px;scale:${m};translate:${-k.offsetWidth*m/2}px 0;rotate:${[-2,2,-2,2,-1][dia]}deg`;
 $("#nr").textContent=`${dia+1}/${P.slides.length}`}
function begin(){dicht();dia=0;rest=S.duur;S.op1.push(P.id);S.op2.push(W.id);bewaar();$("#pagina").inert=true;$("#show").hidden=false;$("#show").classList.remove("haast");$("#showwie").src=kop(W);$("#shownaam").textContent="als "+W.naam;$("#showspeler").textContent=nu().naam;$("#vensternaam").textContent=`${P.naam}.ppt - Microsoft PowerPoint`;
 toonDia();einde=Date.now()+rest*1000;klok();clearInterval(teller);teller=setInterval(klok,200);document.activeElement?.blur()}
function klok(){const r=Math.max(0,Math.ceil((einde-Date.now())/1000));if(r!==rest&&r<=10&&r>0)toon(r<4?1200:800,.12,.08);rest=r;$("#klok").textContent=tijd(r);$("#tijdvul").style.width=r/S.duur*100+"%";$("#show").classList.toggle("haast",r<=10);if(!r)stop(true)}
function stop(op){if(!teller)return;clearInterval(teller);teller=null;if(op){$("#slide").append(Object.assign(el("div",{className:"toeter"}),{innerHTML:'<span class="glit goud">TIJD!!</span>'}));[0,.35,.7].forEach(t=>toon(180,.3,.15,t,"sawtooth"));setTimeout(cijfer,2000)}else{tada();cijfer()}}
const blader=n=>{if(!teller)return;const v=dia+n;if(v<0||v>=P.slides.length)return;dia=v;toon(500+n*100,.06);toonDia()};
function cijfer(){let info=0,imp=0;const klaar=knop("Krabbel plaatsen!",()=>{S.krabbels.push({naam:nu().naam,over:P.id,als:W.id,info,imp});dicht();thuis();volgende()});klaar.disabled=true;klaar.style.opacity=.4;
 const rij=(v,zet)=>{const r=el("div"),h=el("div",{className:"hartjes"});r.append(el("div",{className:"vraag",textContent:v}),h);for(let i=1;i<=5;i++){const b=el("button",{textContent:"♥",onclick(){zet(i);[...h.children].forEach((c,j)=>c.classList.toggle("aan",j<i));toon(400+i*120,.12);if(info&&imp){klaar.disabled=false;klaar.style.opacity=1}}});b.setAttribute("aria-label",i+" hartjes");h.append(b)}return r};
 dichtMag=false;venster(`${nu().naam}: ${P.naam} als ${W.naam}`,rij("🧠 Iets geleerd?",n=>info=n),rij("🎭 Leek het?",n=>imp=n),el("br"),klaar)}
function thuis(){$("#show").hidden=true;$("#pagina").inert=false;$("#slide").replaceChildren();$("#vensternaam").textContent="Nadoen! - Windows Internet Explorer";R1.teken();R2.teken();toonThuis()}

function opnieuw(){venster("Opnieuw beginnen?",el("p",{className:"vraag",textContent:"Alle hartjes weg?"}),el("br"),knop("Ja, alles weg",()=>{S.op1=[];S.op2=[];S.krabbels=[];S.beurt=0;bewaar();dicht();R1.teken();R2.teken();toonThuis()}),knop("Nee!!",dicht,true))}
const DOE={vrienden,krabbels,opnieuw,volgende,terug:()=>blader(-1),verder:()=>blader(1),klaar:()=>stop(false),scherm:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),
 speel:()=>muziek(!speelt),vorig(){lied=(lied+2)%3;muziek(true)},volgend(){lied=(lied+1)%3;muziek(true)}};
document.addEventListener("click",e=>{const d=e.target.closest("[data-doe]")?.dataset.doe;if(!d)return;if($("#draai").disabled&&["vrienden","krabbels","opnieuw","volgende"].includes(d))return;DOE[d]()});
$("#draai").onclick=draai;$("#slide").onclick=()=>blader(1);
addEventListener("keydown",e=>{if($("#show").hidden||!teller)return;if(["ArrowRight","PageDown"," ","Enter"].includes(e.key)){e.preventDefault();blader(1)}else if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();blader(-1)}});
toonThuis();if(!S.spelers.length)vrienden();
