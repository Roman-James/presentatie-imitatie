/* Letters met dikke randen, het logo en de kaarten */
const NS="http://www.w3.org/2000/svg",svgEl=(t,a={},...k)=>{const e=document.createElementNS(NS,t);for(const[n,v]of Object.entries(a))e.setAttribute(n,v);e.append(...k);return e};
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="regenboog" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a00"/><stop offset=".25" stop-color="#ff3fa0"/><stop offset=".5" stop-color="#7a4cff"/><stop offset=".75" stop-color="#20c8ff"/><stop offset="1" stop-color="#8cf000"/></linearGradient>
<linearGradient id="lime" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ff40"/><stop offset="1" stop-color="#5cc000"/></linearGradient>
<linearGradient id="wit" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#c8b8f0"/></linearGradient></defs></svg>`);
const meet=document.createElement("canvas").getContext("2d");
const STIJLEN={
 lime:{f:"Candy",vul:"url(#lime)",l:[["#1c0a40",.27,.04,.07],["#fff",.13],["#2a5a00",.04,.01,.02]]},
 wit:{f:"Candy",vul:"#fff",l:[["#1c0a40",.24,.03,.07]]},
 paars:{f:"Candy",vul:"#3a1488",l:[["#1c0a40",.23,.03,.06],["#fff",.115],["#4b1c9c",.01]]},
 naam:{f:"Candy",vul:"#fff",l:[["#2b0f63",.2,0,.03]]},
 rond:{f:"Rond",vul:"#fff",l:[["#3c1768",.2,.03,.06]]}};
/* tekst("Hoi",{stijl,z:grootte,max:breedte,r:draaiing}) */
function tekst(t,{stijl="wit",z=60,max=9999,r=0,k=""}={}){
 const S=STIJLEN[stijl];meet.font=`100px ${S.f}`;let b=meet.measureText(t).width/100;z=Math.min(z,max/(b+.3));b*=z;
 const p=z*.15,B=b+2*p,H=z*1.32,laag=(kl,w,dx=0,dy=0)=>{const e=svgEl("text",{x:p+dx*z,y:z*1.0+dy*z,fill:kl,"font-family":S.f,"font-size":z});if(w){e.setAttribute("stroke",kl);e.setAttribute("stroke-width",w*z);e.setAttribute("stroke-linejoin","round")}e.textContent=t;return e};
 const s=svgEl("svg",{width:B,height:H,viewBox:`0 0 ${B} ${H}`,class:"tekst "+k,role:"img","aria-label":t},...S.l.map(x=>laag(...x)),laag(S.vul));if(r)s.style.rotate=r+"deg";return s}
const kop=(t,o={})=>{const h=document.createElement("h1");h.append(tekst(t,{stijl:"lime",z:76,r:-4,...o}));return h};
const BUBBEL="M250 6C390 4 486 62 484 150C482 236 380 286 262 284C240 340 190 366 140 372C168 344 178 312 172 276C76 262 8 216 10 146C12 60 110 8 250 6Z";
function logo(b=430){const d=document.createElement("div");d.className="logo";const T=(t,x,y,f,z,l,vul,a)=>[...l,[vul,0]].map(([k,w,dx=0,dy=0])=>`<text x="${x+dx}" y="${y+dy}" font-family="${f}" font-size="${z}" fill="${k}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" ${a}>${t}</text>`).join("");
 d.innerHTML=`<svg width="${b}" height="${b*.76}" viewBox="0 0 500 380" role="img" aria-label="Presentatie Imitatie"><path d="${BUBBEL}" fill="#1c0a40" stroke="#1c0a40" stroke-width="26" transform="translate(4 6)"/><path d="${BUBBEL}" fill="#0a0312" stroke="url(#regenboog)" stroke-width="17"/><path d="${BUBBEL}" fill="none" stroke="#fff8" stroke-width="2" transform="translate(-3 -4)"/><g transform="rotate(-4 250 150)">${T("Presentatie",250,138,"Dik",77,[["#1c0a40",22,3,5],["#7a4ccc",12,2,3],["#1c0a40",5]],"url(#wit)",'textLength="500" lengthAdjust="spacingAndGlyphs"')}</g><g transform="rotate(-7 260 220)">${T("Imitatie!",262,238,"Krul",128,[["#1c0a40",26,4,6],["#fff",13],["#2a5a00",4,1,2]],"url(#lime)","")}</g></svg>`;return d}

/* een verzamelkaart: van een persoon, een onderwerp of een speler */
const los=id=>`img/los/${id}.webp`;
function kaart(x,{r=0,groot=1,regels,k=""}={}){
 const l=regels??(x.doe||(x.slides?x.slides.slice(1,4).map(s=>s[0]):[]));
 const e=maak("div",{className:"kaart "+(x.slides?"onderwerp ":x.doe?"persoon ":"speler ")+k},maak("div",{className:"f"},maak("img",{src:los(x.beeld||x.id),alt:""})),tekst(x.naam,{stijl:"naam",z:38,max:232,k:"kn"}),...l.map(t=>maak("p",{textContent:t})));
 if(x.nr)e.append(maak("i",{textContent:x.nr}));e.style.rotate=r+"deg";e.style.zoom=groot;return e}
const achterkant=o=>{const e=maak("div",{className:"kaart achter"},maak("div",{},maak("b",{textContent:"?"})));e.style.rotate=(o?.r||0)+"deg";e.style.zoom=o?.groot||1;return e};
