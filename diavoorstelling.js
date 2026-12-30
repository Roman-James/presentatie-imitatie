/* De diavoorstelling: 4:3, thema's, knullige overgangen en animaties. */
const dfoto=(p,n)=>`img/slides/${p.id}-${n}.jpg`;
const maak=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};

const VRAAGMAN=`<svg viewBox="0 0 260 300" role="img" aria-label="Poppetje met vraagteken"><defs><radialGradient id="vg" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e4e4ea"/><stop offset="1" stop-color="#9a9aa8"/></radialGradient><linearGradient id="vr" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".5" stop-color="#e01010"/><stop offset="1" stop-color="#8a0000"/></linearGradient></defs><ellipse cx="120" cy="286" rx="104" ry="12" fill="#0003"/><g fill="none" stroke-linecap="round"><path d="M206 92q2-46 36-34t-4 58q-14 12-14 38" transform="translate(-24 10)" stroke="#700" stroke-width="27"/><path d="M206 92q2-46 36-34t-4 58q-14 12-14 38" transform="translate(-27 6)" stroke="url(#vr)" stroke-width="24"/></g><circle cx="196" cy="204" r="16" fill="url(#vr)"/><g fill="url(#vg)"><ellipse cx="78" cy="252" rx="21" ry="35"/><ellipse cx="124" cy="252" rx="21" ry="35"/><ellipse cx="100" cy="180" rx="45" ry="60"/><ellipse cx="50" cy="176" rx="15" ry="42" transform="rotate(24 50 176)"/><ellipse cx="146" cy="136" rx="14" ry="44" transform="rotate(-152 146 136)"/><circle cx="100" cy="80" r="47"/></g></svg>`;

function maakDia(P,n,speler){
 const d=maak("div",{className:`dia thema-${P.thema}`});if(P.thema==="foto")d.style.setProperty("--foto",`url(${dfoto(P,1)})`);
 const nr=PRESENTATIES.indexOf(P);
 if(n===0){d.classList.add("titeldia");d.append(wordart(P.slides[0][0],nr,900,230),maak("img",{src:dfoto(P,1),alt:"",className:"groot"}),maak("p",{className:"door",textContent:"Door: "+speler}))}
 else if(n<5){const[t,p]=P.slides[n],l=maak("ul");p.split("|").forEach((x,i)=>{const li=maak("li",{textContent:x});li.classList.add("in-"+["vlieg","stuiter","spiraal","typ"][(n+nr)%4]);li.style.animationDelay=1.3+i*.7+"s";li.style.setProperty("--n",x.length);l.append(li)});
  d.classList.add(n%2?"rechts":"links");d.append(maak("h1",{textContent:t}),l,maak("img",{src:dfoto(P,n+1),alt:""}))}
 else{d.classList.add("einddia");d.append(wordart("Dit was mijn presentatie",nr+1,900,190),maak("div",{className:"man",innerHTML:VRAAGMAN}),maak("img",{src:dfoto(P,1),alt:""}),maak("h1",{textContent:"Zijn er nog vragen?"}))}
 return d}

/* overgangen: f(nieuwe dia, voortgang 0..1, oude dia) */
const vak=(x,y,b,h)=>`M${x} ${y}h${b}v${h}h${-b}z`,schud=[...Array(24*18).keys()].map(i=>[Math.sin(i*127.1)*43758.5%1,i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
const pad=(e,s)=>e.style.clipPath=s?`path("${s}")`:"inset(100%)";
const OVERGANG={
 dambord(e,p){let s="";for(let r=0;r<9;r++)for(let k=0;k<13;k++){const q=Math.min(1,p*2-(r+k)%2);if(q>0)s+=vak(k*80-(r%2?0:0),r*80,80*q,80)}pad(e,s)},
 jaloezie(e,p){let s="";for(let i=0;i<8;i++)s+=vak(i*120,0,120*p,720);pad(e,s)},
 oplossen(e,p){let s="";for(let i=0;i<schud.length*p;i++)s+=vak(schud[i]%24*40,(schud[i]/24|0)*40,40,40);pad(e,s)},
 strepen(e,p){let s="";for(let i=0;i<72*p;i++){s+=vak(0,(i*31%72)*10,960,10)}pad(e,s)},
 klok(e,p){const pt=["480px 360px"];for(let i=0;i<=40;i++){const a=i/40*p*Math.PI*2-Math.PI/2;pt.push(`${480+700*Math.cos(a)}px ${360+700*Math.sin(a)}px`)}e.style.clipPath=`polygon(${pt})`},
 vierkant(e,p){pad(e,vak(480-480*p,360-360*p,960*p,720*p))},
 krant(e,p){e.style.transform=`rotate(${(1-p)*-1080}deg) scale(${Math.max(.01,p)})`},
 schuif(e,p,o){e.style.transform=`translateX(${(1-p)*960}px)`;if(o)o.style.transform=`translateX(${-p*960}px)`},
 kubus(e,p,o){e.style.transformOrigin="0 50%";e.style.transform=`perspective(1600px) translateX(${(1-p)*960}px) rotateY(${(1-p)*88}deg)`;if(o){o.style.transformOrigin="100% 50%";o.style.transform=`perspective(1600px) translateX(${-p*960}px) rotateY(${-p*88}deg)`}},
 stuiter(e,p){const b=x=>x<.36?7.56*x*x:x<.73?7.56*(x-=.545)*x+.75:x<.91?7.56*(x-=.818)*x+.9375:7.56*(x-=.955)*x+.984;e.style.transform=`translateY(${(b(p)-1)*720}px)`},
};
const klaarmaken=e=>{e.style.clipPath=e.style.transform=e.style.transformOrigin=""};

function diavoorstelling({P,W,speler,seconden,geheim,auto,geluid}){return new Promise(klaar=>{
 const show=document.querySelector("#show"),doek=maak("div",{className:"doek"}),klok=maak("b",{className:"klok"});
 const wie=geheim?maak("div",{className:"geheim",textContent:"?"}):maak("img",{src:`img/wie/${W.id}.jpg`,alt:""});
 const kn=(t,f,l)=>{const b=maak("button",{textContent:t,onclick:f});b.setAttribute("aria-label",l);return b};
 show.replaceChildren(maak("aside",{},wie,maak("b",{textContent:geheim?"Wie is dit?":W.naam}),maak("small",{textContent:speler})),doek,maak("aside",{},klok,maak("div",{className:"pijlen"},kn("◄",()=>ga(-1),"Vorige slide"),kn("►",()=>ga(1),"Volgende slide")),kn("stoppen",()=>stop(),"Presentatie stoppen")));
 show.hidden=false;
 let n=-1,nu=null,bezig=0,over=false,zak=[];const eind=Date.now()+seconden*1000;let oud=seconden;
 const stil=matchMedia("(prefers-reduced-motion:reduce)").matches;
 function toon(m){if(over)return;const e=m===6?maak("div",{className:"dia zwart",textContent:"Einde van de diavoorstelling, klik om af te sluiten."}):maakDia(P,m,speler),o=nu,id=++bezig;
  [...doek.children].forEach(x=>x!==o&&x.remove());if(o)klaarmaken(o);doek.append(e);nu=e;n=m;
  if(m===6||!o||stil){klaarmaken(e);return}
  if(!zak.length)zak=Object.keys(OVERGANG).sort(()=>Math.random()-.5);const f=OVERGANG[diavoorstelling.vast||zak.pop()],t0=performance.now();geluid.overgang();
  (function stap(){if(id!==bezig)return;const p=Math.min(1,(performance.now()-t0)/1000);f(e,p,o);if(p<1)requestAnimationFrame(stap);else{klaarmaken(e);o.remove()}})()}
 function ga(r){if(over)return;const m=n+r;if(m<0)return;if(m>6)return stop();if(auto&&m===6)return;toon(m)}
 const toets=e=>{if([" ","ArrowRight","PageDown","Enter"].includes(e.key)){e.preventDefault();ga(1)}else if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();ga(-1)}else if(e.key==="Escape")stop()};
 const klik=e=>{if(doek.contains(e.target))ga(1)};
 addEventListener("keydown",toets);show.addEventListener("click",klik);
 function weg(){clearInterval(t);removeEventListener("keydown",toets);show.removeEventListener("click",klik);show.hidden=true;show.replaceChildren();klaar()}
 function stop(tijd){if(over)return;over=true;clearInterval(t);bezig++;if(nu)klaarmaken(nu);if(tijd){geluid.alarm();doek.append(maak("div",{className:"tijdop"},wordart("Tijd is op!",1,900,330)));setTimeout(weg,2300)}else{geluid.applaus();weg()}}
 function tik(){const r=Math.max(0,Math.ceil((eind-Date.now())/1000));klok.textContent=`${r/60|0}:${String(r%60).padStart(2,"0")}`;klok.classList.toggle("haast",r<=10);if(r!==oud&&r<=10&&r)geluid.piep();oud=r;if(auto&&!over){const m=Math.min(5,Math.floor((seconden-r)/(seconden/6)));if(m>n)toon(m)}if(!r)stop(true)}
 var t=setInterval(tik,200);toon(0);tik();document.activeElement?.blur()
})}
