const $=s=>document.querySelector(s),OPSLAG="presentatie-imitatie";
const wfoto=w=>`img/wie/${w.id}.jpg`,pfoto=i=>dfoto(PRESENTATIES[i*5%24],1);
const vers=()=>({modus:"klassiek",namen:["","","",""],minuten:2,rondes:1,schudden:true,actief:false,spelers:[],beurt:0,op1:[],op2:[]});
let S=vers();try{Object.assign(S,JSON.parse(localStorage.getItem(OPSLAG)))}catch{}
const bewaar=()=>{try{localStorage.setItem(OPSLAG,JSON.stringify(S))}catch{}};
const MODI={
 klassiek:{naam:"Klassiek",uitleg:"Iedereen ziet wie je nadoet"},
 raad:{naam:"Raad wie",uitleg:"Alleen jij weet wie je nadoet"},
 trein:{naam:"Sneltrein",uitleg:"1 minuut, slides gaan vanzelf"}};

/* ---------- geluid ---------- */
let ac,aan=true;
const toon=(f,d=.1,v=.05,t=0,s="square",naar)=>{if(!aan)return;try{ac??=new AudioContext();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),b=ac.currentTime+t;o.type=s;o.frequency.setValueAtTime(f,b);if(naar)o.frequency.exponentialRampToValueAtTime(naar,b+d);g.gain.setValueAtTime(v,b);g.gain.exponentialRampToValueAtTime(.0001,b+d);o.connect(g).connect(ac.destination);o.start(b);o.stop(b+d)}catch{}};
const ruis=(d,v,t=0,hz=1500)=>{if(!aan)return;try{ac??=new AudioContext();const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type="bandpass";f.frequency.value=hz;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+t)}catch{}};
const geluid={overgang(){[()=>ruis(.6,.35),()=>toon(1800,.35,.05,0,"sawtooth",200),()=>toon(180,.4,.07,0,"sine",700),()=>{for(let i=0;i<8;i++)ruis(.04,.3,i*.07,3000)}][Math.random()*4|0]()},piep:()=>toon(900,.12,.06),alarm:()=>[0,.35,.7].forEach(t=>toon(170,.3,.12,t,"sawtooth")),applaus(){for(let i=0;i<45;i++)ruis(.05,.25,Math.random()*1.6,900+Math.random()*2500)},tada:()=>[523,659,784,1047].forEach((f,i)=>toon(f,.3,.05,i*.1)),klik:()=>toon(700,.06,.04)};

/* ---------- scherm ---------- */
const pas=()=>{const k=Math.min(innerWidth/1280,innerHeight/720);$("#stage").style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener("resize",pas);pas();
const knop=(t,f,k="")=>maak("button",{className:"knop "+k,textContent:t,onclick(){geluid.klik();f()}});
const tegel=(src,k="")=>maak("span",{className:"tegel "+k},maak("img",{src,alt:""}));
const speler=()=>S.spelers[S.beurt%S.spelers.length],totaal=()=>S.spelers.length*S.rondes;
let stapNu="";
function toonScherm(naam,stap,...inhoud){const s=$("#scherm");s.className="s-"+naam;s.replaceChildren(...inhoud);stapNu=stap;
 const L=S.actief?["onderwerp","als wie?","presenteren","punten"]:["spel","spelers"];
 $("#stappen").replaceChildren(...L.map(l=>{const e=maak("span",{textContent:l,className:l===stap?"aan":""});if(l===stap)e.setAttribute("aria-current","step");return e}));balk()}
function balk(){const f=$("#spelers");f.classList.toggle("leeg",!S.actief);if(!S.actief){f.replaceChildren(maak("a",{href:"papiertjes.pdf",target:"_blank",textContent:"Papiertjes printen"}),maak("a",{href:"print.html",target:"_blank",textContent:"Papiertjes bekijken"}));return}
 const klaar=S.beurt>=totaal();f.style.setProperty("--n",S.spelers.length);
 f.replaceChildren(...S.spelers.map((p,i)=>{const e=maak("div",{className:"speler"+(!klaar&&i===S.beurt%S.spelers.length?" nu":"")},tegel(pfoto(p.foto)),maak("b",{textContent:p.naam}),maak("i",{textContent:p.punten}));return e}))}

/* ---------- 1. spel kiezen ---------- */
function start(){S.actief=false;const PL={klassiek:[wfoto(PERSONAGES[0]),dfoto(PRESENTATIES[0],1)],raad:[wfoto(PERSONAGES[20])],trein:[dfoto(PRESENTATIES[17],1)]};
 const rij=maak("div",{className:"modi"},...Object.entries(MODI).map(([k,m])=>{const b=maak("button",{className:"modus m-"+k,onclick(){geluid.klik();S.modus=k;instellen()}},maak("span",{className:"plaat"},...PL[k].map(x=>tegel(x)),...(k==="raad"?[maak("em",{textContent:"?"})]:[])),maak("b",{textContent:m.naam}),maak("small",{textContent:m.uitleg}));return b}));
 const x=[maak("h1",{textContent:"Kies je spel"}),rij];if(S.spelers.length&&S.beurt<totaal())x.push(maak("button",{className:"verder",textContent:"Verder met het vorige spel",onclick(){S.actief=true;tussenstand()}}));
 toonScherm("start","spel",...x)}

/* ---------- 2. spelers en instellingen ---------- */
function instellen(){const lijst=maak("div",{className:"namen"});
 const teken=()=>{lijst.replaceChildren(...S.namen.map((n,i)=>{const v=maak("input",{value:n,placeholder:"Speler "+(i+1),maxLength:12,oninput(){S.namen[i]=v.value;bewaar()},onkeydown(e){if(e.key!=="Enter")return;const l=[...lijst.querySelectorAll("input")];(l[i+1]||v).focus()}});v.setAttribute("aria-label","Naam speler "+(i+1));return maak("label",{},tegel(pfoto(i)),v)}));lijst.classList.toggle("veel",S.namen.length>8);tel.textContent=S.namen.length};
 const tel=maak("b"),min=(t,f,l)=>{const b=maak("button",{textContent:t,onclick(){geluid.klik();f();bewaar();teken()}});b.setAttribute("aria-label",l);return b};
 const keuze=(t,k,o)=>{const r=maak("div",{className:"opties"}),z=()=>r.replaceChildren(...o.map(([w,l])=>{const b=maak("button",{textContent:l,className:S[k]===w?"aan":"",onclick(){geluid.klik();S[k]=w;bewaar();z()}});b.setAttribute("aria-pressed",S[k]===w);return b}));z();return maak("div",{className:"keuze"},maak("h2",{textContent:t}),r)};
 const links=maak("section",{},maak("div",{className:"aantal"},maak("h2",{textContent:"Hoeveel spelers?"}),min("–",()=>S.namen.length>2&&S.namen.pop(),"Speler minder"),tel,min("+",()=>S.namen.length<16&&S.namen.push(""),"Speler erbij")),lijst);
 const rechts=maak("section",{className:"instel"});if(S.modus!=="trein")rechts.append(keuze("Tijd","minuten",[[1,"1 min"],[2,"2 min"],[3,"3 min"]]));
 rechts.append(keuze("Rondes","rondes",[[1,"1"],[2,"2"],[3,"3"]]),keuze("Volgorde","schudden",[[true,"door elkaar"],[false,"op lijst"]]),maak("div",{className:"onder"},knop("terug",start,"klein"),knop("Spelen!",nieuw,"geel")));
 teken();toonScherm("instellen","spelers",maak("h1",{textContent:MODI[S.modus].naam}),maak("div",{className:"kolommen"},links,rechts))}
function nieuw(){const g=[];S.spelers=S.namen.map((n,i)=>{let b=n.trim()||"Speler "+(i+1),x=b,k=2;while(g.includes(x))x=b+" "+k++;g.push(x);return{naam:x,foto:i,punten:0,info:0,imitatie:0}});
 if(S.schudden)for(let i=S.spelers.length-1;i;i--){const j=Math.random()*(i+1)|0;[S.spelers[i],S.spelers[j]]=[S.spelers[j],S.spelers[i]]}
 S.beurt=0;S.op1=[];S.op2=[];S.actief=true;bewaar();volgorde()}
function volgorde(){geluid.tada();toonScherm("volgorde","",maak("h1",{textContent:"Dit is de volgorde"}),maak("ol",{className:S.spelers.length>8?"veel":""},...S.spelers.map((p,i)=>{const l=maak("li",{},maak("em",{textContent:i+1}),tegel(pfoto(p.foto)),maak("b",{textContent:p.naam}));l.style.animationDelay=i*.12+"s";return l})),knop(speler().naam+" begint",()=>rad(1),"geel"))}

/* ---------- 3. het rad ---------- */
let P,W;const KLEUR=["#ff5a1f","#ffd21a","#2fa84f","#2f7df0"];
function rad(stap){
 const tweede=stap===2,lijst=tweede?PERSONAGES:PRESENTATIES,op=tweede?"op2":"op1";
 if(S[op].length>=lijst.length)S[op]=[];
 const over=lijst.filter(x=>!S[op].includes(x.id)),B=1196,H=522,R=640,r=425,mx=B/2,my=R+34,st=Math.PI*2/lijst.length;
 const c=maak("canvas",{width:B,height:H}),g=c.getContext("2d"),naam=maak("div",{className:"radnaam",textContent:tweede?"Als wie?":"Waarover?"}),dr=knop("Draaien!",draai,"rood");
 let hoek=Math.random()*6.28,levend=true;const pl=lijst.map(x=>{const i=new Image();i.onload=()=>teken();i.src=tweede?wfoto(x):dfoto(x,1);return i});
 function teken(){g.clearRect(0,0,B,H);g.save();g.translate(mx,my);
  lijst.forEach((x,i)=>{const a=((hoek+i*st+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;if(Math.abs(a)>1.6)return;const weg=S[op].includes(x.id);g.save();g.rotate(a);
   g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-Math.PI/2-st/2,-Math.PI/2+st/2);g.closePath();g.fillStyle=weg?"#b4bcc4":KLEUR[i%4];g.fill();
   g.beginPath();g.arc(0,0,R,-Math.PI/2-st/2,-Math.PI/2+st/2);g.arc(0,0,r,-Math.PI/2+st/2,-Math.PI/2-st/2,true);g.closePath();g.fillStyle="#ddd";g.fill();g.save();g.clip();
   const p=pl[i];if(p.naturalWidth){const m=Math.min(p.naturalWidth,p.naturalHeight);if(weg)g.filter="grayscale(1) opacity(.35)";g.drawImage(p,(p.naturalWidth-m)/2,(p.naturalHeight-m)*.2,m,m,-108,-R,216,216)}g.restore();
   g.strokeStyle="#fff";g.lineWidth=5;g.beginPath();const s=Math.sin(st/2),k=Math.cos(st/2);g.moveTo(0,0);g.lineTo(R*s,-R*k);g.stroke();g.restore()});
  for(const[q,k,w]of[[R+7,"#8d9aa8",18],[R+6,"#f4f7fa",12],[r,"#fff",8]]){g.beginPath();g.arc(0,0,q,0,7);g.strokeStyle=k;g.lineWidth=w;g.stroke()}
  g.restore()}
 function draai(){dr.disabled=true;$("#stage").classList.add("draait");const keus=over[Math.random()*over.length|0],i=lijst.indexOf(keus),van=hoek,vol=Math.PI*2;let naar=-i*st+(Math.random()-.5)*st*.5;while(naar<van+vol*3)naar+=vol;const t0=performance.now(),ms=rad.ms||5200;let v=null;
  (function f(){if(!levend||!c.isConnected){$("#stage").classList.remove("draait");return}const p=Math.min(1,(performance.now()-t0)/ms);hoek=van+(naar-van)*(1-(1-p)**3.4);const n=((Math.round(-hoek/st)%lijst.length)+lijst.length)%lijst.length;if(n!==v){v=n;naam.textContent=lijst[n].naam;toon(1100,.025,.035);}
   teken();if(p<1)requestAnimationFrame(f);else{$("#stage").classList.remove("draait");setTimeout(()=>c.isConnected&&raak(keus),550)}})()}
 function raak(k){geluid.tada();if(tweede)W=k;else P=k;const kaart=maak("div",{className:"raak"},maak("div",{className:"kaart"},tegel(tweede?wfoto(k):dfoto(k,1),"mega"),maak("div",{},maak("h1",{textContent:k.naam}),maak("div",{className:"knoppen"},knop("opnieuw",()=>rad(stap),"klein"),knop("Verder",()=>tweede?klaarVoor():S.modus==="raad"?stiekem():rad(2),"geel")))));$("#scherm").append(kaart);kaart.querySelector(".geel").focus()}
 toonScherm("rad",tweede?"als wie?":"onderwerp",c,maak("div",{className:"pijl"}),maak("div",{className:"naaf"},naam,dr));teken()}
function stiekem(){if(S.op2.length>=PERSONAGES.length)S.op2=[];const o=PERSONAGES.filter(x=>!S.op2.includes(x.id));W=o[Math.random()*o.length|0];klaarVoor()}

/* ---------- 4. klaar? ---------- */
function klaarVoor(stap="presenteren"){const g=S.modus==="raad",vak=(src,t,n)=>maak("figure",{},src?tegel(src,"mega"):maak("span",{className:"tegel mega vraag",textContent:"?"}),maak("figcaption",{textContent:t}),maak("p",{textContent:n}));
 toonScherm("klaar",stap,maak("h1",{textContent:speler().naam}),maak("div",{className:"duo"},vak(dfoto(P,1),P.naam,"papiertje "+(PRESENTATIES.indexOf(P)+1)),maak("i",{textContent:"als"}),vak(g?null:wfoto(W),g?"Geheim!":W.naam,"kaartje "+(PERSONAGES.indexOf(W)+1)+(g?", niet laten zien":""))),knop("Start de presentatie",presenteer,"geel"))}
async function presenteer(){S.op1.push(P.id);S.op2.push(W.id);bewaar();$("#kader").inert=true;await diavoorstelling({P,W,speler:speler().naam,seconden:diavoorstelling.sec||(S.modus==="trein"?60:S.minuten*60),geheim:S.modus==="raad",auto:S.modus==="trein",geluid});$("#kader").inert=false;punten()}

/* ---------- 5. punten ---------- */
function punten(){const v={info:0,imitatie:0,raad:S.modus==="raad"?null:0},ok=knop("Naar de stand",()=>{const p=speler();p.info+=v.info;p.imitatie+=v.imitatie;p.punten+=v.info+v.imitatie+v.raad;S.beurt++;bewaar();tussenstand(p.naam)},"geel");ok.disabled=true;const kijk=()=>ok.disabled=!(v.info&&v.imitatie&&v.raad!==null);
 const ster=(t,k)=>{const r=maak("div",{className:"sterren"});for(let i=1;i<=5;i++){const b=maak("button",{textContent:"★",onclick(){v[k]=i;[...r.children].forEach((c,j)=>c.classList.toggle("aan",j<i));toon(350+i*130,.12);kijk()}});b.setAttribute("aria-label",i+" van 5");r.append(b)}return maak("div",{className:"rij"},maak("h2",{textContent:t}),r)};
 const rijen=[ster("Iets geleerd?","info"),ster("Goed nagedaan?","imitatie")];
 if(v.raad===null){const r=maak("div",{className:"opties"});[["Ja, +3",3],["Nee",0]].forEach(([t,n])=>r.append(maak("button",{textContent:t,onclick(){v.raad=n;[...r.children].forEach(c=>c.classList.toggle("aan",c===this));geluid.klik();kijk()}})));rijen.push(maak("div",{className:"rij"},maak("h2",{textContent:"Geraden wie het was?"}),r))}
 toonScherm("punten","punten",maak("div",{className:"wiewas"},tegel(wfoto(W),"mega"),maak("b",{textContent:S.modus==="raad"?"Het was "+W.naam+"!":W.naam})),maak("div",{},maak("h1",{textContent:speler().naam}),...rijen,ok))}

/* ---------- 6. stand ---------- */
function tussenstand(net){const klaar=S.beurt>=totaal(),r=[...S.spelers].sort((a,b)=>b.punten-a.punten),max=Math.max(1,r[0].punten);if(klaar){geluid.tada();geluid.applaus()}
 const plek=p=>1+r.filter(x=>x.punten>p.punten).length;
 const lijst=maak("ol",{className:"stand"+(r.length>8?" veel":"")},...r.map(p=>{const s=maak("span",{className:"staaf"},maak("i"));s.firstChild.style.width=p.punten/max*100+"%";return maak("li",{className:p.naam===net?"net":""},maak("em",{textContent:plek(p)}),tegel(pfoto(p.foto)),maak("b",{textContent:p.naam}),s,maak("strong",{textContent:p.punten}))}));
 if(!klaar){const ronde=(S.beurt/S.spelers.length|0)+1;toonScherm("stand","punten",maak("h1",{textContent:S.rondes>1?`Tussenstand, ronde ${ronde} van ${S.rondes}`:"Tussenstand"}),lijst,knop("Nu: "+speler().naam,()=>rad(1),"geel"));return}
 const pod=maak("div",{className:"podium"},...[1,0,2].filter(i=>r[i]).map(i=>maak("div",{className:"p"+Math.min(3,plek(r[i]))},tegel(pfoto(r[i].foto),i?"":"mega"),maak("b",{textContent:r[i].naam}),maak("span",{textContent:r[i].punten}))));
 toonScherm("einde","punten",maak("h1",{textContent:r.filter(p=>p.punten===r[0].punten).length>1?"Gelijkspel!":r[0].naam+" wint!"}),pod,maak("div",{className:"knoppen"},knop("Hele stand",()=>{toonScherm("stand","punten",maak("h1",{textContent:"Eindstand"}),lijst,knop("terug",()=>tussenstand(),"klein"))},"klein"),knop("Nog een ronde",()=>{S.rondes++;bewaar();tussenstand()},"klein"),knop("Nieuw spel",()=>{S.spelers=[];bewaar();start()},"geel")))}

const DOE={home(){if($("#stage").classList.contains("draait"))return;start()},geluid(){aan=!aan;$("#geluid").textContent="geluid "+(aan?"aan":"uit")},scherm:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()};
document.addEventListener("click",e=>{const d=e.target.closest("[data-doe]");if(d)DOE[d.dataset.doe]()});
document.fonts.load('150px Anton');document.fonts.load('150px "Archivo Black"');start();
