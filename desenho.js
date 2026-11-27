/* Desenho dos móveis em canvas (usado pelo app React) */
(function(){

let ctx,W,H;
const FINS=[
  {n:"Freijó",c:"#A8774A",g:1},{n:"Carvalho",c:"#C29567",g:1},{n:"Branco",c:"#ECEBE6"},
  {n:"Cinza",c:"#9D9D99"},{n:"Grafite",c:"#47484B"},{n:"Azul",c:"#2E4A6B"},
];
const MIRROR={n:"Espelho",c:"#C7D1D6"};
function shade(hex,amt){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v+amt*255)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`;}
function rnd(seed){let s=seed;return()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0)>>>0)%1000/1000;}
function panel(x,y,w,h,f){
  ctx.fillStyle=f.c;ctx.fillRect(x,y,w,h);
  if(f.g){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();const r=rnd(Math.round(x*7+y*3));
    for(let i=x;i<x+w;i+=Math.max(2.5,w/70)){ctx.strokeStyle=`rgba(${r()>.5?"60,30,10":"255,235,210"},${.05+r()*.07})`;ctx.lineWidth=.8+r();ctx.beginPath();ctx.moveTo(i,y);ctx.bezierCurveTo(i+4*r(),y+h*.3,i-4*r(),y+h*.7,i+r()*2,y+h);ctx.stroke();}ctx.restore();}
  const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,"rgba(255,255,255,.10)");g.addColorStop(1,"rgba(0,0,0,.14)");ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.strokeStyle=shade(f.c,-.22);ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
}
function mirror(x,y,w,h){
  const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,"#DCE4E8");g.addColorStop(.5,"#AEBBC2");g.addColorStop(1,"#C9D3D8");ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle="rgba(255,255,255,.35)";
  ctx.beginPath();ctx.moveTo(x+w*.15,y);ctx.lineTo(x+w*.3,y);ctx.lineTo(x+w*.05,y+h);ctx.lineTo(x-w*.1,y+h);ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.2)";ctx.beginPath();ctx.moveTo(x+w*.4,y);ctx.lineTo(x+w*.45,y);ctx.lineTo(x+w*.2,y+h);ctx.lineTo(x+w*.15,y+h);ctx.fill();ctx.restore();
  ctx.strokeStyle="rgba(0,0,0,.25)";ctx.strokeRect(x+.5,y+.5,w-1,h-1);
}
function handle(x1,y1,x2,y2,f){ctx.strokeStyle=(f.c==="#47484B"||f.c==="#2E4A6B")?"#C9C9C9":"#2E2E2E";ctx.lineWidth=Math.max(2,W/320);ctx.lineCap="round";ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function ledLine(x,y,w,on){
  if(!on)return;ctx.save();ctx.shadowColor="rgba(255,190,80,.95)";ctx.shadowBlur=W/36;ctx.fillStyle="#FFD587";ctx.fillRect(x,y,w,Math.max(2,W/320));ctx.restore();
  const g=ctx.createLinearGradient(0,y,0,y+W/8);g.addColorStop(0,"rgba(255,196,110,.32)");g.addColorStop(1,"rgba(255,196,110,0)");ctx.fillStyle=g;ctx.fillRect(x,y,w,W/8);
}
function drawPiece(o){
  const f=FINS[o.fin];const w=o.w*W,h=o.h*H,x=o.x*W-w/2,y=o.y*H-h/2;
  ctx.save();ctx.globalAlpha=o.op??1;
  const p=o.piece;
  if(["guarda","closet","estante"].includes(p)){ctx.fillStyle="rgba(0,0,0,.16)";ctx.fillRect(x+w*.015,y+h*.02,w,h);}
  if(p==="guarda"){
    panel(x,y,w,h,f);const top=h*.17,n=w>H*.6?4:3;
    ctx.strokeStyle=shade(f.c,-.3);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y+top);ctx.lineTo(x+w,y+top);for(let i=1;i<n;i++){ctx.moveTo(x+w*i/n,y);ctx.lineTo(x+w*i/n,y+h);}ctx.stroke();
    for(let i=1;i<n;i++){const hx=x+w*i/n;handle(hx-w*.018,y+h*.42,hx-w*.018,y+h*.62,f);handle(hx+w*.018,y+h*.42,hx+w*.018,y+h*.62,f);}
    ledLine(x+w*.02,y+h*.012,w*.96,o.led);
  }else if(p==="painel"){
    const ph=h*.78;panel(x+w*.12,y,w*.76,ph,f);
    ctx.strokeStyle="rgba(0,0,0,.13)";for(let i=1;i<12;i++){const lx=x+w*.12+w*.76*i/12;ctx.beginPath();ctx.moveTo(lx,y);ctx.lineTo(lx,y+ph);ctx.stroke();}
    ledLine(x+w*.14,y+h*.03,w*.72,o.led);
    ctx.fillStyle="#0C0D0F";ctx.fillRect(x+w*.24,y+ph*.24,w*.52,ph*.46);ctx.fillStyle="rgba(255,255,255,.05)";ctx.fillRect(x+w*.24,y+ph*.24,w*.24,ph*.46);
    panel(x,y+ph,w,h-ph,f);ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();for(let i=1;i<4;i++){ctx.moveTo(x+w*i/4,y+ph);ctx.lineTo(x+w*i/4,y+h);}ctx.stroke();
  }else if(p==="cozinha"){
    const up=h*.34,low=h*.42,n=Math.max(3,Math.round(w/(H*.18)));panel(x,y,w,up,f);
    ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();for(let i=1;i<n;i++){ctx.moveTo(x+w*i/n,y);ctx.lineTo(x+w*i/n,y+up);}ctx.stroke();
    for(let i=0;i<n;i++)handle(x+w*(i+.25)/n,y+up*.9,x+w*(i+.75)/n,y+up*.9,f);
    ledLine(x+w*.01,y+up,w*.98,o.led);
    ctx.fillStyle="#26272A";ctx.fillRect(x-w*.01,y+h-low-h*.035,w*1.02,h*.035);
    panel(x,y+h-low,w,low,f);ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();for(let i=1;i<n;i++){ctx.moveTo(x+w*i/n,y+h-low);ctx.lineTo(x+w*i/n,y+h);}ctx.stroke();
    for(let i=0;i<n;i++)handle(x+w*(i+.25)/n,y+h-low+low*.12,x+w*(i+.75)/n,y+h-low+low*.12,f);
  }else if(p==="cabeceira"){
    const cw=w*.72,cx=x+w*.14,ch=h*.74;panel(cx,y,cw,ch,f);
    for(let i=1;i<16;i++){const lx=cx+cw*i/16;ctx.fillStyle="rgba(0,0,0,.22)";ctx.fillRect(lx-1,y,2,ch);}
    ledLine(cx+cw*.02,y+h*.02,cw*.96,o.led);
    const g=FINS[o.fin===4?1:(o.fin===1?0:o.fin)];panel(x,y+h*.6,w*.13,h*.4,g);panel(x+w*.87,y+h*.6,w*.13,h*.4,g);
    ctx.strokeStyle=shade(g.c,-.3);ctx.beginPath();ctx.moveTo(x,y+h*.8);ctx.lineTo(x+w*.13,y+h*.8);ctx.moveTo(x+w*.87,y+h*.8);ctx.lineTo(x+w,y+h*.8);ctx.stroke();
    ctx.fillStyle="#F3F1EC";ctx.fillRect(cx+cw*.06,y+ch*.86,cw*.88,h*.14);ctx.fillStyle="rgba(0,0,0,.06)";ctx.fillRect(cx+cw*.06,y+ch*.86,cw*.88,h*.03);
  }else if(p==="estante"){
    panel(x,y,w,h,f);const t=Math.max(4,w*.06),rows=5,rh=(h-2*t)/rows;
    for(let i=0;i<rows;i++){const sy=y+t+rh*i;ctx.fillStyle="rgba(0,0,0,.24)";ctx.fillRect(x+t,sy,w-2*t,rh-t);ctx.fillStyle=shade(f.c,-.06);ctx.fillRect(x+t,sy+rh-t,w-2*t,t);
      if(i%2===0){ctx.fillStyle="rgba(240,236,228,.75)";ctx.fillRect(x+t+w*.12,sy+rh*.3,w*.08,rh*.6-t);ctx.fillRect(x+t+w*.22,sy+rh*.4,w*.06,rh*.5-t);}}
    ledLine(x+t,y+t,w-2*t,o.led);
  }else if(p==="office"){
    for(let i=0;i<2;i++)panel(x,y+h*(.05+i*.2),w,h*.04,f);
    ctx.fillStyle="rgba(235,230,220,.8)";ctx.fillRect(x+w*.1,y+h*.01,w*.05,h*.04);ctx.fillRect(x+w*.17,y-h*.01,w*.04,h*.06);ctx.fillRect(x+w*.6,y+h*.2,w*.12,h*.05);
    ledLine(x+w*.02,y+h*.09,w*.96,o.led);
    panel(x,y+h*.55,w,h*.06,f);panel(x+w*.74,y+h*.61,w*.26,h*.39,f);
    ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();ctx.moveTo(x+w*.74,y+h*.74);ctx.lineTo(x+w,y+h*.74);ctx.moveTo(x+w*.74,y+h*.87);ctx.lineTo(x+w,y+h*.87);ctx.stroke();
    ctx.fillStyle=shade(f.c,-.15);ctx.fillRect(x+w*.02,y+h*.61,w*.03,h*.39);
  }else if(p==="banheiro"){
    const mh=h*.46;mirror(x+w*.05,y,w*.9,mh);ctx.strokeStyle="rgba(0,0,0,.2)";ctx.beginPath();ctx.moveTo(x+w*.35,y);ctx.lineTo(x+w*.35,y+mh);ctx.moveTo(x+w*.65,y);ctx.lineTo(x+w*.65,y+mh);ctx.stroke();
    ledLine(x+w*.06,y+mh,w*.88,o.led);
    const by=y+h*.6;ctx.fillStyle="#D9D3C8";ctx.fillRect(x-w*.01,by-h*.04,w*1.02,h*.04);
    ctx.fillStyle="#FAFAF8";ctx.fillRect(x+w*.36,by-h*.1,w*.28,h*.07);ctx.strokeStyle="rgba(0,0,0,.15)";ctx.strokeRect(x+w*.36,by-h*.1,w*.28,h*.07);
    ctx.fillStyle="#BFC3C6";ctx.fillRect(x+w*.49,by-h*.17,w*.02,h*.07);
    panel(x,by,w,h*.32,f);ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();ctx.moveTo(x,by+h*.16);ctx.lineTo(x+w,by+h*.16);ctx.moveTo(x+w*.5,by);ctx.lineTo(x+w*.5,by+h*.32);ctx.stroke();
    handle(x+w*.2,by+h*.05,x+w*.3,by+h*.05,f);handle(x+w*.7,by+h*.05,x+w*.8,by+h*.05,f);handle(x+w*.2,by+h*.21,x+w*.3,by+h*.21,f);handle(x+w*.7,by+h*.21,x+w*.8,by+h*.21,f);
  }else if(p==="rack"){
    panel(x,y,w,h,f);const n=3;ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();for(let i=1;i<n;i++){ctx.moveTo(x+w*i/n,y);ctx.lineTo(x+w*i/n,y+h);}ctx.stroke();
    for(let i=0;i<n;i++)handle(x+w*(i+.3)/n,y+h*.18,x+w*(i+.7)/n,y+h*.18,f);
    if(o.led){const g=ctx.createLinearGradient(0,y+h,0,y+h+H*.12);g.addColorStop(0,"rgba(255,196,110,.35)");g.addColorStop(1,"rgba(255,196,110,0)");ctx.fillStyle=g;ctx.fillRect(x,y+h,w,H*.12);}
  }else if(p==="ripado"){
    panel(x,y,w,h,f);const n=Math.max(10,Math.round(w/(W*.018)));
    for(let i=0;i<n;i++){const sx=x+w*i/n;ctx.fillStyle="rgba(0,0,0,.28)";ctx.fillRect(sx+w/n*.78,y,Math.max(1.5,w/n*.22),h);ctx.fillStyle="rgba(255,255,255,.06)";ctx.fillRect(sx,y,w/n*.2,h);}
    ledLine(x,y+h*.005,w,o.led);
  }else if(p==="penteadeira"){
    const mx=x+w*.2,mw=w*.6,mh=h*.5;mirror(mx,y,mw,mh);
    if(o.led){ctx.save();ctx.shadowColor="rgba(255,200,110,.95)";ctx.shadowBlur=W/40;ctx.strokeStyle="#FFD587";ctx.lineWidth=Math.max(2,W/300);ctx.strokeRect(mx-3,y-3,mw+6,mh+6);ctx.restore();}
    panel(x,y+h*.62,w,h*.12,f);panel(x+w*.3,y+h*.74,w*.4,h*.1,f);handle(x+w*.44,y+h*.79,x+w*.56,y+h*.79,f);
  }else if(p==="lavanderia"){
    const tw=w*.3;panel(x+w-tw,y,tw,h,f);handle(x+w-tw+tw*.12,y+h*.4,x+w-tw+tw*.12,y+h*.6,f);
    panel(x,y,w-tw,h*.3,f);ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();ctx.moveTo(x+(w-tw)/2,y);ctx.lineTo(x+(w-tw)/2,y+h*.3);ctx.stroke();
    handle(x+(w-tw)*.2,y+h*.27,x+(w-tw)*.35,y+h*.27,f);handle(x+(w-tw)*.65,y+h*.27,x+(w-tw)*.8,y+h*.27,f);
    ledLine(x,y+h*.3,w-tw,o.led);
    const mw=(w-tw)*.6,mx=x+(w-tw)*.2,my=y+h*.55,mh=h*.45;ctx.fillStyle="#F2F2F0";ctx.fillRect(mx,my,mw,mh);ctx.strokeStyle="rgba(0,0,0,.2)";ctx.strokeRect(mx,my,mw,mh);
    ctx.beginPath();ctx.arc(mx+mw/2,my+mh*.55,Math.min(mw,mh)*.3,0,Math.PI*2);ctx.fillStyle="#9FB0BA";ctx.fill();ctx.stroke();
  }else if(p==="adega"){
    panel(x,y,w,h,f);const t=w*.06,gx=x+w*.25,gw=w*.5,gy=y+t,gh=h*.55;ctx.fillStyle="rgba(0,0,0,.35)";ctx.fillRect(gx,gy,gw,gh);
    const cols=4,rows=6;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const cx=gx+gw*(c+.5)/cols,cy=gy+gh*(r+.5)/rows;ctx.beginPath();ctx.arc(cx,cy,Math.min(gw/cols,gh/rows)*.32,0,Math.PI*2);ctx.fillStyle=(r+c)%3?"#24110F":"#17201A";ctx.fill();ctx.fillStyle="rgba(255,255,255,.12)";ctx.beginPath();ctx.arc(cx-1,cy-1,Math.min(gw/cols,gh/rows)*.1,0,Math.PI*2);ctx.fill();}
    ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();ctx.moveTo(x,y+t+gh+t);ctx.lineTo(x+w,y+t+gh+t);ctx.moveTo(x+w/2,y+t+gh+t);ctx.lineTo(x+w/2,y+h);ctx.moveTo(gx,y);ctx.lineTo(gx,y+t+gh+t);ctx.moveTo(gx+gw,y);ctx.lineTo(gx+gw,y+t+gh+t);ctx.stroke();
    ctx.fillStyle="rgba(0,0,0,.2)";ctx.fillRect(x+t*.5,gy+gh*.45,gx-x-t,t*.4);ctx.fillRect(gx+gw+t*.5,gy+gh*.45,gx-x-t,t*.4);
    ledLine(gx,gy,gw,o.led);
    handle(x+w*.45,y+t+gh+t+h*.06,x+w*.45,y+t+gh+t+h*.16,f);handle(x+w*.55,y+t+gh+t+h*.06,x+w*.55,y+t+gh+t+h*.16,f);
  }else if(p==="sapateira"){
    panel(x,y,w,h,f);const n=5;ctx.strokeStyle=shade(f.c,-.3);ctx.beginPath();for(let i=1;i<n;i++){ctx.moveTo(x,y+h*i/n);ctx.lineTo(x+w,y+h*i/n);}ctx.stroke();
    for(let i=0;i<n;i++)handle(x+w*.3,y+h*(i+.15)/n,x+w*.7,y+h*(i+.15)/n,f);
  }else if(p==="nicho"){
    const bx=[[0,0,.55,.34],[.45,.4,.55,.28],[.1,.74,.5,.26]];
    bx.forEach(([bx0,by0,bw,bh])=>{const X=x+w*bx0,Y=y+h*by0,BW=w*bw,BH=h*bh,t=Math.max(4,BW*.06);panel(X,Y,BW,BH,f);ctx.fillStyle="rgba(0,0,0,.25)";ctx.fillRect(X+t,Y+t,BW-2*t,BH-2*t);ledLine(X+t,Y+t,BW-2*t,o.led);
      ctx.fillStyle="rgba(240,236,228,.8)";ctx.fillRect(X+BW*.2,Y+BH*.45,BW*.1,BH*.55-t);ctx.fillRect(X+BW*.33,Y+BH*.55,BW*.08,BH*.45-t);});
  }else if(p==="closet"){
    const n=4;for(let i=0;i<n;i++){const dx=x+w*i/n;mirror(dx+w*.012,y,w/n-w*.024,h);panel(dx,y,w*.012,h,f);}panel(x+w-w*.012,y,w*.012,h,f);
    ledLine(x+w*.02,y+h*.01,w*.96,o.led);
  }
  ctx.restore();
  if(o.dashed){ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle="rgba(233,169,59,.95)";ctx.lineWidth=1.5;ctx.strokeRect(x-5,y-5,w+10,h+10);ctx.restore();}
}
function drawRoom(tone){
  const t=tone||["#E8E4DD","#D7D2C9"];
  const g=ctx.createLinearGradient(0,0,0,H*.78);g.addColorStop(0,t[0]);g.addColorStop(1,t[1]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H*.78);
  const fl=ctx.createLinearGradient(0,H*.78,0,H);fl.addColorStop(0,"#CBC6BD");fl.addColorStop(1,"#B2ACA1");ctx.fillStyle=fl;ctx.fillRect(0,H*.78,W,H*.22);
  ctx.strokeStyle="rgba(0,0,0,.06)";ctx.lineWidth=1;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(W*i/8,H*.78);ctx.lineTo(W*(i/8-.5)*1.7+W*.5,H);ctx.stroke();}
  ctx.fillStyle="#F3F1ED";ctx.fillRect(0,H*.765,W,H*.016);
  const v=ctx.createRadialGradient(W*.5,H*.4,W*.1,W*.5,H*.5,W*.8);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.14)");ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}
function setup(cv){
  const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.max(1,Math.round(r.width*dpr));cv.height=Math.max(1,Math.round(r.height*dpr));
  ctx=cv.getContext("2d");W=cv.width;H=cv.height;return r.width>0;
}
function scene(cv,o,tone){if(!setup(cv))return;drawRoom(tone);drawPiece(Object.assign({x:.5,y:.5,w:.6,h:.6,fin:0,led:true},o));}

/* ripado do topo */
function drawHero(cv){if(!setup(cv))return;
  ctx.fillStyle="#101112";ctx.fillRect(0,0,W,H);
  const start=W*(W>1100*Math.min(2,devicePixelRatio||1)?.46:.3),sw=Math.max(18,W/46),gap=Math.max(4,sw*.22),r=rnd(42);
  for(let x=start;x<W+sw;x+=sw+gap){
    const tone=[168,119,74].map(c=>c+(r()-.5)*26);const g=ctx.createLinearGradient(x,0,x+sw,0);
    g.addColorStop(0,`rgb(${tone.map(c=>c*.78|0)})`);g.addColorStop(.45,`rgb(${tone.map(c=>c|0)})`);g.addColorStop(1,`rgb(${tone.map(c=>c*.66|0)})`);
    ctx.fillStyle=g;ctx.fillRect(x,0,sw,H);
    for(let i=0;i<5;i++){ctx.strokeStyle=`rgba(50,25,8,${.08+r()*.08})`;ctx.lineWidth=1;const lx=x+sw*r();ctx.beginPath();ctx.moveTo(lx,0);ctx.bezierCurveTo(lx+3,H*.3,lx-3,H*.7,lx+1,H);ctx.stroke();}
  }
  const light=ctx.createLinearGradient(0,0,0,H);light.addColorStop(0,"rgba(255,200,120,.55)");light.addColorStop(.08,"rgba(255,190,110,.28)");light.addColorStop(.55,"rgba(0,0,0,.25)");light.addColorStop(1,"rgba(0,0,0,.72)");
  ctx.fillStyle=light;ctx.fillRect(start,0,W-start,H);
  ctx.save();ctx.shadowColor="rgba(255,190,90,1)";ctx.shadowBlur=W/40;ctx.fillStyle="#FFD587";ctx.fillRect(start,0,W-start,Math.max(3,H/220));ctx.restore();
  const fade=ctx.createLinearGradient(start-W*.12,0,start+W*.22,0);fade.addColorStop(0,"rgba(16,17,18,1)");fade.addColorStop(1,"rgba(16,17,18,0)");ctx.fillStyle=fade;ctx.fillRect(start-W*.12,0,W*.34,H);
  if(W<760*Math.min(2,devicePixelRatio||1)){ctx.fillStyle="rgba(16,17,18,.62)";ctx.fillRect(0,0,W,H);}
}


const PIECES=[
  {id:"guarda",n:"Guarda-roupa",room:"Quarto",w:55,h:62},{id:"painel",n:"Painel de TV",room:"Sala",w:50,h:55},
  {id:"cozinha",n:"Cozinha",room:"Cozinha",w:70,h:62},{id:"banheiro",n:"Banheiro",room:"Banheiro",w:44,h:64},
  {id:"closet",n:"Closet",room:"Closet",w:60,h:66},{id:"cabeceira",n:"Cabeceira",room:"Quarto",w:62,h:34},
  {id:"estante",n:"Estante",room:"Sala",w:34,h:62},{id:"office",n:"Home office",room:"Escritório",w:48,h:50},
  {id:"rack",n:"Rack suspenso",room:"Sala",w:56,h:15},{id:"ripado",n:"Parede ripada",room:"Sala",w:46,h:74},
  {id:"adega",n:"Adega e bar",room:"Sala",w:30,h:66},{id:"nicho",n:"Nichos",room:"Sala",w:40,h:46},
  {id:"penteadeira",n:"Penteadeira",room:"Quarto",w:36,h:56},{id:"sapateira",n:"Sapateira",room:"Quarto",w:24,h:56},
  {id:"lavanderia",n:"Lavanderia",room:"Lavanderia",w:62,h:66},
].sort((a,b)=>["Quarto","Closet","Sala","Cozinha","Banheiro","Escritório","Lavanderia"].indexOf(a.room)-["Quarto","Closet","Sala","Cozinha","Banheiro","Escritório","Lavanderia"].indexOf(b.room));
function icon(id){
  const s='stroke="currentColor" stroke-width="1.4" fill="none"';
  return {
    guarda:`<svg viewBox="0 0 40 30" ${s}><rect x="6" y="2" width="28" height="26"/><line x1="15" y1="2" x2="15" y2="28"/><line x1="25" y1="2" x2="25" y2="28"/><line x1="6" y1="8" x2="34" y2="8"/></svg>`,
    painel:`<svg viewBox="0 0 40 30" ${s}><rect x="8" y="2" width="24" height="20"/><rect x="12" y="6" width="16" height="9"/><rect x="4" y="22" width="32" height="6"/></svg>`,
    cozinha:`<svg viewBox="0 0 40 30" ${s}><rect x="3" y="2" width="34" height="9"/><rect x="3" y="17" width="34" height="11"/><line x1="3" y1="17" x2="37" y2="17" stroke-width="3"/></svg>`,
    banheiro:`<svg viewBox="0 0 40 30" ${s}><rect x="7" y="2" width="26" height="12"/><line x1="7" y1="18" x2="33" y2="18" stroke-width="2.5"/><rect x="7" y="18" width="26" height="9"/><rect x="16" y="15" width="8" height="3"/></svg>`,
    closet:`<svg viewBox="0 0 40 30" ${s}><rect x="4" y="2" width="32" height="26"/><line x1="12" y1="2" x2="12" y2="28"/><line x1="20" y1="2" x2="20" y2="28"/><line x1="28" y1="2" x2="28" y2="28"/><line x1="6" y1="12" x2="10" y2="6"/><line x1="22" y1="12" x2="26" y2="6"/></svg>`,
    cabeceira:`<svg viewBox="0 0 40 30" ${s}><rect x="8" y="4" width="24" height="16"/><line x1="14" y1="4" x2="14" y2="20"/><line x1="20" y1="4" x2="20" y2="20"/><line x1="26" y1="4" x2="26" y2="20"/><rect x="2" y="18" width="6" height="8"/><rect x="32" y="18" width="6" height="8"/></svg>`,
    estante:`<svg viewBox="0 0 40 30" ${s}><rect x="10" y="2" width="20" height="26"/><line x1="10" y1="9" x2="30" y2="9"/><line x1="10" y1="16" x2="30" y2="16"/><line x1="10" y1="22" x2="30" y2="22"/></svg>`,
    office:`<svg viewBox="0 0 40 30" ${s}><line x1="4" y1="6" x2="36" y2="6"/><line x1="4" y1="12" x2="36" y2="12"/><line x1="4" y1="18" x2="36" y2="18" stroke-width="3"/><rect x="28" y="18" width="8" height="10"/><line x1="5" y1="18" x2="5" y2="28"/></svg>`,
    rack:`<svg viewBox="0 0 40 30" ${s}><rect x="10" y="4" width="20" height="11"/><rect x="4" y="18" width="32" height="7"/><line x1="15" y1="18" x2="15" y2="25"/><line x1="25" y1="18" x2="25" y2="25"/></svg>`,
    ripado:`<svg viewBox="0 0 40 30" ${s}><rect x="8" y="2" width="24" height="26"/><line x1="12" y1="2" x2="12" y2="28"/><line x1="16" y1="2" x2="16" y2="28"/><line x1="20" y1="2" x2="20" y2="28"/><line x1="24" y1="2" x2="24" y2="28"/><line x1="28" y1="2" x2="28" y2="28"/></svg>`,
    adega:`<svg viewBox="0 0 40 30" ${s}><rect x="11" y="2" width="18" height="26"/><rect x="15" y="4" width="10" height="13"/><circle cx="18" cy="8" r="1.4"/><circle cx="22" cy="8" r="1.4"/><circle cx="18" cy="13" r="1.4"/><circle cx="22" cy="13" r="1.4"/><line x1="11" y1="19" x2="29" y2="19"/><line x1="20" y1="19" x2="20" y2="28"/></svg>`,
    nicho:`<svg viewBox="0 0 40 30" ${s}><rect x="4" y="3" width="18" height="9"/><rect x="18" y="14" width="18" height="7"/><rect x="7" y="23" width="16" height="6"/></svg>`,
    penteadeira:`<svg viewBox="0 0 40 30" ${s}><rect x="13" y="2" width="14" height="13"/><line x1="5" y1="19" x2="35" y2="19" stroke-width="3"/><rect x="14" y="20" width="12" height="5"/></svg>`,
    sapateira:`<svg viewBox="0 0 40 30" ${s}><rect x="13" y="2" width="14" height="26"/><line x1="13" y1="7" x2="27" y2="7"/><line x1="13" y1="12" x2="27" y2="12"/><line x1="13" y1="17" x2="27" y2="17"/><line x1="13" y1="22" x2="27" y2="22"/></svg>`,
    lavanderia:`<svg viewBox="0 0 40 30" ${s}><rect x="4" y="2" width="22" height="8"/><rect x="28" y="2" width="9" height="26"/><rect x="8" y="15" width="14" height="13"/><circle cx="15" cy="22" r="4"/></svg>`,
  }[id];
}
window.Desenho={FINS,PIECES,drawPiece,drawRoom,drawHero,scene,setup,icon,get ctx(){return ctx},set ctx(v){ctx=v},get W(){return W},set W(v){W=v},get H(){return H},set H(v){H=v}};
})();
