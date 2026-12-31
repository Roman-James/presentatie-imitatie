/* De diavoorstelling: 4:3, thema's, knullige overgangen en animaties. */
const dfoto=(p,n)=>`img/slides/${p.id}-${n}.jpg`;
const maak=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};

const VRAAGMAN=`<svg viewBox="0 0 260 300" role="img" aria-label="Poppetje met vraagteken"><defs><radialGradient id="vg" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e4e4ea"/><stop offset="1" stop-color="#9a9aa8"/></radialGradient><linearGradient id="vr" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".5" stop-color="#e01010"/><stop offset="1" stop-color="#8a0000"/></linearGradient></defs><ellipse cx="120" cy="286" rx="104" ry="12" fill="#0003"/><g fill="none" stroke-linecap="round"><path d="M206 92q2-46 36-34t-4 58q-14 12-14 38" transform="translate(-24 10)" stroke="#700" stroke-width="27"/><path d="M206 92q2-46 36-34t-4 58q-14 12-14 38" transform="translate(-27 6)" stroke="url(#vr)" stroke-width="24"/></g><circle cx="196" cy="204" r="16" fill="url(#vr)"/><g fill="url(#vg)"><ellipse cx="78" cy="252" rx="21" ry="35"/><ellipse cx="124" cy="252" rx="21" ry="35"/><ellipse cx="100" cy="180" rx="45" ry="60"/><ellipse cx="50" cy="176" rx="15" ry="42" transform="rotate(24 50 176)"/><ellipse cx="146" cy="136" rx="14" ry="44" transform="rotate(-152 146 136)"/><circle cx="100" cy="80" r="47"/></g></svg>`;

/* ouderwetse autovormen */
const vorm=(soort,tekst,x,y,b,h,k={})=>{const V={
  pijlr:"M2 28H66V4L98 50L66 96V72H2Z",pijll:"M98 28H34V4L2 50L34 96V72H98Z",
  ster:"M50 2L58 20L72 8L72 26L90 18L82 34L98 40L84 50L98 62L81 65L88 84L70 76L66 96L53 80L40 98L36 79L18 88L22 68L3 68L16 54L2 42L18 37L10 18L30 26L33 6L44 20Z",
  wolk:"M20 4H80Q98 4 98 22V52Q98 70 80 70H46L24 97L28 70H20Q2 70 2 52V22Q2 4 20 4Z",wolkl:"M20 4H80Q98 4 98 22V52Q98 70 80 70H36L2 92L18 70Q2 68 2 52V22Q2 4 20 4Z"};
 const e=maak("div",{className:"vorm v-"+soort,innerHTML:`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${V[soort]}" fill="${k.vul||"#99ccff"}" stroke="#000" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`},maak("span",{textContent:tekst}));
 Object.assign(e.style,{left:x+"px",top:y+"px",width:b+"px",height:h+"px",animationDelay:(k.na??1.2)+"s"});e.classList.add(k.in||"in-zoom");return e};

/* volgorde van de slides: 0 = titel, 1 t/m 4 = weetjes, 5 = vragen */
const volgorde9=P=>{const l=[1,2,3,4],x=P.extra;if(x)l.splice(x.na||4,0,"extra");return[0,...(P.inleiding?["in"]:[]),...l,...(P.slot?["slot"]:[]),5]};

function maakDia(P,n,speler,W,pauze=()=>0){
 const nr=PRESENTATIES.indexOf(P),hoe=(P.indeling||["midden","zij","zij","zij","zij","man"])[n]||"zij",ix=hoe.indexOf(":"),soort=ix<0?hoe:hoe.slice(0,ix),rest=ix<0?"":hoe.slice(ix+1);
 const d=maak("div",{className:`dia thema-${P.thema} ${isNaN(n)?"x-"+n:(n?n<5?"i":"e":"t")+"-"+soort}`}),zet=(...x)=>d.append(...x);
 const img=(m,x,y,b,h,dr=0,k="")=>{const e=maak("img",{src:dfoto(P,m),alt:"",className:k});Object.assign(e.style,{left:x+"px",top:y+"px",width:b+"px",height:h+"px",rotate:dr+"deg"});if(m>5)e.onerror=()=>e.src=dfoto(P,1);return e};
 const wa=(t,st,x,y,b,h)=>{const c=wordart(t,st,b,h);c.style.left=x+"px";c.style.top=y+"px";return c};
 const vak=(t,k,x,y,b)=>{const e=maak("p",{className:k,textContent:t});Object.assign(e.style,{left:x+"px",top:y+"px",width:b+"px"});return e};
 const lijstje=(r,x,y,b,k="",t="ul")=>{const l=maak(t,{className:k});r.forEach((v,i)=>{const li=maak("li",{textContent:v,className:"in-"+["vlieg","typ","stuiter"][nr%3]});li.style.animationDelay=.9+i*.6+"s";l.append(li)});Object.assign(l.style,{left:x+"px",top:y+"px",width:b+"px"});return l};
 const knop=(t,k,x,y,b,h,f)=>{const e=maak("button",{type:"button",className:k,textContent:t,onclick:f});Object.assign(e.style,{left:x+"px",top:y+"px",width:b+"px",height:h+"px"});return e};
 const H=t=>maak("h1",{textContent:t,className:t.length>24?"lang":""}),blok=(k,x,y,b,h,...i)=>{const e=maak("div",{className:k},...i);Object.assign(e.style,{left:x+"px",top:y+"px",width:b+"px",height:h?h+"px":"auto"});return e},over=P.naam.toLowerCase().replace("dinosaurussen","dino's");
 if(n==="in"){const[s,t,v]=P.inleiding,wie=W?W.naam:"???",ik=(x,y,m,k="")=>{const e=W?maak("img",{src:`img/wie/${W.id}.jpg`,alt:"",className:"ikke "+k}):maak("div",{className:"ikke wie "+k,textContent:"?"});Object.assign(e.style,{left:x+"px",top:y+"px",width:m+"px",height:m+"px",fontSize:m*.8+"px",lineHeight:m-10+"px"});return e};({
  kaartje(){zet(H(t),blok("naamkaart",40,160,560,300,maak("b",{textContent:"HALLO"}),maak("i",{textContent:"mijn naam is"}),maak("span",{textContent:wie,className:wie.length>15?"klein":""})),ik(660,160,260),img(6,40,490,250,200,0,"heel"),vorm("wolkl",v,320,480,600,230,{vul:"#ffff99",na:1.8}))},
  stelling(){zet(H(t),vak(v,"door dik doos",60,170,840),img(1,330,340,300,250,0,"heel"),vorm("ster","WAAR",20,360,320,300,{vul:"#66ff66",na:1.4}),vorm("ster","NIET WAAR",620,360,320,300,{vul:"#ff9999",na:2}),vak(wie,"door wienaam",300,650,360))},
  foto(){d.classList.add("x-foto");zet(img(7,0,0,960,720),vorm("wolk",v,60,40,840,370,{vul:"#fff",na:.9}),ik(60,470,190),vak(wie,"door doos",270,600,460))},
  getal(){zet(wa(t,nr,30,50,900,310),vak(v,"door dik",0,390,960),img(6,60,490,290,205,0,"heel"),ik(400,500,170),img(7,620,490,290,205,0,"heel"))},
  inhoud(){zet(H(t),lijstje(P.slides.slice(1).map(x=>x[0]),40,170,540,"tel","ol"),ik(650,170,250),vak(wie,"door wienaam",600,435,350),img(1,650,500,250,195,0,"heel"))},
  waarom(){zet(wa(t,nr+2,30,20,900,190),ik(60,400,240),vak(wie,"door wienaam",5,652,350),vorm("wolkl",". . .",300,220,330,280,{vul:"#fff",na:1.2}),img(6,660,230,260,210,0,"heel"),vak(v,"door dik klein",340,520,590))},
  paspoort(){zet(blok("pas",60,50,840,430,maak("h2",{textContent:t}),ik(30,100,270),maak("dl",{},...[["Naam",wie],["Onderwerp",over],["Reden","......................"]].flatMap(([a,b])=>[maak("dt",{textContent:a}),maak("dd",{textContent:b})]))),img(1,60,505,240,190,0,"heel"),vak(v,"door dik klein",320,545,600))},
  vraag(){const[a,b]=t.split("|");zet(img(1,280,235,400,250,0,"heel"),wa(a,nr,30,20,900,200),wa(b,nr+2,30,500,900,200),ik(40,270,190),img(6,730,270,190,190))}
 }[s]||(()=>0))();return d}
 if(n==="slot"){const[s,t,v]=P.slot,r=v.split("|"),klap=(vraag,antw,k,x,y,b,h)=>{const e=knop("",k,x,y,b,h,()=>{e.classList.add("open");e.disabled=true;typeof geluid==="object"&&geluid.piep()});e.append(...vraag,maak("span",{className:"antw",textContent:antw}));return e};({
  lijst(){zet(H(t),lijstje(r,30,190,540,"tel","ol"),img(2,600,190,320,440))},
  fotos(){zet(wa(t,nr+2,30,14,900,180),...r.flatMap((q,i)=>[img(i+2,30+i*305,220,290,230),vak(i+1+". "+q,"onder",30+i*305,470,290)]))},
  diploma(){zet(blok("diploma",50,40,860,640,maak("h2",{textContent:t}),maak("em",{textContent:"voor de hele klas"}),maak("ul",{},...r.map(q=>maak("li",{textContent:"✓ "+q}))),maak("small",{textContent:"Getekend: "+(W?W.naam:"???")})),img(1,640,470,220,165,-4),vorm("ster","OK!",70,470,190,180,{vul:"#ffcc00",na:1.6}))},
  top3(){const X=[640,20,330],Y=[500,440,360],K=["#cd7f32","#c0c0c0","#ffd700"];zet(H(t),...r.flatMap((q,i)=>{const b=blok("trede",X[i],Y[i],300,720-Y[i],maak("b",{textContent:3-i}),maak("span",{textContent:q})),f=img(i+2,X[i]+45,Y[i]-190,210,185,0,"heel onderaan");b.style.background=K[i];[b,f].forEach(e=>{e.classList.add("in-zoom");e.style.animationDelay=.8+i*1.1+"s"});return[f,b]}))},
  tegel(){zet(img(1,0,0,960,720),blok("tegeltje",190,70,580,580,maak("small",{textContent:t}),maak("p",{textContent:v})))},
  rapport(){zet(blok("rapport",50,50,600,620,maak("h2",{textContent:t}),...r.map((q,i)=>{const[a,b]=q.split("="),e=maak("div",{className:"in-typ"},maak("span",{textContent:a}),maak("b",{textContent:b,className:+b<6?"rood":""}));e.style.animationDelay=.8+i*.8+"s";return e})),img(1,680,80,250,240,0,"heel"),img(5,680,390,250,240,0,"heel"))},
  invul(){zet(H(t),...r.map((q,i)=>{const[a,b]=q.split("_");return klap([maak("span",{textContent:a})],b,"gat-zin",40,170+i*175,620,145)}),img(3,690,170,240,220),img(5,690,430,240,220))},
  vragen(){const K=["#ffff66","#99ccff","#ff99cc"];zet(H(t),...r.map((q,i)=>{const[a,b]=q.split("="),e=klap([maak("img",{src:dfoto(P,i+2),alt:""}),maak("span",{textContent:a})],b,"vraagkaart",30+i*305,170,290,500);e.style.background=K[i];return e}))}
 }[s]||(()=>0))();return d}
 if(n==="extra"){const x=P.extra,kopje=t=>maak("h1",{textContent:t,className:t.length>24?"lang":""}),R=(x.opties||"").split("|"),K=["#ffff66","#99ccff","#ff99cc"];d.classList.add("x-"+x.soort);({
  film(){const web=location.protocol.startsWith("http"),url="https://www.youtube.com/watch?v="+x.yt,
    scherm=maak("div",{className:"beeldbuis"},maak("img",{src:dfoto(P,1),alt:""}),maak("button",{type:"button",className:"play",textContent:"►",onclick(){if(!web){open(url,"_blank","noopener");return}pauze(1);const f=maak("iframe",{src:`https://www.youtube-nocookie.com/embed/${x.yt}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,allow:"autoplay; encrypted-media; fullscreen",allowFullscreen:true,referrerPolicy:"strict-origin-when-cross-origin",title:x.titel});f.onload=()=>{if(typeof regelVolume==="function")for(const t of[0,300,900,2000,4000])setTimeout(()=>regelVolume(f,x.hard),t)};scherm.replaceChildren(f)}}));scherm.querySelector(".play").setAttribute("aria-label","Filmpje afspelen");
    zet(kopje(x.titel),maak("div",{className:"filmraam"},maak("b",{textContent:"Filmpje.avi"}),scherm,maak("div",{className:"balkje"},maak("a",{href:url,target:"_blank",rel:"noopener",textContent:"Open op YouTube"}))))},
  quiz(){const uit=vorm("ster",x.uitleg,540,330,410,370,{vul:"#ffff00",na:0,in:"in-zoom"});if(x.geluid)zet(knop("♪ Luister","luister",590,170,300,90,()=>typeof laatHoren==="function"&&laatHoren(x.geluid,1)));else zet(img(7,560,170,360,300,0,"heel"));
    zet(kopje(x.vraag),...R.map((t,i)=>{const b=knop("ABC"[i]+". "+t,"keus",30,190+i*165,500,130,()=>{if(i===x.goed){b.classList.add("goed");[...d.querySelectorAll(".keus")].forEach(k=>k.disabled=true);d.append(uit);typeof geluid==="object"&&geluid.tada();typeof confetti==="function"&&confetti(...midden(b),70,800)}else{b.classList.add("fout");b.disabled=true}});b.style.background=K[i];return b}))},
  stem(){zet(kopje(x.vraag),...R.map((t,i)=>{let a=0;const c=maak("b",{textContent:"0"}),b=knop("","urn",40+i*450,170,430,400,()=>{c.textContent=++a});b.append(maak("span",{textContent:t}),c);b.style.background=K[i+1];b.setAttribute("aria-label",t+", stem erbij");return b}),vak("Tel de vingers en klik","door",0,610,960))},
  doe(){let t=0;const c=knop("Start","wekker",570,250,340,340,()=>{if(t)return;let s=x.sec;c.textContent=s;pauze(1);t=setInterval(()=>{if(!c.isConnected)return clearInterval(t);c.textContent=--s||"Klaar!";if(!s){clearInterval(t);t=0;pauze(0);typeof geluid==="object"&&geluid.tada()}else if(s<=5&&typeof geluid==="object")geluid.piep()},1000)});zet(kopje(x.titel),img(1,40,190,480,340,0,"heel"),c,vak(x.vraag,"door dik klein",0,620,960))},
  geheugen(){const k=[0,7,11,13,15,23,3].map(i=>PRESENTATIES[(nr+1+i)%PRESENTATIES.length]).filter(q=>q!==P).slice(0,6),v=k.map((q,i)=>{const b=knop("","tegel",75+i%3*275,165+(i/3|0)*215,260,200,()=>{if(d.dataset.fase==="2")b.classList.toggle("open")});b.append(maak("img",{src:dfoto(q,1),alt:""}),maak("span",{textContent:"?"}));b.setAttribute("aria-label","Vakje "+(i+1));return b}),s=knop("Start","luister",330,612,300,84,()=>{d.dataset.fase="1";let w=6;s.disabled=true;s.textContent=w;const t=setInterval(()=>{s.textContent=--w;if(!w){clearInterval(t);d.dataset.fase="2";s.textContent="Wat lag waar?"}},1000)});zet(kopje(x.vraag),...v,s)}
 }[x.soort]||(()=>0))();return d}
 if(n===0){const t=P.slides[0][0],door="Door: "+(W?W.naam:speler),D=door.length>20?" langer":"";({
  midden(){zet(wa(t,nr,30,24,900,230),img(1,260,264,440,330,0,"heel"),vak(door,"door",0,622,960))},
  vol(){zet(img(1,0,0,960,720),wa(t,nr,30,30,900,250),vak(door,"door doos",D?210:300,610,D?540:360))},
  twee(){zet(img(1,40,40,340,255,0,"heel"),img(6,580,40,340,255,0,"heel"),wa(t,nr,30,310,900,250),vak(door,"door",0,600,960))},
  hoeken(){zet(img(1,24,24,210,160),img(6,726,24,210,160),img(7,24,536,210,160),img(2,726,536,210,160),wa(t,nr,30,210,900,240),vak(door,"door"+D,240,480,480))},
  links(){zet(img(1,0,0,420,720),wa(t,nr,440,170,500,220),vak(door,"door"+D,430,440,520))}}[soort]||(()=>0))();return d}
 if(n===5){const a="Dit was mijn presentatie",z="Zijn er nog vragen?",man=(x,y,b)=>{const m=maak("div",{className:"man",innerHTML:VRAAGMAN});Object.assign(m.style,{left:x+"px",top:y+"px",width:b+"px"});return m};({
  man(){zet(wa(a,nr+1,30,24,900,190),man(110,220,300),img(1,500,240,350,300,0,"heel"),maak("h1",{textContent:z}))},
  vol(){zet(img(7,0,0,960,720),wa(a,nr+1,30,20,900,190),wa(z,nr+3,30,500,900,200))},
  balon(){zet(maak("h1",{textContent:a}),man(60,250,390),vorm("wolkl",z,430,190,480,330,{vul:"#fff",na:.9}),img(1,640,500,250,190,0,"heel"))},
  einde(){zet(wa("EINDE",nr+1,130,20,700,240),img(1,60,280,280,210),img(6,340,280,280,210),img(7,620,280,280,210),vak(a+".","door",0,520,960),vak(z,"door dik",0,590,960))}}[soort]||(()=>0))();return d}
 const[t,p]=P.slides[n],b=p.split("|"),h=maak("h1",{textContent:t}),in_="in-"+["vlieg","stuiter","spiraal","typ"][(n+nr)%4];
 const lijst=(x,y,w,k="")=>{const l=maak("ul",{className:k});b.forEach((v,i)=>{const li=maak("li",{textContent:v,className:in_});li.style.animationDelay=1.3+i*.7+"s";l.append(li)});Object.assign(l.style,{left:x+"px",top:y+"px",width:w+"px"});return l};
 const paren=s=>s.split(";").map(x=>{const q=x.lastIndexOf("=");return[x.slice(0,q),x.slice(q+1)]});
 ({zij(){const r=(nr+n)%2;zet(h,lijst(r?40:514,212,430),img(n+1,r?480:40,200,440,440,0,"heel"))},
  groot(){zet(h,img(n+1,190,140,580,410,0,"heel"),lijst(0,570,960,"onderaan2"))},
  vol(){zet(img(n+1,0,0,960,720),wa(t,nr+n,30,20,900,190),lijst(90,530,780,"doos"))},
  rek(){zet(h,img(n+1,30,150,900,300),lijst(150,480,760))},
  drie(){zet(h,img(n+1,30,170,290,230),img(6,335,170,290,230),img(7,640,170,290,230),lijst(180,440,700))},
  collage(){zet(h,img(6,40,150,330,250,-9),img(7,560,140,340,255,7),img(n+1,280,240,400,300,3),lijst(40,575,900,"onderaan2"))},
  pijlen(){zet(h,img(n+1,230,150,500,520,0,"heel"),vorm("pijlr",b[0],10,170,340,200,{vul:"#ffff00",na:1.2,in:"in-vlieg"}),vorm("pijll",b[1],610,440,340,200,{vul:"#ff9966",na:1.9,in:"in-zoom"}))},
  ster(){zet(h,img(n+1,40,180,460,440,0,"heel"),vorm("ster",b[1],470,300,470,390,{vul:"#ffff00",na:2}),vak(b[0],"los "+in_,520,190,420))},
  wolk(){zet(h,img(n+1,40,330,430,360,0,"heel onderaan"),vorm("wolk",b.map(v=>/[.!?]$/.test(v)?v:v+".").join(" "),400,140,520,330,{vul:"#fff"}))},
  stappen(){zet(h,img(6,30,200,250,200),img(n+1,355,200,250,200),img(7,680,200,250,200),vorm("pijlr","",288,255,60,90,{vul:"#3366ff",na:1.1}),vorm("pijlr","",613,255,60,90,{vul:"#3366ff",na:1.6}),lijst(200,450,700))},
  wordart(){zet(h,wa(b[0],nr+n+1,30,130,900,200),wa(b[1],nr+n+3,30,320,900,200),img(n+1,360,525,240,180,0,"heel"))},
  tabel(){const T=maak("table");paren(rest).forEach((r,i)=>{const R=maak("tr",{className:"in-vlieg"},...r.map(c=>maak("td",{textContent:c})));R.style.animationDelay=1.2+i*.6+"s";T.append(R)});zet(h,T,img(n+1,280,440,400,260,0,"heel"))},
  grafiek(){const[w,een]=rest.split(":"),r=paren(w).map(x=>[x[0],+x[1]]),max=Math.max(...r.map(x=>x[1])),st=[1,2,2.5,5,10].map(x=>x*10**Math.floor(Math.log10(max/4))).find(x=>x*5>=max),top=st*Math.ceil(max/st),K=["#9999ff","#993366"],D=["#7373bf","#73264d"],L=["#b3b3ff","#ad5c85"];
   let s=`<rect width="860" height="520" fill="#fff" stroke="#000"/><path d="M110 60L140 40H600V360L570 380H110Z" fill="#c0c0c0"/><path d="M140 40V360H600M140 360L110 380" fill="none" stroke="#808080"/>`;
   for(let v=0;v<=top+st/9;v+=st){const y=360-v/top*320;s+=`<path d="M110 ${y+20}L140 ${y}H600" fill="none" stroke="#000" stroke-width="1"/><text x="98" y="${y+28}" text-anchor="end">${String(+v.toFixed(1)).replace(".",",")}</text>`}
   r.forEach(([m,v],i)=>{const x=175+i*210,H=v/top*320;s+=`<g class="staafje" style="animation-delay:${1.2+i*.7}s"><path d="M${x} ${376-H}h120v${H}h-120z" fill="${K[i%2]}" stroke="#000"/><path d="M${x} ${376-H}l24-16h120l-24 16z" fill="${L[i%2]}" stroke="#000"/><path d="M${x+120} ${376-H}l24-16v${H}l-24 16z" fill="${D[i%2]}" stroke="#000"/></g><text x="${x+65}" y="414" text-anchor="middle">${m}</text>`});
   s+=`<text x="340" y="468" text-anchor="middle" font-weight="bold">${een||""}</text>`;const g=maak("div",{className:"grafiek",innerHTML:`<svg viewBox="0 0 860 520" role="img" aria-label="Grafiek: ${r.map(x=>x.join(" ")).join(", ")} ${een||""}">${s}</svg>`});zet(h,g,img(n+1,690,235,210,280,0,"heel"))}
 }[soort]||(()=>0))();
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

/* het doek valt en gaat weer open: buigen voor het publiek */
function slotbeeld(P,W,klaar,geluid){const kop=x=>maak("img",{src:los(x.id),alt:"",className:VOL.includes(x.id)?"heelvol":""}),knop=maak("button",{className:"oval groot",onclick:klaar},maak("span",{textContent:"Punten geven"})),
 e=maak("div",{className:"slotbeeld"},maak("div",{className:"toneel"},maak("i",{className:"spot a"}),maak("i",{className:"spot b"}),maak("div",{className:"buig"},W?kop(W):maak("b",{textContent:"?"})),maak("div",{className:"maatje"},kop(P)),maak("div",{className:"publiek"})),maak("i",{className:"gordijn l"}),maak("i",{className:"gordijn r"}),maak("i",{className:"kap"}),tekst("Applaus!",{stijl:"lime",z:150,r:-4,k:"klap"}),knop);
 geluid.zwiep?.();setTimeout(()=>{if(!e.isConnected)return;geluid.tada();geluid.applaus();if(typeof confetti==="function"){confetti(...midden(e),120,1200);regen(2.5,120)}},900);return e}

/* naam naast de slide, lange namen op twee regels */
const bordje=(t,stijl,z)=>(t.length>9&&t.includes(" ")?[t.slice(0,t.lastIndexOf(" ")),t.slice(t.lastIndexOf(" ")+1)]:[t]).map(r=>tekst(r,{stijl,z,max:140}));

function diavoorstelling({P,W,speler,seconden,geheim,auto,geluid,kijk}){return new Promise(klaar=>{
 const show=document.querySelector("#show"),doek=maak("div",{className:"doek"}),klok=maak("b",{className:"klok"});
 const wie=kijk?maak("img",{src:dfoto(P,1),alt:""}):geheim?maak("div",{className:"geheim",textContent:"?"}):maak("img",{src:`img/wie/${W.id}.jpg`,alt:""});
 const kn=(t,f,l)=>{const b=maak("button",{textContent:t,onclick:f});b.setAttribute("aria-label",l);return b};
 show.replaceChildren(maak("aside",{},maak("div",{className:"lijstje"},wie),...bordje(kijk?P.naam:geheim?"Wie is dit?":W.naam,"crt",25),...(kijk?[]:bordje(speler,"crtlime",21))),doek,maak("aside",{},klok,maak("div",{className:"pijlen"},kn("◄",()=>ga(-1),"Vorige slide"),kn("►",()=>ga(1),"Volgende slide")),kn(kijk?"sluiten":"stoppen",()=>stop(),"Presentatie stoppen")));
 show.hidden=false;document.body.classList.add("toont");kolk.start();
 const rij=auto?[0,1,2,3,4,5]:volgorde9(P),laatste=rij.length;let stilSinds=0;const pauze=b=>{if(over)return;if(b){stilSinds||=Date.now()}else if(stilSinds){eind+=Date.now()-stilSinds;stilSinds=0}};
 let n=-1,nu=null,bezig=0,over=false,zak=[];let eind=Date.now()+seconden*1000;let oud=seconden;
 const stil=matchMedia("(prefers-reduced-motion:reduce)").matches;
 function toon(m){if(over)return;pauze(0);nu?.querySelector("iframe")?.remove();typeof clip==="object"&&clip.pause();const e=m===laatste?slotbeeld(P,geheim?null:W,()=>ga(1),geluid):maakDia(P,rij[m],geheim?"???":speler,geheim?null:W,pauze),o=nu,id=++bezig;
  [...doek.children].forEach(x=>x!==o&&x.remove());if(o)klaarmaken(o);doek.append(e);nu=e;n=m;if(m===laatste){pauze(1);setTimeout(()=>id===bezig&&o?.remove(),650);return}
  if(m===laatste||!o||stil){klaarmaken(e);return}
  if(!zak.length)zak=Object.keys(OVERGANG).sort(()=>Math.random()-.5);const f=OVERGANG[diavoorstelling.vast||zak.pop()],t0=performance.now();geluid.overgang();
  (function stap(){if(id!==bezig)return;const p=Math.min(1,(performance.now()-t0)/1000);f(e,p,o);if(p<1)requestAnimationFrame(stap);else{klaarmaken(e);o.remove()}})()}
 function ga(r){if(over)return;const m=n+r;if(m<0)return;if(m>laatste||kijk&&m===laatste)return stop();if(auto&&m===laatste)return;toon(m)}
 const toets=e=>{if([" ","ArrowRight","PageDown","Enter"].includes(e.key)){e.preventDefault();ga(1)}else if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();ga(-1)}else if(e.key==="Escape")stop()};
 const klik=e=>{if(doek.contains(e.target)&&!e.target.closest("button,a,iframe"))ga(1)};
 addEventListener("keydown",toets);show.addEventListener("click",klik);
 function weg(){clearInterval(t);removeEventListener("keydown",toets);show.removeEventListener("click",klik);show.hidden=true;document.body.classList.remove("toont");show.classList.remove("bijna");show.replaceChildren();klaar()}
 function stop(tijd){if(over)return;over=true;clearInterval(t);bezig++;typeof clip==="object"&&clip.pause();if(kijk)return weg();if(nu)klaarmaken(nu);if(tijd){geluid.alarm();doek.append(maak("div",{className:"tijdop"},wordart("Tijd is op!",1,900,330)));setTimeout(weg,2300)}else{geluid.applaus();weg()}}
 function tik(){if(kijk){klok.textContent=n+1+"/"+laatste;return}klok.classList.toggle("stil",!!stilSinds);if(stilSinds)return;const r=Math.max(0,Math.ceil((eind-Date.now())/1000));klok.textContent=`${r/60|0}:${String(r%60).padStart(2,"0")}`;klok.classList.toggle("haast",r<=10);show.classList.toggle("bijna",r<=10&&!kijk);if(r!==oud&&r<=10&&r)geluid.piep();oud=r;if(auto&&!over){const m=Math.min(5,Math.floor((seconden-r)/(seconden/6)));if(m>n)toon(m)}if(!r)stop(true)}
 var t=setInterval(tik,200);toon(0);tik();document.activeElement?.blur()
})}
