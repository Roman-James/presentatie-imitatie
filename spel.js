const $=s=>document.querySelector(s),OPSLAG="presentatie-imitatie";
const leeg=()=>({modus:"klassiek",namen:["","","",""],minuten:2,rondes:1,schudden:true,actief:false,spelers:[],beurt:0,op1:[],op2:[],geteld:false});
const lees=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},schrijf=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let S={...leeg(),...lees(OPSLAG,{})};const bewaar=()=>schrijf(OPSLAG,S);
PRESENTATIES.forEach((p,i)=>p.nr=i+1);PERSONAGES.forEach((w,i)=>w.nr=i+1);
const wie=id=>PERSONAGES.find(w=>w.id===id),DIER="hamsters dinos goudvissen pizza flamingos octopussen eieren cactussen tractors slakken pinguins kabouters koeien haaien duiven wc".split(" "),beeld=i=>DIER[i%16];
const MODI={
 klassiek:{naam:"Klassiek",uitleg:"Iedereen ziet wie je nadoet",beeld:"trump"},
 raad:{naam:"Raad wie",uitleg:"Alleen jij weet wie je nadoet",beeld:"queen"},
 trein:{naam:"Sneltrein",uitleg:"1 minuut, slides gaan vanzelf",beeld:"verstappen"}};

/* ---------- geluid ---------- */
let ac,aan=true;
const toon=(f,d=.1,v=.05,t=0,s="square",naar)=>{if(!aan)return;try{ac??=new AudioContext();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),b=ac.currentTime+t;o.type=s;o.frequency.setValueAtTime(f,b);if(naar)o.frequency.exponentialRampToValueAtTime(naar,b+d);g.gain.setValueAtTime(v,b);g.gain.exponentialRampToValueAtTime(.0001,b+d);o.connect(g).connect(ac.destination);o.start(b);o.stop(b+d)}catch{}};
const ruis=(d,v,t=0,hz=1500)=>{if(!aan)return;try{ac??=new AudioContext();const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type="bandpass";f.frequency.value=hz;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+t)}catch{}};
const geluid={overgang(){[()=>ruis(.6,.35),()=>toon(1800,.35,.05,0,"sawtooth",200),()=>toon(180,.4,.07,0,"sine",700),()=>{for(let i=0;i<8;i++)ruis(.04,.3,i*.07,3000)}][Math.random()*4|0]()},piep:()=>toon(900,.12,.06),alarm:()=>[0,.35,.7].forEach(t=>toon(170,.3,.12,t,"sawtooth")),applaus(){for(let i=0;i<45;i++)ruis(.05,.25,Math.random()*1.6,900+Math.random()*2500)},tada:()=>[523,659,784,1047].forEach((f,i)=>toon(f,.3,.05,i*.1)),klik:()=>toon(700,.06,.04)};

/* ---------- bouwstenen ---------- */
const pas=()=>{const k=Math.min(innerWidth/1280,innerHeight/720);$("#stage").style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener("resize",pas);pas();
const div=(k,...x)=>maak("div",{className:k},...x),druk=(k,f,...x)=>maak("button",{className:k,onclick(){geluid.klik();f()}},...x);
const oval=(t,f,k="")=>druk("oval "+k,f,maak("span",{textContent:t})),pil=(t,f,k="")=>druk("pil "+k,f,maak("span",{textContent:t}));
const plaatje=(id,k="")=>maak("img",{src:los(id),alt:"",className:"los "+k});
const speler=()=>S.spelers[S.beurt%S.spelers.length],totaal=()=>S.spelers.length*S.rondes,bezig=()=>S.spelers.length&&S.beurt<totaal();
const spelerkaart=(p,o)=>kaart({naam:p.naam,beeld:beeld(p.foto)},{regels:[],...o});
function toonScherm(naam,...inhoud){const s=$("#scherm");s.className="s-"+naam;s.replaceChildren(...inhoud)}
const plek=p=>1+S.spelers.filter(x=>x.punten>p.punten).length,opStand=()=>[...S.spelers].sort((a,b)=>b.punten-a.punten);

/* ---------- homepage ---------- */
const ICO={kaarten:'<rect x="6" y="8" width="28" height="42" rx="4" transform="rotate(-12 20 30)"/><rect x="26" y="6" width="28" height="42" rx="4" transform="rotate(10 40 28)" stroke="#65349c" stroke-width="3"/>',papier:'<path d="M8 4h34l12 12v36H8z"/><path d="M15 20h30M15 29h32M15 38h22" stroke="#65349c" stroke-width="4"/>',uitleg:'<path d="M4 4h56v34H32L18 52V38H4z"/><path d="M25 14c4-5 15-3 13 3-1 4-6 4-6 8M32 29v4" stroke="#65349c" stroke-width="5" fill="none"/>',ster:'<path d="M32 2l9 19 21 3-15 15 4 21-19-10-19 10 4-21L2 24l21-3z"/>'};
const icoon=(i,t,k,f)=>{const e=typeof f==="string"?maak("a",{href:f,target:"_blank"}):maak("button",{onclick(){geluid.klik();f()}});e.className="icoon "+k;e.innerHTML=`<svg width="64" height="56" viewBox="0 0 64 56" fill="#fff" aria-hidden="true">${ICO[i]}</svg><span>${t}</span>`;return e};
function home(){S.actief=false;const strook=div("strook",...["maxima","ramsay","vader","rutte","paris","borat","queen","verstappen","mario"].map(i=>div("",plaatje(i))));
 const speel=druk("speel",kies,tekst("Spelen!",{stijl:"paars",z:104,r:-5}),maak("small",{textContent:"24 onderwerpen"}));
 toonScherm("home",strook,div("motto",tekst("Echte onderwerpen. Nep",{stijl:"rond",z:29}),tekst("beroemdheden!",{z:46,r:-3})),
  div("waaier",kaart(wie("einstein"),{r:19}),kaart(wie("elvis"),{r:7}),kaart(wie("trump"),{r:-5})),logo(),
  icoon("kaarten","Kaarten","i1",alleKaarten),icoon("papier","Papiertjes","i2","papiertjes.pdf"),icoon("uitleg","Uitleg","i3",uitleg),icoon("ster","Winnaars","i4",winnaars),
  plaatje("hamsters","hamster"),speel,bezig()?oval("Verder spelen",()=>{S.actief=true;tussenstand()},"hoek"):oval("Groot scherm",DOE.scherm,"hoek"))}
function alleKaarten(soort="wie"){const L=soort==="wie"?PERSONAGES:PRESENTATIES;
 toonScherm("kaarten",kop(soort==="wie"?"Beroemdheden":"Onderwerpen",{z:58}),div("tabs",pil("Beroemdheden",()=>alleKaarten("wie"),soort==="wie"?"aan":""),pil("Onderwerpen",()=>alleKaarten("wat"),soort==="wat"?"aan":"")),
  div("album",...L.map((x,i)=>{const b=druk("",()=>{const o=div("raak",kaart(x,{r:-3,groot:1.45}));o.onclick=()=>o.remove();$("#scherm").append(o)},kaart(x,{r:[-3,2,-1,3][i%4],groot:.5}));b.setAttribute("aria-label",x.naam);return b})))}
function uitleg(){const s=(n,i,t,u)=>div("stap",plaatje(i),tekst(n+". "+t,{z:40,max:235}),maak("p",{textContent:u}));
 toonScherm("uitleg",kop("Uitleg"),div("zwart stappen",s(1,"flamingos","Draai","Het rad kiest je onderwerp"),s(2,"elvis","Trek","Een kaart: zo praat je"),s(3,"octopussen","Presenteer","Lees je papiertje, blader zelf"),s(4,"mario","Punten","Geleerd? Goed nagedaan?")),div("knoppen",pil("Papiertjes printen",()=>open("papiertjes.pdf","_blank"),"breed"),oval("Spelen!",kies)))}
function winnaars(){const L=lees(OPSLAG+"-winnaars",[]).slice(0,5);toonScherm("winnaars",kop("Winnaars"),L.length?div("eregalerij",...L.map((w,i)=>kaart({naam:w.naam,beeld:beeld(w.foto)},{regels:[w.punten+" punten",w.dag],r:[-4,3,-2,4,-3][i],groot:.8,k:"lang"}))):div("nogniet",plaatje("slakken"),tekst("Nog niemand...",{z:60})),div("knoppen",oval("Spelen!",kies)))}

/* ---------- spel kiezen ---------- */
function kies(){toonScherm("kies",kop("Kies je spel"),div("modi",...Object.entries(MODI).map(([k,m],i)=>druk("modus m-"+k,()=>{S.modus=k;bewaar();instellen()},kaart(m,{regels:[m.uitleg],r:[-4,2,5][i],groot:1.12})))))}

/* ---------- spelers en instellingen ---------- */
function instellen(){const lijst=div("namen"),tel=maak("b");
 const teken=()=>{lijst.replaceChildren(...S.namen.map((n,i)=>{const v=maak("input",{value:n,placeholder:"Speler "+(i+1),maxLength:12,oninput(){S.namen[i]=v.value;bewaar()},onkeydown(e){if(e.key!=="Enter")return;const l=[...lijst.querySelectorAll("input")];(l[i+1]||v).focus()}});v.setAttribute("aria-label","Naam speler "+(i+1));return maak("label",{},plaatje(beeld(i)),v)}));lijst.classList.toggle("veel",S.namen.length>8);tel.textContent=S.namen.length};
 const bol=(t,f,l)=>{const b=druk("bol",()=>{f();bewaar();teken()},t);b.setAttribute("aria-label",l);return b};
 const keuze=(t,k,o)=>{const r=div("opties"),z=()=>r.replaceChildren(...o.map(([w,l])=>{const b=pil(l,()=>{S[k]=w;bewaar();z()},S[k]===w?"aan":"");b.setAttribute("aria-pressed",S[k]===w);return b}));z();return div("keuze",maak("h2",{textContent:t}),r)};
 const rechts=div("instel");if(S.modus!=="trein")rechts.append(keuze("Tijd","minuten",[[1,"1 min"],[2,"2 min"],[3,"3 min"]]));
 rechts.append(keuze("Rondes","rondes",[[1,"1"],[2,"2"],[3,"3"]]),keuze("Volgorde","schudden",[[true,"Husselen"],[false,"Op lijst"]]));
 teken();toonScherm("instellen",kop("Wie doen er mee?",{z:64}),div("zwart",div("aantal",maak("h2",{textContent:"Spelers"}),bol("-",()=>S.namen.length>2&&S.namen.pop(),"Speler minder"),tel,bol("+",()=>S.namen.length<16&&S.namen.push(""),"Speler erbij")),lijst),rechts,druk("speel",nieuw,tekst("Start!",{stijl:"paars",z:92,r:-5}),maak("small",{textContent:MODI[S.modus].naam})))}
function nieuw(){const g=[];S.spelers=S.namen.map((n,i)=>{let b=n.trim()||"Speler "+(i+1),x=b,k=2;while(g.includes(x))x=b+" "+k++;g.push(x);return{naam:x,foto:i,punten:0,info:0,imitatie:0}});
 if(S.schudden)for(let i=S.spelers.length-1;i;i--){const j=Math.random()*(i+1)|0;[S.spelers[i],S.spelers[j]]=[S.spelers[j],S.spelers[i]]}
 Object.assign(S,{beurt:0,op1:[],op2:[],actief:true,geteld:false});bewaar();volgorde()}
const rijtje=(p,nr,punt)=>{const e=div("rijtje",plaatje(beeld(p.foto)),div("balk",maak("b",{textContent:p.naam})));if(nr)e.append(maak("em",{textContent:nr}));if(punt!=null)e.append(maak("strong",{className:"bal",textContent:punt}));return e};
function volgorde(){geluid.tada();const n=S.spelers.length;toonScherm("volgorde",kop("De volgorde"),div("lijst"+(n>8?" veel":n>5?" twee":""),...S.spelers.map((p,i)=>{const l=rijtje(p,i+1);l.style.animationDelay=i*.12+"s";return l})),div("eerst",spelerkaart(speler(),{r:5,regels:["mag eerst"]}),oval("Beginnen",()=>rad(1),"groot")))}

/* ---------- het rad ---------- */
let P,W;
function zijbalk(){const r=opStand();return div("zij"+(r.length>5?" veel":""),tekst("Stand",{z:r.length>5?46:58,r:4}),...r.map(p=>{const e=rijtje(p,0,p.punten);if(p===speler())e.classList.add("nu");return e}))}
function rad(stap){
 const tweede=stap===2,lijst=tweede?PERSONAGES:PRESENTATIES,op=tweede?"op2":"op1";if(S[op].length>=lijst.length)S[op]=[];
 const over=lijst.filter(x=>!S[op].includes(x.id)),R=336,D=2*R+90,M=D/2,st=Math.PI*2/lijst.length,vol=Math.PI*2;
 const c=maak("canvas",{width:D,height:D}),g=c.getContext("2d"),schijf=maak("canvas",{width:2*R,height:2*R}),s=schijf.getContext("2d"),glans=maak("canvas",{width:D,height:D}),q=glans.getContext("2d");
 const titel=div("radtitel"),zeg=t=>titel.replaceChildren(kop(t,{z:74,max:330}));zeg(tweede?"Als wie?":"Waarover?");
 const dr=oval("Draai!",draai,"groot");let hoek=Math.random()*vol,wacht=lijst.length;
 {const rg=q.createConicGradient(-1,M,M);["#8cf000","#20c8ff","#7a4cff","#ff3fa0","#ff9a00","#ffe040","#8cf000"].forEach((k,i)=>rg.addColorStop(i/6,k));const ring=(r,k,w)=>{q.beginPath();q.arc(M,M,r,0,7);q.strokeStyle=k;q.lineWidth=w;q.stroke()};ring(R+14,"#120430",32);ring(R+15,rg,24);ring(R+23,"#ffffff99",2);ring(R+5,"#0005",3);
  let f=q.createRadialGradient(M,M,R*.2,M,M,R);f.addColorStop(0,"#1c0a40cc");f.addColorStop(.62,"#0000");f.addColorStop(.92,"#0000");f.addColorStop(1,"#000a");q.fillStyle=f;q.beginPath();q.arc(M,M,R,0,7);q.fill();
  f=q.createLinearGradient(M-R,M-R,M+R*.6,M+R*.6);f.addColorStop(0,"#ffffff55");f.addColorStop(.4,"#ffffff10");f.addColorStop(.41,"#0000");q.fillStyle=f;q.beginPath();q.arc(M,M,R-3,0,7);q.fill()}
 function vak(i,p){const x=lijst[i],weg=S[op].includes(x.id),kl=weg?"#5a5068":i%2?"#7a3ad0":"#4b1c9c";s.save();s.translate(R,R);s.rotate(i*st);s.beginPath();s.moveTo(0,0);s.arc(0,0,R,-Math.PI/2-st/2,-Math.PI/2+st/2);s.closePath();s.save();s.clip();s.fillStyle=kl;s.fillRect(-R,-R,2*R,R);
  if(p){const m=Math.min(p.naturalWidth,p.naturalHeight),z=R*.46;if(weg)s.filter="grayscale(1) opacity(.3)";s.drawImage(p,(p.naturalWidth-m)/2,(p.naturalHeight-m)*.2,m,m,-z/2,-R,z,z);s.filter="none"}
  const f=s.createLinearGradient(0,-R*.72,0,-R*.54);f.addColorStop(0,kl+"00");f.addColorStop(1,kl);s.fillStyle=f;s.fillRect(-R,-R*.73,2*R,R*.73);s.restore();
  s.strokeStyle="#1c0a40";s.lineWidth=5;const X=R*Math.sin(st/2),Y=-R*Math.cos(st/2);s.beginPath();s.moveTo(X,Y);s.lineTo(0,0);s.lineTo(-X,Y);s.stroke();s.strokeStyle="#ffffff55";s.lineWidth=1;s.beginPath();s.moveTo(2,0);s.lineTo(X+3,Y);s.stroke();s.restore()}
 function teken(){g.clearRect(0,0,D,D);g.save();g.translate(M,M);g.rotate(hoek);g.drawImage(schijf,-R,-R);g.restore();g.drawImage(glans,0,0)}
 lijst.forEach((x,i)=>{vak(i);const p=new Image();p.onload=()=>{vak(i,p);if(!$("#stage").classList.contains("draait"))teken()};p.src=tweede?`img/wie/${x.id}.jpg`:dfoto(x,1)});
 function draai(){dr.disabled=true;$("#stage").classList.add("draait");const keus=over[Math.random()*over.length|0],i=lijst.indexOf(keus),van=hoek;let naar=-i*st+(Math.random()-.5)*st*.5;while(naar<van+vol*3)naar+=vol;const t0=performance.now(),ms=rad.ms||5200;let v=null;
  (function f(){if(!c.isConnected){$("#stage").classList.remove("draait");return}const p=Math.min(1,(performance.now()-t0)/ms);hoek=van+(naar-van)*(1-(1-p)**3.4);const n=((Math.round(-hoek/st)%lijst.length)+lijst.length)%lijst.length;if(n!==v){v=n;zeg(lijst[n].naam);toon(1100,.025,.035)}
   teken();if(p<1)requestAnimationFrame(f);else{$("#stage").classList.remove("draait");setTimeout(()=>c.isConnected&&raak(keus),550)}})()}
 function raak(k){geluid.tada();if(tweede)W=k;else P=k;const ok=oval("Verder",()=>tweede?klaarVoor():S.modus==="raad"?stiekem():rad(2),"groot"),o=div("raak",kaart(k,{r:-4,groot:1.4}),div("",ok,pil("Opnieuw",()=>rad(stap))));$("#scherm").append(o);ok.focus()}
 const pijl=div("pijl");pijl.innerHTML='<svg width="96" height="92"><path d="M10 8H86L48 84Z" fill="url(#lime)" stroke="#1c0a40" stroke-width="8" stroke-linejoin="round"/><path d="M22 15H72" stroke="#fff" stroke-width="4"/></svg>';
 toonScherm("rad",c,logo(250),pijl,titel,div("beurt",spelerkaart(speler(),{r:-5,groot:.82,regels:["is aan de beurt"]})),dr,zijbalk());teken()}
function stiekem(){if(S.op2.length>=PERSONAGES.length)S.op2=[];const o=PERSONAGES.filter(x=>!S.op2.includes(x.id));W=o[Math.random()*o.length|0];klaarVoor()}

/* ---------- klaar? ---------- */
function klaarVoor(){const g=S.modus==="raad",bij=(k,t)=>div("bij",k,maak("p",{textContent:t}));
 toonScherm("klaar",kop(speler().naam),div("duo",bij(kaart(P,{r:-5}),"Pak papiertje "+P.nr),bij(g?achterkant({r:5}):kaart(W,{r:5}),g?`Pak stiekem kaartje ${W.nr}`:"Pak kaartje "+W.nr)),plaatje(beeld(speler().foto),"opknop"),druk("speel",presenteer,tekst("Start!",{stijl:"paars",z:92,r:-5}),maak("small",{textContent:S.modus==="trein"?"1 minuut":S.minuten===1?"1 minuut":S.minuten+" minuten"})))}
async function presenteer(){S.op1.push(P.id);S.op2.push(W.id);bewaar();$("#scherm").inert=true;await diavoorstelling({P,W,speler:speler().naam,seconden:diavoorstelling.sec||(S.modus==="trein"?60:S.minuten*60),geheim:S.modus==="raad",auto:S.modus==="trein",geluid});$("#scherm").inert=false;punten()}

/* ---------- punten ---------- */
function punten(){const v={info:0,imitatie:0,raad:S.modus==="raad"?null:0},ok=oval("Naar de stand",()=>{const p=speler();p.info+=v.info;p.imitatie+=v.imitatie;p.punten+=v.info+v.imitatie+v.raad;S.beurt++;bewaar();tussenstand(p.naam)},"groot");ok.disabled=true;const kijk=()=>ok.disabled=!(v.info&&v.imitatie&&v.raad!==null);
 const ster=(t,k)=>{const r=div("sterren");for(let i=1;i<=5;i++){const b=maak("button",{textContent:"★",onclick(){v[k]=i;[...r.children].forEach((c,j)=>c.classList.toggle("aan",j<i));toon(350+i*130,.12);kijk()}});b.setAttribute("aria-label",i+" van 5");r.append(b)}return div("rij",maak("h2",{textContent:t}),r)};
 const rijen=[ster("Iets geleerd?","info"),ster("Goed nagedaan?","imitatie")];
 if(v.raad===null){const r=div("opties");[["Ja, +3",3],["Nee",0]].forEach(([t,n])=>{const b=pil(t,()=>{v.raad=n;[...r.children].forEach(c=>c.classList.toggle("aan",c===b));kijk()});r.append(b)});rijen.push(div("rij",maak("h2",{textContent:"Geraden?"}),r))}
 toonScherm("punten",kop(speler().naam),div("was",kaart(W,{r:-4,groot:1.25})),div("zwart",...rijen),ok)}

/* ---------- stand ---------- */
function lijstStand(net){const r=opStand(),max=Math.max(1,r[0].punten);return div("zwart stand"+(r.length>8?" veel":""),...r.map(p=>{const i=maak("i");i.style.width=p.punten/max*100+"%";return div("st"+(p.naam===net?" net":""),maak("em",{textContent:plek(p)}),plaatje(beeld(p.foto)),maak("b",{textContent:p.naam}),div("staaf",i),maak("strong",{className:"bal",textContent:p.punten}))}))}
function tussenstand(net){if(S.beurt>=totaal())return einde();const ronde=(S.beurt/S.spelers.length|0)+1;
 toonScherm("stand",kop(S.rondes>1?`Ronde ${ronde} van ${S.rondes}`:"Tussenstand"),lijstStand(net),div("eerst",spelerkaart(speler(),{r:5,regels:["is nu aan de beurt"]}),oval("Draaien",()=>rad(1),"groot")))}
function einde(){geluid.tada();geluid.applaus();const r=opStand(),gelijk=r.filter(p=>p.punten===r[0].punten);
 if(!S.geteld){S.geteld=true;bewaar();schrijf(OPSLAG+"-winnaars",[...gelijk.map(p=>({naam:p.naam,punten:p.punten,foto:p.foto,dag:new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long"})})),...lees(OPSLAG+"-winnaars",[])].slice(0,20))}
 const pod=div("podium",...[1,0,2].filter(i=>r[i]).map(i=>div("p"+Math.min(3,plek(r[i])),spelerkaart(r[i],{r:[0,-5,5][i],groot:i?.62:.8}),maak("span",{textContent:r[i].punten}))));
 toonScherm("einde",kop(gelijk.length>1?"Gelijkspel!":r[0].naam+" wint!",{z:92,max:700}),pod,div("knoppen",pil("Hele stand",()=>toonScherm("stand",kop("Eindstand"),lijstStand(),div("eerst",oval("Terug",einde,"groot"))),"breed"),pil("Nog een ronde",()=>{S.rondes++;S.geteld=false;bewaar();tussenstand()},"breed"),oval("Nieuw spel",()=>{S.spelers=[];bewaar();kies()},"groot")))}

const DOE={home(){if(!$("#stage").classList.contains("draait")){bewaar();home()}},geluid(){aan=!aan;$("[data-doe=geluid]").setAttribute("aria-pressed",aan)},scherm:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()};
document.addEventListener("click",e=>{const d=e.target.closest("[data-doe]");if(d)DOE[d.dataset.doe]()});
Promise.all(["Dik","Krul","Candy","Rond","Anton",'"Archivo Black"'].map(f=>document.fonts.load("50px "+f))).catch(()=>0).then(()=>{home();setTimeout(()=>[...PRESENTATIES.map(p=>dfoto(p,1)),...PERSONAGES.map(w=>`img/wie/${w.id}.jpg`),...[...PRESENTATIES,...PERSONAGES].map(x=>los(x.id))].forEach(u=>{new Image().src=u}),300)});
