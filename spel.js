const $=s=>document.querySelector(s),OPSLAG="presentatie-imitatie";
const leeg=()=>({koppen:[],modus:"klassiek",namen:["","","",""],minuten:3,rondes:1,schudden:true,actief:false,spelers:[],beurt:0,op1:[],op2:[],geteld:false,uit:[]});
const lees=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},schrijf=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let S={...leeg(),...lees(OPSLAG,{})};const bewaar=()=>schrijf(OPSLAG,S);
const wie=id=>PERSONAGES.find(w=>w.id===id),DIER=[...new Set(["hamsters","dinos","goudvissen","pizza","flamingos","octopussen","eieren","cactussen","tractors","slakken","pinguins","kabouters","koeien","haaien","duiven","wc",...PRESENTATIES.map(p=>p.id)])].filter(d=>!["maan","kaas","bananen","vulkanen"].includes(d)),beeld=i=>DIER[i%DIER.length];
/* elke speler heeft een eigen hoofdje: S.koppen[i] is een plek in DIER */
const kopVan=i=>{for(let k=0;k<=i;k++)if(S.koppen[k]==null){let n=0;while(S.koppen.includes(n))n++;S.koppen[k]=n}return S.koppen[i]};
const anderHoofd=i=>{let n=kopVan(i);do n=(n+1)%DIER.length;while(S.koppen.slice(0,S.namen.length).some((k,j)=>j!==i&&k===n));S.koppen[i]=n;return n};
const MODI={
 klassiek:{naam:"Klassiek",uitleg:"Iedereen ziet wie je nadoet",beeld:"trump"},
 raad:{naam:"Raad wie",uitleg:"Alleen jij weet wie je nadoet",beeld:"queen"},
 trein:{naam:"Sneltrein",uitleg:"1 minuut, slides gaan vanzelf",beeld:"verstappen"}};

/* ---------- geluid ---------- */
let ac,aan=true,meester,muziekUit;
/* vol = piepjes, stemmen en fragmenten, muz = muziek */
const KLANK={vol:.8,muziek:true,...(()=>{try{return JSON.parse(localStorage.getItem("presentatie-imitatie-geluid"))}catch{}})()};KLANK.muz??=KLANK.vol;aan=KLANK.vol>0;
const uitgang=()=>{ac??=new AudioContext();if(!meester){meester=ac.createGain();meester.connect(ac.destination);muziekUit=ac.createGain();muziekUit.connect(ac.destination)}muziekUit.gain.value=KLANK.muz;meester.gain.value=KLANK.vol;return meester};
const toon=(f,d=.1,v=.05,t=0,s="square",naar)=>{if(!aan)return;try{uitgang();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),b=ac.currentTime+t;o.type=s;o.frequency.setValueAtTime(f,b);if(naar)o.frequency.exponentialRampToValueAtTime(naar,b+d);g.gain.setValueAtTime(v,b);g.gain.exponentialRampToValueAtTime(.0001,b+d);o.connect(g).connect(meester);o.start(b);o.stop(b+d)}catch{}};
const ruis=(d,v,t=0,hz=1500)=>{if(!aan)return;try{uitgang();const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type="bandpass";f.frequency.value=hz;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(meester);s.start(ac.currentTime+t)}catch{}};
/* opgenomen geluidjes uit klanken.js: speel(naam, hard, toonhoogte) */
const FX={};
function laadFX(){for(const[k,u]of Object.entries(KLANKEN)){const b=atob(u.split(",")[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);ac.decodeAudioData(a.buffer).then(x=>FX[k]=x).catch(()=>{})}}
const speel=(k,v=1,hoogte=1,t=0)=>{if(!aan||!FX[k])return;try{uitgang();const s=ac.createBufferSource(),g=ac.createGain();s.buffer=FX[k];s.playbackRate.value=hoogte;g.gain.value=v;s.connect(g).connect(meester);s.start(ac.currentTime+t)}catch{}};
let tikNr=0;
const geluid={overgang(){[()=>ruis(.6,.35),()=>toon(1800,.35,.05,0,"sawtooth",200),()=>toon(180,.4,.07,0,"sine",700),()=>{for(let i=0;i<8;i++)ruis(.04,.3,i*.07,3000)}][Math.random()*4|0]()},piep:()=>toon(900,.12,.06),alarm:()=>[0,.35,.7].forEach(t=>toon(170,.3,.12,t,"sawtooth")),applaus:()=>speel("applaus",1),tada:()=>speel("tada",.8),klik:()=>speel("klik",.6),
 tel(i){if(i<3){toon(330,.28,.12,0,"triangle");toon(660,.2,.05);toon(150,.25,.25,0,"sine",50)}else{[523,659,784,1047].forEach(f=>toon(f,.7,.05,0,"sawtooth"));toon(200,.5,.3,0,"sine",45);ruis(.5,.4,0,4000)}},
 trommel(sec){for(let t=0;t<sec;t+=.055){const p=t/sec;ruis(.05,.15+p*.35,t,280+p*120)}},
 /* houten tik van het rad: snel = licht en zacht, langzaam = dieper en harder */
 pin(p){tikNr=(tikNr+1+(Math.random()*3|0))%4;speel("tik"+tikNr,.95-.5*Math.min(1,p),.88+.34*Math.min(1,p)+Math.random()*.04)},
 zwiep:()=>speel("zwiep",.7),hart:n=>speel("hart",.5+.5*n),stop:()=>speel("stop",1),boem(){toon(170,.35,.3,0,"sine",45);ruis(.15,.3,0,500)},tik:p=>speel("tik1",.4,.8+p*.6)};

/* elk karakter en onderwerp heeft een geluidje: geluid/<id>.mp3 */
const clip=new Audio();clip.preload="auto";
const laatHoren=id=>{if(!aan)return;clip.volume=KLANK.vol*.7;clip.src=`geluid/${id}.mp3`;clip.play().catch(()=>{})};
addEventListener("pointerdown",()=>{if(clip.src)return;clip.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";clip.play().catch(()=>{})},{once:true});

/* fragmenten van YouTube even hard maken: 4e getal bij film in data.js */
const regelVolume=(f,v=60)=>{f.dataset.vol=v;f.contentWindow?.postMessage(JSON.stringify({event:"command",func:"setVolume",args:[Math.round(v*KLANK.vol)]}),"*")};

/* ---------- muziek ----------
   Vier nummers van Kevin MacLeod. Welke je hoort hangt af van het scherm, en ze lopen in elkaar over.
   Praat er iemand, dan gaat de muziek zachter. Tijdens een presentatie is het stil. */
const MUZIEK={menu:.42,klaar:.42,draaien:.6,winnaar:.55},NUMMERS={};
const nummer=()=>{const k=$("#scherm").className,t=$("#stage").classList;if(!$("#show").hidden||$(".aftel"))return"";if(t.contains("draait"))return"draaien";if(k==="s-einde")return"winnaar";if(k==="s-klaar"||k==="s-rad")return"klaar";return"menu"};
function speelNummer(k){const n=NUMMERS[k]??={nu:0};if(n.klaar||n.bezig)return n;n.bezig=true;
 if(location.protocol.startsWith("http"))fetch(`muziek/${k}.mp3`).then(r=>r.arrayBuffer()).then(b=>{uitgang();return ac.decodeAudioData(b)}).then(b=>{n.buffer=b;n.klaar=true}).catch(()=>{});
 else{n.audio=new Audio(`muziek/${k}.mp3`);n.audio.loop=true;n.klaar=true}return n}
function mengMuziek(){if(!mengMuziek.mag)return;const wil=KLANK.muziek&&KLANK.muz&&!document.hidden?nummer():"",praat=!clip.paused&&clip.src.includes("geluid/")||!!document.querySelector("iframe");
 if(wil)speelNummer(wil);
 for(const k in NUMMERS){const n=NUMMERS[k],doel=k===wil?MUZIEK[k]*(praat?.12:1-.75*(rad.stil||0)):0;if(!n.klaar)continue;
  if(doel&&!n.speelt){n.speelt=true;n.nu=0;if(n.audio)n.audio.play().catch(()=>n.speelt=false);else{n.g=ac.createGain();n.g.gain.value=0;uitgang();n.g.connect(muziekUit);n.bron=ac.createBufferSource();n.bron.buffer=n.buffer;n.bron.loop=true;n.bron.connect(n.g);n.bron.start(0,n.plek||0);n.sinds=ac.currentTime-(n.plek||0)}}
  if(!n.speelt)continue;n.nu+=(doel-n.nu)*(doel<n.nu?.3:.14);
  if(n.audio)n.audio.volume=Math.min(1,n.nu*KLANK.muz);else n.g.gain.setTargetAtTime(n.nu,ac.currentTime,.05);
  if(!doel&&n.nu<.01){n.speelt=false;if(n.audio)n.audio.pause();else{n.plek=k==="menu"||k==="klaar"?(ac.currentTime-n.sinds)%n.buffer.duration:0;n.bron.stop();n.g.disconnect()}if(n.audio&&(k==="draaien"||k==="winnaar"))n.audio.currentTime=0}}}
setInterval(mengMuziek,100);
for(const e of["pointerdown","keydown"])addEventListener(e,()=>{mengMuziek.mag=true;try{uitgang();ac.resume();FX.bezig||=laadFX()||1}catch{}},{once:true});
function zetVolume(v){KLANK.vol=v;aan=v>0;if(meester)meester.gain.value=v;clip.volume=v*.7;if(!aan)clip.pause();document.querySelectorAll("iframe[data-vol]").forEach(f=>regelVolume(f,+f.dataset.vol));schrijf(OPSLAG+"-geluid",KLANK);toonKlank()}
function zetMuziek(v){KLANK.muz=v;KLANK.muziek=v>0;if(muziekUit)muziekUit.gain.value=v;schrijf(OPSLAG+"-geluid",KLANK);toonKlank()}
function toonKlank(){const m=KLANK.muziek&&KLANK.muz>0;for(const[s,b]of[["geluid",aan||m],["demp",aan],["muziek",m]])document.querySelectorAll(`[data-doe=${s}],[data-klank=${s}]`).forEach(e=>e.tagName==="BUTTON"?e.setAttribute("aria-pressed",b):e.classList.toggle("stil",!b));for(const[s,v]of[["#volume",KLANK.vol],["#volume2",m?KLANK.muz:0]]){const r=$(s);r.value=v*100;r.style.setProperty("--v",v*100+"%")}}

/* ---------- bouwstenen ---------- */
const pas=()=>{const iw=document.documentElement.clientWidth,ih=document.documentElement.clientHeight,st=$("#stage"),mob=ih>iw*1.02,B=mob?480:1280,H=mob?Math.max(860,480*ih/iw):720,k=Math.min(iw/B,ih/H);st.classList.toggle("mob",mob);document.body.classList.toggle("mobiel",mob);st.style.width=B+"px";st.style.height=H+"px";st.style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener("resize",pas);pas();
const div=(k,...x)=>maak("div",{className:k},...x),druk=(k,f,...x)=>maak("button",{className:k,onclick(){geluid.klik();f()}},...x);
const oval=(t,f,k="")=>druk("oval "+k,f,maak("span",{textContent:t})),pil=(t,f,k="")=>druk("pil "+k,f,maak("span",{textContent:t}));
const plaatje=(id,k="")=>maak("img",{src:los(id),alt:"",className:"los "+k});
const speler=()=>S.spelers[S.beurt%S.spelers.length],totaal=()=>S.spelers.length*S.rondes,bezig=()=>S.spelers.length&&S.beurt<totaal();
const spelerkaart=(p,o)=>kaart({naam:p.naam,beeld:beeld(p.foto)},o);
const doetMee=L=>{const a=L.filter(x=>!S.uit.includes(x.id));return a.length?a:L};
const PIJL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 3 12l10 9v-6h8V9h-8z"/></svg>',HUIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z"/></svg>';
/* terug = [functie, tekst]: de knop linksboven */
function toonScherm(naam,terug,...inhoud){const s=$("#scherm"),anders=!s.classList.contains("s-"+naam);s.className="s-"+naam;clearInterval(home.klok);
 if(terug){const b=druk("terug",terug[0]);b.innerHTML=(terug[1]==="Menu"?HUIS:PIJL)+`<span>${terug[1]||"Terug"}</span>`;inhoud.unshift(b)}s.replaceChildren(...inhoud);s.scrollTop=0;if(anders&&naam!=="einde")binnenkomen(inhoud.filter(Boolean))}
const naarMenu=[()=>{if(!$("#stage").classList.contains("draait"))home()},"Menu"];
/* Jep houdt een presentatie over ... als ... */
function zin(p,o,w,nu){const gat=(x,k,n)=>{const e=div("gat "+k+(x?" vol":"")+(nu===n?" nu":""));const zet=t=>e.replaceChildren(tekst(t||"?",{stijl:"dik",z:40,max:318}));zet(x);e.zet=zet;return e};
 const a=gat(o,"g-onderwerp",1),b=gat(w,"g-karakter",2),e=div("zin",div("wie",plaatje(beeld(p.foto)),tekst(p.naam,{stijl:"lime",z:44,max:230}),tekst("houdt een presentatie over",{z:36,max:$("#stage").classList.contains("mob")?290:600})),div("gaten",a,tekst("als",{z:46}),b));e.gat=nu===2?b:a;return e}
const plek=p=>1+S.spelers.filter(x=>x.punten>p.punten).length,opStand=()=>[...S.spelers].sort((a,b)=>b.punten-a.punten);

/* ---------- homepage ---------- */
const ICO={kaarten:'<rect x="6" y="8" width="28" height="42" rx="4" transform="rotate(-12 20 30)"/><rect x="26" y="6" width="28" height="42" rx="4" transform="rotate(10 40 28)" stroke="#65349c" stroke-width="3"/>',papier:'<path d="M8 4h34l12 12v36H8z"/><path d="M15 20h30M15 29h32M15 38h22" stroke="#65349c" stroke-width="4"/>',uitleg:'<path d="M4 4h56v34H32L18 52V38H4z"/><path d="M25 14c4-5 15-3 13 3-1 4-6 4-6 8M32 29v4" stroke="#65349c" stroke-width="5" fill="none"/>',ster:'<path d="M32 2l9 19 21 3-15 15 4 21-19-10-19 10 4-21L2 24l21-3z"/>'};
const icoon=(i,t,k,f)=>{const e=typeof f==="string"?maak("a",{href:f,target:"_blank"}):maak("button",{onclick(){geluid.klik();f()}});e.className="icoon "+k;e.innerHTML=`<svg width="64" height="56" viewBox="0 0 64 56" fill="#fff" aria-hidden="true">${ICO[i]}</svg><span>${t}</span>`;return e};
const hussel=L=>L.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function home(){S.actief=false;const O=hussel(doetMee(PRESENTATIES)),K=hussel(doetMee(PERSONAGES)),KOP=hussel(PERSONAGES.filter(w=>!["dracula","snoop","freek","oprah"].includes(w.id)));let n=0;
 const plek=(L,k,r)=>{const e=div("wissel "+k);e.zet=i=>{const x=L[i%L.length],b=druk("",()=>groot(x),kaart(x,{r}));b.setAttribute("aria-label",x.naam);e.replaceChildren(b)};e.zet(0);return e};
 const o=plek(O,"w1",-5),w=plek(K,"w2",5),strook=div("strook",...KOP.slice(0,9).map(x=>div("",plaatje(x.id))));
 const speel=druk("speel",kies,tekst("Spelen!",{stijl:"paars",z:104,r:-5}));
 toonScherm("home",null,strook,div("duo2",maak("span",{textContent:"Een presentatie over"}),o,maak("em",{textContent:"als"}),w),logo(410),
  div("iconen",icoon("kaarten","Kaarten","i1",()=>alleKaarten()),icoon("papier","Papiertjes","i2","papiertjes.pdf"),icoon("uitleg","Uitleg","i3",uitleg),icoon("ster","Winnaars","i4",winnaars)),
  bezig()?oval("Verder spelen",()=>{S.actief=true;tussenstand()},"verder"):plaatje("hamsters","hamster"),speel);
 home.klok=setInterval(()=>{n++;n%2?w.zet((n+1)/2):o.zet(n/2);const i=(n*4)%9;strook.children[i].replaceChildren(plaatje(KOP[(9+n)%KOP.length].id,"nieuw"))},2200)}

/* ---------- kaarten: bekijken, horen, aan en uit ---------- */
/* echt fragment: film:["youtube-id", van, tot] in data.js; zonder internet klinkt geluid/<id>.mp3 */
const heeftFilm=x=>x.film&&location.protocol.startsWith("http")&&navigator.onLine;
function geluidje(x){if(!heeftFilm(x)){const b=druk("hoor",()=>laatHoren(x.id),"♪");b.speel=()=>laatHoren(x.id);return b}
 const [id,van,tot,hard]=x.film,e=div("tv"),knop=druk("hoor",()=>start(),"►"),stil=()=>e.replaceChildren(maak("img",{src:PERSONAGES.includes(x)?`img/wie/${x.id}.jpg`:dfoto(x,1),alt:""}),knop);knop.setAttribute("aria-label","Fragment afspelen");
 function start(){clip.pause();const f=maak("iframe",{src:`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&start=${van}&end=${tot}&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,allow:"autoplay; encrypted-media; fullscreen",title:x.naam,referrerPolicy:"strict-origin-when-cross-origin"});
  const hoor=m=>{if(!f.isConnected)return removeEventListener("message",hoor);if(m.source!==f.contentWindow)return;try{const d=JSON.parse(m.data);if(d.event==="onReady"||d.event==="initialDelivery"||d.info?.playerState===1||d.info?.playerState===-1)regelVolume(f,hard);if(d.info?.playerState===0){removeEventListener("message",hoor);stil()}}catch{}};
  addEventListener("message",hoor);f.onload=()=>f.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}',"*");f.dataset.vol=hard??60;e.replaceChildren(f)}
 e.speel=()=>{if(aan)start()};stil();return e}
/* een kaart in het groot, met geluid en bij onderwerpen de presentatie */
function groot(x,aanuit){const g=geluidje(x),r=[g],o=div("raak heel",kaart(x,{r:-3,groot:1.35})),weg=()=>{clip.pause();o.remove()};
 if(PRESENTATIES.includes(x))r.push(oval("Bekijk presentatie",async()=>{clip.pause();$("#scherm").inert=true;o.remove();await diavoorstelling({P:x,speler:"jij",kijk:true,geluid});$("#scherm").inert=false},"smal"));
 /* grote schakelaar: deze wel of niet */
 if(aanuit){const mee=()=>!S.uit.includes(x.id),kies=(t,k,wel)=>{const b=druk("keus "+k,()=>{if(mee()!==wel)aanuit();z();geluid.klik();clearTimeout(groot.t);groot.t=setTimeout(weg,420)},maak("i",{textContent:wel?"✓":"✕"}),maak("span",{textContent:t}));b.wel=wel;return b},A=[kies("Deze wel","wel",true),kies("Deze niet","niet",false)],z=()=>{A.forEach(b=>{const nu=b.wel===mee();b.classList.toggle("nu",nu);b.setAttribute("aria-pressed",nu)});o.classList.toggle("doetniet",!mee())};z();r.unshift(div("welniet",...A))}
 r.push(pil("Sluiten",weg));o.append(div("",...r));o.onclick=e=>e.target===o&&weg();$("#scherm").append(o);g.speel()}
const MAN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="14.5" r="6"/><path d="M14 10 21 3M14.5 3H21V9.5"/></svg>',VROUW='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="6"/><path d="M12 14.5V23M8 19h8"/></svg>';
function alleKaarten(soort="wie",mv=""){const A=soort==="wie"?PERSONAGES:PRESENTATIES,L=mv?A.filter(x=>x.mv.includes(mv)):A,teller=maak("b",{className:"teller"}),aanuit=x=>{S.uit=S.uit.includes(x.id)?S.uit.filter(i=>i!==x.id):[...S.uit,x.id];bewaar();kijk()};
 const vakken=L.map(x=>{const b=druk("open",()=>groot(x,()=>aanuit(x)),kaart(x,{groot:.5})),e=div("vakje",b,maak("em",{textContent:"niet"}));e.kijk=()=>{const mee=!S.uit.includes(x.id);e.classList.toggle("uit",!mee);b.setAttribute("aria-label",x.naam+(mee?" doet mee":" doet niet mee"))};return e});
 const kijk=()=>{vakken.forEach(e=>e.kijk());const n=L.filter(x=>!S.uit.includes(x.id)).length;teller.textContent=n?`${n} van ${L.length}`:"Niks aan"};
 const allen=(t,f)=>pil(t,()=>{f();bewaar();kijk()},"mini"),ids=L.map(x=>x.id);
 /* zo veel kaarten naast elkaar dat de rijen vol zijn */
 const n=L.length,kol=n%9===0&&n>=27?9:n%10===0&&n>=30?10:n>24?10:8,album=div("album",...vakken);album.style.setProperty("--kol",kol);album.style.setProperty("--zoom",Math.min(1,kol===8?1:n/kol>3?.72:.82));
 toonScherm("kaarten",[home],div("tabs",pil("Karakters",()=>alleKaarten("wie"),soort==="wie"?"aan":""),pil("Onderwerpen",()=>alleKaarten("wat"),soort==="wat"?"aan":"")),div("alles",...(soort==="wie"?[["m","Mannen",MAN],["v","Vrouwen",VROUW]].map(([k,t,i])=>{const b=druk("mv "+k+(mv===k?" aan":""),()=>alleKaarten("wie",mv===k?"":k));b.innerHTML=i;b.setAttribute("aria-label",t);b.setAttribute("aria-pressed",mv===k);b.title=t;return b}):[]),teller,allen("Alles wel",()=>S.uit=S.uit.filter(i=>!ids.includes(i))),allen("Alles niet",()=>S.uit=[...new Set([...S.uit,...ids])])),album);kijk();vakken.forEach((e,i)=>beweeg(e,[{transform:"scale(0) rotate(-25deg)"},{transform:"none"}],360,i*16))}
function uitleg(){const s=(n,i,t,u)=>div("stap",plaatje(i),tekst(n+". "+t,{z:40,max:235}),maak("p",{textContent:u}));
 toonScherm("uitleg",[home],kop("Uitleg"),div("zwart stappen",s(1,"flamingos","Draai","Het rad kiest je onderwerp"),s(2,"elvis","Nog een keer","Nu weet je wie je nadoet"),s(3,"octopussen","Presenteer","Lees je papiertje en blader zelf"),s(4,"mario","Punten","Iets geleerd? Goed nagedaan?")),div("knoppen",pil("Papiertjes printen",()=>open("papiertjes.pdf","_blank"),"breed"),oval("Spelen!",kies)))}
function winnaars(){const L=lees(OPSLAG+"-winnaars",[]).slice(0,5);toonScherm("winnaars",[home],kop("Winnaars"),L.length?div("eregalerij",...L.map((w,i)=>kaart({naam:w.naam,beeld:beeld(w.foto)},{uitleg:`${w.punten} punten, ${w.dag}`,r:[-4,3,-2,4,-3][i],groot:.76}))):div("nogniet",plaatje("slakken"),tekst("Nog niemand...",{z:60,max:420})),div("knoppen",...(L.length?[pil("Reset",()=>{const o=div("raak heel vraagt",div("",tekst("Alles wissen?",{z:72,max:900}),pil("Ja, wissen",()=>{schrijf(OPSLAG+"-winnaars",[]);winnaars()},"breed"),pil("Nee",()=>o.remove())));$("#scherm").append(o)},"breed")]:[]),oval("Spelen!",kies)))}

/* ---------- spel kiezen ---------- */
function kies(){toonScherm("kies",[home],kop("Kies je spel"),div("modi",...Object.entries(MODI).map(([k,m],i)=>druk("modus m-"+k,()=>{S.modus=k;bewaar();instellen()},kaart(m,{uitleg:m.uitleg,r:[-4,2,5][i],groot:1.08})))))}

/* ---------- spelers en instellingen ---------- */
function instellen(){const lijst=div("namen"),tel=maak("b");
 const teken=()=>{lijst.replaceChildren(...S.namen.map((n,i)=>{const v=maak("input",{value:n,placeholder:"Speler "+(i+1),maxLength:12,oninput(){S.namen[i]=v.value;bewaar()},onkeydown(e){if(e.key!=="Enter")return;const l=[...lijst.querySelectorAll("input")];(l[i+1]||v).focus()}});v.setAttribute("aria-label","Naam speler "+(i+1));const h=druk("hoofd",()=>{h.replaceChildren(plaatje(beeld(anderHoofd(i))));bewaar();beweeg(h.firstChild,[{transform:"rotateY(180deg) scale(.4)"},{transform:"none"}],420)},plaatje(beeld(kopVan(i))));h.setAttribute("aria-label","Ander hoofdje voor speler "+(i+1));return div("naamvak",h,v)}));lijst.classList.toggle("veel",S.namen.length>8);tel.textContent=S.namen.length};
 const bol=(t,f,l)=>{const b=druk("bol",()=>{f();bewaar();teken()},t);b.setAttribute("aria-label",l);return b};
 const keuze=(t,k,o)=>{const r=div("opties"),z=()=>r.replaceChildren(...o.map(([w,l])=>{const b=pil(l,()=>{S[k]=w;bewaar();z()},S[k]===w?"aan":"");b.setAttribute("aria-pressed",S[k]===w);return b}));z();return div("keuze",maak("h2",{textContent:t}),r)};
 const rechts=div("instel");if(S.minuten===1)S.minuten=3;if(S.modus!=="trein")rechts.append(keuze("Tijd","minuten",[[2,"2 min"],[3,"3 min"],[5,"5 min"]]));
 rechts.append(keuze("Rondes","rondes",[[1,"1"],[2,"2"],[3,"3"]]),keuze("Volgorde","schudden",[[true,"Husselen"],[false,"Op lijst"]]));
 teken();toonScherm("instellen",[kies],kop("Wie doen er mee?",{z:60}),div("zwart",div("aantal",maak("h2",{textContent:"Spelers"}),bol("-",()=>S.namen.length>2&&(S.namen.pop(),S.koppen.length=Math.min(S.koppen.length,S.namen.length)),"Speler minder"),tel,bol("+",()=>S.namen.length<16&&S.namen.push(""),"Speler erbij")),lijst),rechts,druk("speel",nieuw,tekst("Start!",{stijl:"paars",z:92,r:-5}),maak("small",{textContent:MODI[S.modus].naam})))}
function nieuw(){const g=[];S.spelers=S.namen.map((n,i)=>{let b=n.trim()||"Speler "+(i+1),x=b,k=2;while(g.includes(x))x=b+" "+k++;g.push(x);return{naam:x,foto:kopVan(i),punten:0,info:0,imitatie:0}});
 if(S.schudden)for(let i=S.spelers.length-1;i;i--){const j=Math.random()*(i+1)|0;[S.spelers[i],S.spelers[j]]=[S.spelers[j],S.spelers[i]]}
 Object.assign(S,{beurt:0,op1:[],op2:[],actief:true,geteld:false});bewaar();volgorde()}
const rijtje=(p,nr,punt)=>{const e=div("rijtje",plaatje(beeld(p.foto)),div("balk",maak("b",{textContent:p.naam})));if(nr)e.append(maak("em",{textContent:nr}));if(punt!=null)e.append(maak("strong",{className:"bal",textContent:punt}));return e};
function volgorde(){geluid.tada();const n=S.spelers.length;toonScherm("volgorde",[instellen],kop("De volgorde"),div("lijst"+(n>8?" veel":n>5?" twee":""),...S.spelers.map((p,i)=>{const l=rijtje(p,i+1);l.style.animationDelay=i*.12+"s";return l})),div("eerst",spelerkaart(speler(),{r:5}),oval("Begin!",()=>rad(1),"groot")))}

/* ---------- het rad ---------- */
let P,W;
function zijbalk(){const r=opStand();return div("zij"+(r.length>5?" veel":""),tekst("Stand",{z:r.length>5?40:50,r:4}),...r.map(p=>{const e=rijtje(p,0,p.punten);if(p===speler())e.classList.add("nu");return e}))}
const RADKLEUR=[["#ff2f7d","#a8003f"],["#ff8a00","#c23c00"],["#ffd000","#e07a00"],["#5fd000","#1f7a00"],["#00c8e8","#0060b0"],["#3f6bff","#1a20a0"],["#b44cff","#5a10a8"]];
/* De maat van de muziek: [slagen per minuut, eerste slag]. De lampjes lopen daarop mee. */
const MAAT={klaar:[99,.014],draaien:[168,.004]};
const slag=()=>{const k=nummer(),n=NUMMERS[k],[bpm,nul]=MAAT[k]||MAAT.klaar,t=n?.speelt&&n.sinds!=null?ac.currentTime-n.sinds-nul:n?.speelt&&n.audio?n.audio.currentTime-nul:performance.now()/1000;return Math.max(0,t*bpm/60)};
/* er staan steeds 14 kaarten op het rad, elke beurt andere */
function rad(stap){
 const tweede=stap===2,alle=doetMee(tweede?PERSONAGES:PRESENTATIES),op=tweede?"op2":"op1";if(alle.every(x=>S[op].includes(x.id)))S[op]=[];
 const vrij=hussel(alle.filter(x=>!S[op].includes(x.id))),N=14,lijst=vrij.slice(0,N);while(lijst.length<N)lijst.push(vrij[lijst.length%vrij.length]);
 const R=400,D=2*R+90,M=D/2,vol=Math.PI*2,st=vol/N,H=st/2,scherp=Math.min(2,Math.max(1,$("#stage").getBoundingClientRect().width/$("#stage").offsetWidth*devicePixelRatio)),doek=(k,f=1)=>{const c=maak("canvas",{width:D*f,height:D*f,className:k});c.getContext("2d").scale(f,f);return c};
 const schijf=doek("schijf",scherp),s=schijf.getContext("2d"),glans=doek("",scherp),q=glans.getContext("2d"),licht=doek("licht"),g=licht.getContext("2d");
 const z=zin(speler(),tweede?P.naam:"",S.modus==="raad"?"???":"",stap),dr=druk("naaf",()=>draai(1),maak("span",{},tekst("Draai!",{stijl:"lime",z:66,r:-6})));let hoek=Math.random()*vol,bezig=false,klaar=false;
 /* gouden rand, glans over het rad */
 {const ring=(r,k,w)=>{q.beginPath();q.arc(M,M,r,0,7);q.strokeStyle=k;q.lineWidth=w;q.stroke()},goud=q.createConicGradient(-1.2,M,M);["#fff3a8","#e8a200","#8a4a00","#ffd84a","#fff8c8","#d08a00","#7a3c00","#ffcf30","#fff3a8"].forEach((k,i,a)=>goud.addColorStop(i/(a.length-1),k));ring(R+16,"#1a0530",36);ring(R+16,goud,30);ring(R+16,"#3a0a5a",17);ring(R+29,"#ffffffaa",1.5);ring(R+2,goud,5);
  let f=q.createRadialGradient(M,M,R*.2,M,M,R);f.addColorStop(0,"#1c0a40bb");f.addColorStop(.45,"#0000");f.addColorStop(.95,"#0000");f.addColorStop(1,"#0007");q.fillStyle=f;q.beginPath();q.arc(M,M,R,0,7);q.fill();
  f=q.createLinearGradient(M-R,M-R,M+R*.6,M+R*.6);f.addColorStop(0,"#ffffff55");f.addColorStop(.36,"#ffffff12");f.addColorStop(.37,"#0000");q.fillStyle=f;q.beginPath();q.arc(M,M,R-3,0,7);q.fill()}
 /* een punt: kleur met stralen, het plaatje, en de naam rond langs de rand */
 function vak(i,p){const x=lijst[i],[K1,K2]=RADKLEUR[i%7];s.save();s.translate(M,M);s.rotate(i*st);s.beginPath();s.moveTo(0,0);s.arc(0,0,R,-Math.PI/2-H,-Math.PI/2+H);s.closePath();s.save();s.clip();
  const f=s.createRadialGradient(0,0,60,0,0,R);f.addColorStop(0,K2);f.addColorStop(.75,K1);f.addColorStop(1,K1);s.fillStyle=f;s.fillRect(-R,-R,2*R,2*R);
  s.fillStyle="#ffffff1c";for(let k=-3;k<=3;k+=2){s.beginPath();s.moveTo(0,-R*.62);for(const h of[k*.16-.07,k*.16+.07])s.lineTo(Math.sin(h)*R,-R*.62-Math.cos(h)*R);s.fill()}
  /* de naam: dikke letters met rand, rond langs de rand, lange namen op twee regels */
  s.font="100px Dik";const breed=t=>s.measureText(t).width/100,ruim=2*H*(R-40)-22;let regels=[x.naam];const knip=[...x.naam.matchAll(/[ -]/g)].map(m=>m.index+(m[0]==="-"?1:0)).map(k=>[x.naam.slice(0,k).trim(),x.naam.slice(k).trim()]).sort((a,b)=>Math.max(...a.map(breed))-Math.max(...b.map(breed)))[0];if(knip&&breed(x.naam)*25>ruim)regels=knip;
  const maten=regels.map(t=>Math.min(regels.length>1?27:31,ruim/breed(t))),diep=26+maten.reduce((a,b)=>a+b*.98,0);
  if(p){const v=VOL.includes(x.id),w=(v?108:132)-(regels.length>1?12:0),y=-R+diep+(v?4:0);s.save();s.shadowColor="#000a";s.shadowBlur=9;s.shadowOffsetY=5;if(v){s.beginPath();s.arc(0,y+w/2+4,w/2,0,7);s.fillStyle="#fff";s.fill();s.shadowColor="#0000";s.beginPath();s.arc(0,y+w/2+4,w/2-4,0,7);s.clip()}s.drawImage(p,-w/2,y+(v?4:0),w,w);s.restore()}
  const donker=s.createRadialGradient(0,0,R-diep-26,0,0,R);donker.addColorStop(0,"#1c0a4000");donker.addColorStop(1,"#1c0a4099");s.fillStyle=donker;s.fillRect(-R,-R,2*R,2*R);
  s.restore();let af=26;regels.forEach((t,n)=>{const z=maten[n],r=R-af-z*.42;af+=z*.98;s.save();s.font=z+"px Dik";s.textAlign="center";s.textBaseline="alphabetic";s.lineJoin="round";const tot=s.measureText(t).width+t.length*.6,letters=[...t].map((c,i)=>[c,(s.measureText(t.slice(0,i)).width+s.measureText(c).width/2+i*.6-tot/2)/r]);
   const vul=s.createLinearGradient(0,-r-z*.36,0,-r+z*.4);vul.addColorStop(.35,"#fff");vul.addColorStop(1,"#ffd84a");
   for(const[w,k,dy]of[[z*.3,"#1c0a40",2.5],[z*.3,"#1c0a40",0],[0,vul,0]])for(const[c,h]of letters){s.save();s.rotate(h);if(w){s.strokeStyle=k;s.lineWidth=w;s.strokeText(c,0,-r+z*.36+dy)}else{s.fillStyle=k;s.fillText(c,0,-r+z*.36)}s.restore()}s.restore()});
  s.rotate(-H);s.strokeStyle="#1c0a40";s.lineWidth=7;s.beginPath();s.moveTo(0,0);s.lineTo(0,-R);s.stroke();s.strokeStyle="#ffe070";s.lineWidth=3;s.stroke();const k=s.createRadialGradient(-3,-R+7,1,0,-R+10,10);k.addColorStop(0,"#fff");k.addColorStop(.4,"#ffd84a");k.addColorStop(1,"#8a4a00");s.fillStyle=k;s.beginPath();s.arc(0,-R+10,9,0,7);s.fill();s.restore()}
 /* lampjes: 28 stuks, precies 2 per punt. aan = welke er branden */
 const lamp=(kl,gloed)=>{const c=maak("canvas",{width:48,height:48}),k=c.getContext("2d");if(gloed){const f=k.createRadialGradient(24,24,4,24,24,24);f.addColorStop(0,"#fff6b0cc");f.addColorStop(1,"#ffc80000");k.fillStyle=f;k.fillRect(0,0,48,48)}const f=k.createRadialGradient(21,20,1,24,24,8);kl.forEach((x,i)=>f.addColorStop(i/(kl.length-1),x));k.fillStyle=f;k.beginPath();k.arc(24,24,7.5,0,7);k.fill();return c},AAN=lamp(["#fff","#fffbd0","#ffd840"],1),UIT=lamp(["#b06a20","#6a3408","#3a1804"]);
 let tikken=0,flits=0;
 function lampjes(){g.clearRect(0,0,D,D);const b=slag(),n=Math.floor(b);
  if(klaar){/* de rest wordt donker, het gekozen punt licht op */const h=-Math.PI/2;g.fillStyle="#12042899";g.beginPath();g.moveTo(M,M);g.arc(M,M,R,h+H+rest,h-H+rest+vol);g.closePath();g.fill();g.strokeStyle=flits%2?"#fff":"#ffe040";g.lineWidth=9;g.lineJoin="round";g.beginPath();g.moveTo(M,M);g.arc(M,M,R-3,h-H+rest,h+H+rest);g.closePath();g.stroke()}
  for(let i=0;i<28;i++){const h=(i+.5)/28*vol-Math.PI/2,x=M+Math.cos(h)*(R+16),y=M+Math.sin(h)*(R+16),aan=klaar?flits%2===0:bezig?(i-tikken+280000)%4<2:(i+n)%2===0;g.drawImage(aan?AAN:UIT,x-24,y-24)}}
 const pijl=div("pijl");pijl.innerHTML='<svg width="104" height="122" viewBox="0 0 104 122"><path d="M52 118 14 46A42 42 0 1 1 90 46Z" fill="#1c0a40"/><path d="M52 106 21 44A34 34 0 1 1 83 44Z" fill="url(#lime)" stroke="#fff" stroke-width="4"/><circle cx="52" cy="36" r="15" fill="#fff" stroke="#1c0a40" stroke-width="4"/><circle cx="52" cy="36" r="6" fill="#e0189c"/></svg>';
 const schijfdoos=div("draaischijf",schijf,glans,licht,pijl,dr);for(const e of[schijf,glans,licht])e.onpointerdown=slepen;
 let rest=0,wip=0,wv=0,vorig=null,laatst=performance.now(),tikT=0;
 const boven=()=>((Math.round(-hoek/st)%N)+N)%N;
 function toonHoek(){schijf.style.transform=`rotate(${hoek}rad)`}
 function tik(p){const nu=performance.now();tikken++;wv-=6+10*Math.min(1,p);if(nu-tikT<38)return;tikT=nu;geluid.pin(p);tril(5)}
 /* elk beeldje: pijl veert terug, lampjes, tikken */
 let eerste=true;function beeldje(t){if(!schijf.isConnected&&!eerste)return;eerste=false;const d=Math.min(.05,((t??laatst)-laatst)/1000);laatst=t??laatst;wv+=(-900*wip-22*wv)*d;wip+=wv*d*1.0;wip=Math.max(-.75,Math.min(.4,wip));pijl.style.rotate=wip+"rad";lampjes();requestAnimationFrame(beeldje)}
 function volg(p){const v=boven();if(v!==vorig){if(vorig!==null)tik(p);vorig=v;if(bezig)z.gat.zet(lijst[v].naam)}}
 function draai(kracht=1,kant=1){if(bezig||klaar)return;bezig=true;dr.disabled=true;const st2=$("#stage");st2.classList.add("draait");const i=Math.random()*N|0,keus=lijst[i],van=hoek;
  /* spannend: vaak stopt hij vlak bij een pin */
  const rand=Math.random()<.6?(.34+Math.random()*.11)*(Math.random()<.5?-1:1):(Math.random()-.5)*.6;rest=rand*st;let naar=-i*st+rest;const rondes=vol*(3.6+2.2*Math.min(1.4,kracht));if(kant>0)while(naar<van+rondes)naar+=vol;else{while(naar>van-rondes)naar-=vol;while(naar<van-rondes-vol)naar+=vol}
  const ms=rad.ms||7000,t0=performance.now(),aanloop=kracht===1?.05:0;let hart=0;geluid.zwiep();
  (function f(){if(!schijf.isConnected){st2.classList.remove("draait");rad.stil=0;return}const p=Math.min(1,(performance.now()-t0)/ms);
   if(p<aanloop)hoek=van-kant*.16*Math.sin(p/aanloop*Math.PI/2);else{const e=(p-aanloop)/(1-aanloop),a=van-(aanloop?kant*.16:0);hoek=a+(naar-a)*(1-(1-e)**4)}
   toonHoek();volg(1-p);
   /* het laatste stuk: inzoomen, muziek zachter, hartslag */
   const n=Math.max(0,(p-.45)/.55);schijfdoos.style.scale=1+.3*(n*n*(3-2*n));rad.stil=n;if(p>.55&&p<.97&&performance.now()-hart>Math.max(330,ms*.1*(1.3-n))){hart=performance.now();geluid.hart(n)}
   if(p<1)requestAnimationFrame(f);else{bezig=false;klaar=true;hoek%=vol;z.gat.zet(keus.naam);z.gat.classList.add("vol");z.gat.classList.remove("nu");geluid.stop();tril(60);beweeg(z.gat,[{scale:1.25},{scale:1}],400);const fl=setInterval(()=>{flits++;if(flits>7||!schijf.isConnected)clearInterval(fl)},110);setTimeout(()=>{rad.stil=0;st2.classList.remove("draait");if(schijf.isConnected){schijfdoos.style.transition="scale .4s";schijfdoos.style.scale=1;raak(keus)}},Math.min(1000,ms*.15))}})()}
 /* zelf draaien: sleep aan het rad en laat los */
 function slepen(e){if(bezig||klaar)return;e.preventDefault();const r=schijfdoos.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2,a=e=>Math.atan2(e.clientY-Y,e.clientX-X);let l=a(e),tl=performance.now(),v=0;schijfdoos.classList.add("vast");
  const mee=e=>{const n=a(e);let d=n-l;if(d>Math.PI)d-=vol;if(d<-Math.PI)d+=vol;const t=performance.now();v=.6*v+.4*d/Math.max(.004,(t-tl)/1000);hoek+=d;l=n;tl=t;toonHoek();volg(.4)},los=()=>{removeEventListener("pointermove",mee);removeEventListener("pointerup",los);removeEventListener("pointercancel",los);schijfdoos.classList.remove("vast");if(performance.now()-tl<120&&Math.abs(v)>1.6)draai(Math.min(1.4,Math.abs(v)/11),Math.sign(v))};
  addEventListener("pointermove",mee);addEventListener("pointerup",los);addEventListener("pointercancel",los)}
 lijst.forEach((x,i)=>{vak(i);const p=new Image();p.onload=()=>vak(i,p);p.src=los(x.id)});
 function raak(k){if(tweede)W=k;else P=k;geluid.tada();setTimeout(()=>o.isConnected&&g.speel(),700);const g=geluidje(k),ok=oval(tweede||S.modus==="raad"?"Verder":"En nu: als wie?",()=>tweede?klaarVoor():S.modus==="raad"?stiekem():rad(2),"groot"),o=div("raak",kaart(k,{r:-4,groot:1.12}),div("",g,ok,pil("Opnieuw draaien",()=>rad(stap))));$("#scherm").append(o);confetti(...midden(o.firstChild),110,1000);ok.focus({preventScroll:true})}
 toonScherm("rad",naarMenu,z,schijfdoos,zijbalk());toonHoek();volg(0);beeldje(performance.now())}
function stiekem(){const m=doetMee(PERSONAGES);if(m.every(x=>S.op2.includes(x.id)))S.op2=[];const o=m.filter(x=>!S.op2.includes(x.id));W=o[Math.random()*o.length|0];klaarVoor()}

/* ---------- klaar? ---------- */
/* raad wie: alleen zolang je de kaart vasthoudt zie je wie je bent */
function spiek(w){const b=druk("spiek",()=>{}),dicht=()=>b.replaceChildren(achterkant({r:5})),open=()=>b.replaceChildren(kaart(w,{r:5}));dicht();b.setAttribute("aria-label","Houd vast en spiek");b.oncontextmenu=e=>e.preventDefault();b.onpointerdown=e=>{b.setPointerCapture?.(e.pointerId);open()};b.onpointerup=b.onpointercancel=b.onblur=dicht;b.onkeydown=e=>{if([" ","Enter"].includes(e.key)){e.preventDefault();open()}};b.onkeyup=dicht;return b}
function klaarVoor(){clip.pause();const g=S.modus==="raad",bij=(k,t)=>div("bij",k,maak("p",{textContent:t}));
 toonScherm("klaar",naarMenu,zin(speler(),P.naam,g?"???":W.naam),div("duo",bij(kaart(P,{r:-5}),"Pak je papiertje"),bij(g?spiek(W):kaart(W,{r:5}),g?"Houd vast en spiek stiekem":"Pak je kaartje")),plaatje(beeld(speler().foto),"opknop"),druk("speel",presenteer,tekst("Start!",{stijl:"paars",z:92,r:-5}),maak("small",{textContent:S.modus==="trein"||S.minuten===1?"1 minuut":S.minuten+" minuten"})))}
async function presenteer(){S.op1.push(P.id);S.op2.push(W.id);bewaar();clip.pause();$("#scherm").inert=true;await aftellen(P,S.modus==="raad"?null:W);await diavoorstelling({P,W,speler:speler().naam,seconden:diavoorstelling.sec||(S.modus==="trein"?60:S.minuten*60),geheim:S.modus==="raad",auto:S.modus==="trein",geluid});$("#scherm").inert=false;punten();if(S.modus==="raad"){if(heeftFilm(W))groot(W);else laatHoren(W.id)}}

/* ---------- punten ---------- */
function punten(){const v={info:0,imitatie:0,raad:S.modus==="raad"?null:0},ok=oval("Naar de stand",()=>{const p=speler();p.info+=v.info;p.imitatie+=v.imitatie;p.punten+=v.info+v.imitatie+v.raad;S.beurt++;bewaar();tussenstand(p.naam,v.info+v.imitatie+v.raad)},"groot");ok.disabled=true;const kijk=()=>ok.disabled=!(v.info&&v.imitatie&&v.raad!==null);
 const ster=(t,k)=>{const r=div("sterren");for(let i=1;i<=5;i++){const b=maak("button",{textContent:"★",onclick(){v[k]=i;[...r.children].forEach((c,j)=>c.classList.toggle("aan",j<i));toon(350+i*130,.15,.06,0,"triangle");beweeg(b,[{scale:1.7,rotate:"30deg"},{scale:1,rotate:"0deg"}],400);const m=midden(b);i===5?confetti(...m,60,700):vonken(...m,6);kijk()}});b.setAttribute("aria-label",i+" van 5");r.append(b)}return div("rij",maak("h2",{textContent:t}),r)};
 const rijen=[ster("Iets geleerd?","info"),ster("Goed nagedaan?","imitatie")];
 if(v.raad===null){const r=div("opties");[["Ja, +3",3],["Nee",0]].forEach(([t,n])=>{const b=pil(t,()=>{v.raad=n;[...r.children].forEach(c=>c.classList.toggle("aan",c===b));kijk()});r.append(b)});rijen.push(div("rij",maak("h2",{textContent:"Geraden?"}),r))}
 toonScherm("punten",naarMenu,kop("Hoe deed "+speler().naam+" het?",{z:58,max:800}),div("was",kaart(W,{r:-4,groot:1.2})),div("zwart",...rijen),ok)}

/* ---------- stand ---------- */
function lijstStand(net,erbij=0){const r=opStand(),max=Math.max(1,r[0].punten);return div("zwart stand"+(r.length>8?" veel":""),...r.map(p=>{const i=maak("i");i.style.width=p.punten/max*100+"%";if(p.naam===net)i.style.setProperty("--van",(p.punten-erbij)/max*100+"%");return div("st"+(p.naam===net?" net":""),maak("em",{textContent:plek(p)}),plaatje(beeld(p.foto)),maak("b",{textContent:p.naam}),div("staaf",i),maak("strong",{className:"bal",textContent:p.punten}))}))}
/* de punten tellen erbij op en dan schuift iedereen naar de nieuwe plek */
function schuifStand(net,erbij){const rijen=[...document.querySelectorAll(".stand .st")],r=opStand(),i=r.findIndex(p=>p.naam===net);if(i<0||!erbij||STIL)return;
 const eerst=p=>p.punten-(p.naam===net?erbij:0),oud=[...r].sort((a,b)=>eerst(b)-eerst(a)),plekken=rijen.map(e=>[e.offsetLeft,e.offsetTop]);
 r.forEach((p,j)=>{const q=plekken[oud.indexOf(p)],x=q[0]-plekken[j][0],y=q[1]-plekken[j][1];{const m=rijen[j].querySelector("em"),nu=m.textContent;m.textContent=1+r.filter(z=>eerst(z)>eerst(p)).length;setTimeout(()=>m.textContent=nu,1000)}if(x||y){if(p.naam===net)rijen[j].style.zIndex=2;beweeg(rijen[j],[{transform:`translate(${x}px,${y}px)`},{transform:"none"}],650,900)}});
 const e=rijen[i],bij=maak("u",{textContent:"+"+erbij});telOp(e.querySelector(".bal"),r[i].punten-erbij,r[i].punten,800,geluid.tik);e.append(bij);setTimeout(()=>bij.remove(),1500)}
function tussenstand(net,erbij=0){if(S.beurt>=totaal())return einde();const ronde=(S.beurt/S.spelers.length|0)+1;
 toonScherm("stand",naarMenu,kop(S.rondes>1?`Ronde ${ronde} van ${S.rondes}`:"Tussenstand"),lijstStand(net,erbij),div("eerst",spelerkaart(speler(),{r:5}),oval("Jouw beurt!",()=>rad(1),"groot")));schuifStand(net,erbij)}
function einde(){const vers=!S.geteld&&!STIL,r=opStand(),gelijk=r.filter(p=>p.punten===r[0].punten);
 if(!S.geteld){S.geteld=true;bewaar();schrijf(OPSLAG+"-winnaars",[...gelijk.map(p=>({naam:p.naam,punten:p.punten,foto:p.foto,dag:new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long"})})),...lees(OPSLAG+"-winnaars",[])].slice(0,20))}
 const pod=div("podium",...[1,0,2].filter(i=>r[i]).map(i=>div("p"+Math.min(3,plek(r[i])),spelerkaart(r[i],{r:[0,-5,5][i],groot:i?.58:.74}),maak("span",{textContent:r[i].punten}))));
 toonScherm("einde",naarMenu,kop(gelijk.length>1?"Gelijkspel!":r[0].naam+" wint!",{z:84,max:760}),pod,div("knoppen",pil("Hele stand",()=>toonScherm("stand",[einde],kop("Eindstand"),lijstStand(),div("eerst",spelerkaart(r[0],{r:5}),oval("Nieuw spel",()=>{S.spelers=[];bewaar();kies()},"groot"))),"breed"),pil("Nog een ronde",()=>{S.rondes++;S.geteld=false;bewaar();tussenstand()},"breed"),oval("Nieuw spel",()=>{S.spelers=[];bewaar();kies()},"groot")));
 /* eerst nummer 3, dan 2, dan met tromgeroffel de winnaar */
 if(!vers)return;const h=$("#scherm>h1"),op=[1,0,2].filter(i=>r[i]),T=[2100,1000,250];geluid.trommel(2);[...pod.children].forEach((e,j)=>{const na=T[op[j]];beweeg(e,[{transform:"translateY(620px)"},{transform:"none"}],520,na);setTimeout(()=>e.isConnected&&geluid.boem(),na+180)});beweeg(h,[{transform:"scale(0) rotate(-20deg)"},{transform:"none"}],600,2350);beweeg($("#scherm>.knoppen"),[{opacity:0},{opacity:1}],400,3000,"ease");
 setTimeout(()=>{if(!pod.isConnected)return;geluid.tada();geluid.applaus();tril([80,60,160]);confetti(...midden(pod.children[op.indexOf(0)]),160,1300);regen()},2350)}

const DOE={geluid(){const p=$("#paneel");p.hidden=!p.hidden},scherm:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()};
$("#volume2").oninput=e=>zetMuziek(e.target.value/100);$("#volume").oninput=e=>zetVolume(e.target.value/100);$("#volume").onchange=()=>geluid.piep();toonKlank();
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".stickers"))$("#paneel").hidden=true});
document.addEventListener("click",e=>{const d=e.target.closest("[data-doe]");if(d)DOE[d.dataset.doe]()});
Promise.all(["Dik","Krul","Candy","Rond","Anton",'"Archivo Black"'].map(f=>document.fonts.load("50px "+f))).catch(()=>0).then(()=>{home();setTimeout(()=>[...PRESENTATIES.map(p=>dfoto(p,1)),...PERSONAGES.map(w=>`img/wie/${w.id}.jpg`),...[...PRESENTATIES,...PERSONAGES].map(x=>los(x.id))].forEach(u=>{new Image().src=u}),300)});

new Image().src="img/achter.jpg";
