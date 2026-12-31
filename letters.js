/* Letters met dikke randen, het logo en de kaarten */
const NS="http://www.w3.org/2000/svg",svgEl=(t,a={},...k)=>{const e=document.createElementNS(NS,t);for(const[n,v]of Object.entries(a))e.setAttribute(n,v);e.append(...k);return e};
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="regenboog" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a00"/><stop offset=".25" stop-color="#ff3fa0"/><stop offset=".5" stop-color="#7a4cff"/><stop offset=".75" stop-color="#20c8ff"/><stop offset="1" stop-color="#8cf000"/></linearGradient>
<linearGradient id="regenboog2" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="460" y2="380"><stop offset="0" stop-color="#ff9a00"/><stop offset=".25" stop-color="#ff3fa0"/><stop offset=".5" stop-color="#7a4cff"/><stop offset=".75" stop-color="#20c8ff"/><stop offset="1" stop-color="#8cf000"/></linearGradient>
<linearGradient id="lime" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ff40"/><stop offset="1" stop-color="#5cc000"/></linearGradient>
<linearGradient id="wit" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#c8b8f0"/></linearGradient><linearGradient id="chroom" x1="0" y1="0" x2="0" y2="1"><stop offset=".12" stop-color="#fff"/><stop offset=".47" stop-color="#c4d6ff"/><stop offset=".52" stop-color="#5a72cc"/><stop offset=".7" stop-color="#cfe0ff"/><stop offset=".95" stop-color="#fff"/></linearGradient><linearGradient id="goud" x1="0" y1="0" x2="0" y2="1"><stop offset=".12" stop-color="#fffbd0"/><stop offset=".47" stop-color="#ffc830"/><stop offset=".52" stop-color="#d07800"/><stop offset=".66" stop-color="#ffc020"/><stop offset=".95" stop-color="#fff8b0"/></linearGradient></defs></svg>`);
const meet=document.createElement("canvas").getContext("2d");
const STIJLEN={
 lime:{f:"Candy",vul:"url(#lime)",l:[["#1c0a40",.27,.04,.07],["#fff",.13],["#2a5a00",.04,.01,.02]]},
 wit:{f:"Candy",vul:"#fff",l:[["#1c0a40",.24,.03,.07]]},
 paars:{f:"Candy",vul:"#3a1488",l:[["#1c0a40",.23,.03,.06],["#fff",.115],["#4b1c9c",.01]]},
 dik:{f:"Dik",vul:"url(#wit)",l:[["#1c0a40",.24,.02,.06]]},
 chroom:{f:"Dik",vul:"url(#chroom)",l:[["#0a0428",.3,.02,.05]]},
 goud:{f:"Dik",vul:"url(#goud)",l:[["#2a0828",.3,.02,.05]]},
 naam:{f:"Candy",vul:"#fff",l:[["#2b0f63",.2,0,.03]]},
 rond:{f:"Rond",vul:"#fff",l:[["#3c1768",.2,.03,.06]]}};
/* tekst("Hoi",{stijl,z:grootte,max:breedte,r:draaiing}) */
function tekst(t,{stijl="wit",z=60,max=9999,r=0,k=""}={}){
 const S=STIJLEN[stijl];meet.font=`100px ${S.f}`;let b=meet.measureText(t).width/100;z=Math.min(z,max/(b+.3));b*=z;
 const p=z*.15,B=b+2*p,H=z*1.32,laag=(kl,w,dx=0,dy=0)=>{const e=svgEl("text",{x:p+dx*z,y:z*1.0+dy*z,fill:kl,"font-family":S.f,"font-size":z});if(w){e.setAttribute("stroke",kl);e.setAttribute("stroke-width",w*z);e.setAttribute("stroke-linejoin","round")}e.textContent=t;return e};
 const s=svgEl("svg",{width:B,height:H,viewBox:`0 0 ${B} ${H}`,class:"tekst "+k,role:"img","aria-label":t},...S.l.map(x=>laag(...x)),laag(S.vul));if(r)s.style.rotate=r+"deg";return s}
const kop=(t,o={})=>{const h=document.createElement("h1");h.append(tekst(t,{stijl:"lime",z:76,r:-4,...o}));return h};
/* logo: een feestbril met snor */
function logo(b=430){const d=document.createElement("div");d.className="logo";const T=(t,x,y,f,z,l,vul,a)=>[...l,[vul,0]].map(([k,w,dx=0,dy=0])=>`<text x="${x+dx}" y="${y+dy}" font-family="${f}" font-size="${z}" fill="${k}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" ${a}>${t}</text>`).join("");
 const bril='<circle cx="128" cy="112" r="102"/><circle cx="372" cy="112" r="102"/>',brug='M224 92Q250 62 276 92',snor="M250 300C222 268 164 276 138 306C118 330 88 330 70 314C74 360 126 384 176 372C214 364 238 346 250 332C262 346 286 364 324 372C374 384 426 360 430 314C412 330 382 330 362 306C336 276 278 268 250 300Z",brauw="M30 -4Q64 -64 172 -30Q190 -20 178 -8Q96 -28 54 10Q32 18 30 -4ZM470 -4Q436 -64 328 -30Q310 -20 322 -8Q404 -28 446 10Q468 18 470 -4Z";
 d.innerHTML=`<svg width="${b}" height="${b*.86}" viewBox="0 -50 500 430" role="img" aria-label="Presentatie Imitatie"><g fill="#1c0a40" stroke="#1c0a40" stroke-width="30" stroke-linejoin="round" transform="translate(4 7)">${bril}<path d="${brug}" fill="none"/><path d="${snor}${brauw}" stroke-width="16"/></g><path d="${brug}" fill="none" stroke="url(#regenboog2)" stroke-width="20"/><g fill="#0a0312" stroke="url(#regenboog)" stroke-width="18">${bril}</g><g fill="none" stroke="#fff9" stroke-width="3" stroke-linecap="round"><path d="M58 66Q80 32 122 26M302 66Q324 32 366 26"/></g><path d="${snor}" fill="#3a1206" stroke="url(#regenboog2)" stroke-width="7"/><path d="M110 340Q170 352 226 318M390 340Q330 352 274 318" fill="none" stroke="#a8582a" stroke-width="5" stroke-linecap="round"/><path d="${brauw}" fill="#3a1206" stroke="url(#regenboog2)" stroke-width="7"/><g transform="rotate(-4 250 150)">${T("Presentatie",250,172,"Dik",77,[["#1c0a40",22,3,5],["#7a4ccc",12,2,3],["#1c0a40",5]],"url(#wit)",'textLength="500" lengthAdjust="spacingAndGlyphs"')}</g><g transform="rotate(-7 260 220)">${T("Imitatie!",262,262,"Krul",124,[["#1c0a40",26,4,6],["#fff",13],["#2a5a00",4,1,2]],"url(#lime)","")}</g></svg>`;return d}

/* een verzamelkaart: van een karakter, een onderwerp of een speler */
const VOL=["maan","kaas","bananen","vulkanen","freek","dracula","snoop","oprah"],los=id=>`img/los/${id}.webp`;
function plaat(t,k="",max=226,z=31){const e=maak("div",{className:"plaat "+k,textContent:t});meet.font="100px Rond";e.style.fontSize=Math.min(z,max*100/meet.measureText(t).width)+"px";return e}
function kaart(x,{r=0,groot=1,uitleg,k=""}={}){
 const e=maak("div",{className:"kaart "+(x.slides?"onderwerp ":x.doe?"karakter ":"speler ")+k},maak("div",{className:"f"},maak("img",{src:los(x.beeld||x.id),alt:"",className:VOL.includes(x.id)?"heelvol":""})),plaat(x.naam));
 if(uitleg)e.append(maak("p",{textContent:uitleg}));e.style.rotate=r+"deg";e.style.zoom=groot;return e}
const achterkant=({r=0,groot=1}={})=>{const e=maak("div",{className:"kaart achter"},maak("div",{},maak("b",{textContent:"?"})));e.style.rotate=r+"deg";e.style.zoom=groot;return e};
