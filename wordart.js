/* Tekent ouderwetse WordArt op een canvas: eerst platte letters, daarna kolom voor kolom vervormd. */
const WORDART=[
 {font:"Anton",vul:["#ff0000","#ff9900","#ffff00","#00b400","#0060ff","#9900cc"],richting:"x",lijn:"#444",schaduw:"#c8c8c8",vorm:"golf"},
 {font:"Archivo Black",vul:["#fff200","#ff9000","#e00000"],richting:"y",lijn:"#7a0000",schaduw:"#8a8a8a",vorm:"boog"},
 {font:"Anton",vul:["#0a2a9a","#4aa0ff","#d8f0ff","#4aa0ff","#0a2a9a"],richting:"y",lijn:"#fff",schaduw:"#5a5a7a",vorm:"bol"},
 {font:"Archivo Black",vul:["#a040ff","#ff60c0"],richting:"y",lijn:"#3a0070",schaduw:"#b8a0d0",vorm:"schuin"},
 {font:"Anton",vul:["#e8ffe0","#30b030","#0a5a0a"],richting:"y",lijn:"#003a00",schaduw:"#a0a0a0",vorm:"trap"},
];
function wordart(tekst,stijl,breed,hoog){
 const s=WORDART[stijl%WORDART.length],a=document.createElement("canvas"),g=a.getContext("2d"),px=150;
 g.font=`${px}px "${s.font}"`;const w=Math.ceil(g.measureText(tekst).width)+24,h=Math.ceil(px*1.42);a.width=w;a.height=h;
 g.font=`${px}px "${s.font}"`;g.textBaseline="alphabetic";g.lineJoin="round";
 const v=s.richting==="x"?g.createLinearGradient(0,0,w,0):g.createLinearGradient(0,h*.16,0,h*.88);s.vul.forEach((k,i)=>v.addColorStop(i/(s.vul.length-1),k));
 g.strokeStyle=s.lijn;g.lineWidth=6;g.strokeText(tekst,12,h*.82);g.fillStyle=v;g.fillText(tekst,12,h*.82);
 const c=document.createElement("canvas");c.width=breed;c.height=hoog;c.className="wordart";c.setAttribute("role","img");c.setAttribute("aria-label",tekst);
 const o=document.createElement("canvas");o.width=breed;o.height=hoog;const q=o.getContext("2d"),k=Math.min(breed/w,1.5),bw=w*k,x0=(breed-bw)/2,H=Math.min(hoog*.62,h*k*1.25);
 for(let x=0;x<bw;x++){const t=x/bw;let y=(hoog-H)/2,hh=H;
  if(s.vorm==="golf")y+=Math.sin(t*Math.PI*2)*hoog*.13;
  if(s.vorm==="boog")y+=(.5-Math.sin(t*Math.PI))*hoog*.3;
  if(s.vorm==="bol"){hh=H*(.68+.62*Math.sin(t*Math.PI));y=(hoog-hh)/2}
  if(s.vorm==="schuin")y+=(.5-t)*hoog*.3;
  if(s.vorm==="trap"){hh=H*(1.3-.65*t);y=(hoog-hh)/2}
  q.drawImage(a,x/k,0,1/k+.6,h,x0+x,y,1.6,hh)}
 const d=c.getContext("2d");
 d.save();d.translate(9,9);d.drawImage(o,0,0);d.globalCompositeOperation="source-in";d.fillStyle=s.schaduw;d.fillRect(-20,-20,breed+40,hoog+40);d.restore();
 d.globalCompositeOperation="source-over";d.drawImage(o,0,0);return c}
