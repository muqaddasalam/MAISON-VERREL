const NAMES=["Navy Long Wool Coat", "Olive Belted Trench", "Powder Blue Wrap Coat", "Bordeaux Stripe Knit", "Cocoa Floral Tunic", "Gingham Puff Blouse", "Sage Peplum Top", "Bordeaux Oversized Shirt", "Burgundy Crew Knit", "Oxblood Ribbed Vest", "Noir Double-Breasted Coat", "Mocha Striped Shirt", "Navy Varsity Sweatshirt", "Noir Zip Hoodie", "Blush Sheer Shirt", "Daisy Cardigan", "Camel Turtleneck Knit", "Slate Bomber Jacket", "Moss Knit Poncho", "Ivory Knit Tunic Dress", "Claret Ribbed Tunic", "Sage Draped Top"];
const G=[[251, 570], [262, 560], [269, 520], [241, 250], [262, 270], [320, 200], [315, 250], [245, 270], [224, 270], [206, 330], [289, 560], [260, 300], [235, 240], [266, 340], [240, 300], [225, 240], [220, 230], [242, 250], [220, 280], [290, 520], [277, 480], [231, 450]];const CROP={s:G.map(g=>[0,g[1]+38,0]),f:G.map(g=>[0,g[1]+38,0]),b:G.map(g=>[0,g[1]+38,0])};
const SRC={s:"hf_20261113_115504_3ab92758-5854-4a1c-85db-ff8efd929e86",f:"hf_20261113_115743_54dc8c72-0be0-4858-bd0c-10ecb399c16c",b:"hf_20261113_115613_7d45aea6-1bea-41ff-b878-72d7c8bcb9da"};
const url=k=>"https://images.higgs.ai/?default=1&output=webp&url="+encodeURIComponent("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/"+SRC[k]+".png")+"&w=1360&q=85";
const COL=["#1b1917","#efe6d6","#6b1d26","#a8998a","#dcc7a4","#f1ebe0","#a8998a","#6b1d26"],TYPE=["bl","tr","sl","bl","sl","sl","tr","gn"];
const ORDER=[10, 2, 15, 0, 19, 13, 3, 16, 7, 1, 20, 12, 4, 17, 9, 21, 5, 18, 8, 14, 6, 11],ROT=[-5,4,-3,6,-4,3,-6,4,-3,5];
const $=id=>document.getElementById(id),page=$("page"),R=document.documentElement,gsEl=$("gs");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let ok={s:false,f:false,b:false},W=0,H=0,u=1,mob=false;
const css=n=>parseFloat(getComputedStyle(R).getPropertyValue(n));
// fallback silhouette when the sheet cannot load
function shade(x,a){const n=parseInt(x.slice(1),16),f=q=>Math.max(0,Math.min(255,Math.round(a>0?q+(255-q)*a:q*(1+a))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function fb(k,v){const h=CROP.s[k][1]+6,c=COL[k],t=TYPE[k],id='q'+k+v,S=v=='s',F=v=='f',dk=shade(c,-.3),dd=shade(c,-.5),lt=shade(c,.22),nk=v=='b'?190:150;let d,det='';
 if(S){const w=t=='bl'?44:t=='tr'?50:t=='sl'?30:54,b=t=='gn'?w+50:w+12;d=`M${170-w/2} 62 Q170 54 ${170+w/2} 62 L${174+w/2} ${h*.45} L${170+b/2} ${h-8} L${170-b/2} ${h-8} L${166-w/2} ${h*.45}Z`;det=`<path d="M${172+w/2-10} 70 L${172+b/2-8} ${h-10}" stroke="rgba(255,255,255,.2)" stroke-width="3" fill="none"/>`}
 else if(t=='bl'){d=`M150 54 Q170 66 190 54 L262 78 Q272 84 270 110 L266 ${h*.66} L244 ${h*.66} L246 ${h-8} L94 ${h-8} L96 ${h*.66} L74 ${h*.66} L70 110 Q68 84 78 78Z`;
  det=`<path d="M246 112 L244 ${h*.66} M94 112 L96 ${h*.66}" stroke="${dd}" stroke-width="2" fill="none"/>`+(F?`<path d="M150 54 L170 ${h*.46} L116 ${h*.34} L134 86Z M190 54 L170 ${h*.46} L224 ${h*.34} L206 86Z" fill="${dk}" stroke="${dd}" stroke-width="1.5"/><path d="M170 ${h*.46} V${h-8}" stroke="${dd}" stroke-width="2"/>${[.52,.62].map(p=>`<circle cx="176" cy="${h*p}" r="4" fill="${dd}" stroke="${lt}"/>`).join('')}<path d="M110 ${h*.68}h40M190 ${h*.68}h40" stroke="${dd}" stroke-width="3"/>`:`<path d="M150 54 Q170 80 190 54 L196 68 Q170 90 144 68Z" fill="${dk}" stroke="${dd}"/><path d="M170 86 V${h-8} M170 ${h*.74} V${h-8}" stroke="${dd}" stroke-width="2"/>`)}
 else if(t=='tr'){d=`M150 54 Q170 66 190 54 L260 78 Q270 84 268 110 L264 ${h*.55} L242 ${h*.55} L254 ${h-8} L86 ${h-8} L98 ${h*.55} L76 ${h*.55} L72 110 Q70 84 80 78Z`;
  det=`<path d="M246 112 L242 ${h*.55} M94 112 L98 ${h*.55}" stroke="${dd}" stroke-width="2" fill="none"/>`+(F?`<path d="M150 54 L176 ${h*.35} L112 ${h*.24} L134 88Z M190 54 L164 ${h*.35} L228 ${h*.24} L206 88Z" fill="${dk}" stroke="${dd}" stroke-width="1.5"/><path d="M196 ${h*.3} L204 ${h-8}" stroke="${dd}" stroke-width="2"/>${[.3,.46,.6].map(p=>`<circle cx="150" cy="${h*p}" r="4" fill="${dd}" stroke="${lt}"/><circle cx="190" cy="${h*p}" r="4" fill="${dd}" stroke="${lt}"/>`).join('')}`:`<path d="M150 54 Q170 80 190 54 L196 68 Q170 90 144 68Z" fill="${dk}" stroke="${dd}"/><path d="M88 96 Q170 118 252 96 M170 90 V${h-8}" stroke="${dd}" stroke-width="2" fill="none"/>`)+`<rect x="96" y="${h*.37}" width="148" height="15" fill="${dk}" stroke="${dd}"/><rect x="163" y="${h*.37-2}" width="14" height="19" fill="none" stroke="#c4a35f" stroke-width="2.5"/>`}
 else{const g=t=='gn';d=`M124 62 L134 62 L140 128 Q170 ${nk} 200 128 L206 62 L216 62 L226 134 ${g?`L230 190 Q238 ${h*.5} 292 ${h-8} L48 ${h-8} Q102 ${h*.5} 110 190`:`L232 ${h*.45} Q236 ${h*.72} 252 ${h-8} L88 ${h-8} Q104 ${h*.72} 108 ${h*.45}`} L114 134Z`;
  det=`<path d="M140 128 Q170 ${nk} 200 128" fill="none" stroke="${lt}" stroke-width="3"/><path d="M118 120 L212 120 L150 ${h} L66 ${h}Z" fill="#fff" opacity=".09"/>`+(g?`<path d="M110 190 Q170 202 230 190" stroke="${dd}" stroke-width="2" fill="none"/>`:'')}
 let fo='';if(!S){const n=t=='gn'?11:t=='sl'?8:t=='tr'?4:3,y0=t=='bl'?h*.5:t=='tr'?h*.55:h*.34,fl=t=='gn'?2.1:t=='sl'?1.12:1.03;for(let i=1;i<=n;i++){const xt=100+140*i/(n+1),xb=170+(xt-170)*fl;fo+=`<path d="M${xt} ${y0} Q${xt+(i%2?9:-9)} ${(y0+h)/2} ${xb} ${h}" stroke="${i%2?'rgba(0,0,0,.17)':'rgba(255,255,255,.16)'}" stroke-width="${i%2?5:7}" fill="none"/>`}}
 const hang=S?`<rect x="166" y="26" width="8" height="40" rx="4" fill="url(#${id}w)"/>`:`<path d="M170 38 L56 72 Q48 76 58 82 L170 58 L282 82 Q292 76 284 72Z" fill="url(#${id}w)"/>`;
 return `<svg viewBox="0 0 340 ${h}"><defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6140"/><stop offset=".5" stop-color="#5c3c26"/><stop offset="1" stop-color="#34200f"/></linearGradient><linearGradient id="${id}f" x1="0" x2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".3" stop-color="${c}"/><stop offset=".5" stop-color="${lt}"/><stop offset=".72" stop-color="${c}"/><stop offset="1" stop-color="${dd}"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient><clipPath id="${id}c"><path d="${d}"/></clipPath></defs>${hang}<g clip-path="url(#${id}c)"><rect width="340" height="${h}" fill="url(#${id}f)"/><rect width="340" height="${h}" fill="url(#${id}s)"/>${fo}${det}</g><path d="${d}" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="1.4"/><path d="M170 0 q11 0 11 10 q0 9 -11 10 v14" fill="none" stroke="#b8944f" stroke-width="3.2" stroke-linecap="round"/></svg>`}
function fbOld(k,v){const h=CROP.s[k][1]+6,c=COL[k],t=TYPE[k],w=v=="s"?70:230,x=170-w/2;let d;
 if(t=="bl")d=`M${x} 70 L170 50 L${x+w} 70 L${x+w+10} ${h*.62} L${x+w-6} ${h*.62} L${x+w-8} ${h-4} L${x+8} ${h-4} L${x+6} ${h*.62} L${x-10} ${h*.62}Z`;
 else if(t=="tr")d=`M${x} 70 L170 50 L${x+w} 70 L${x+w+14} ${h-4} L${x-14} ${h-4}Z`;
 else if(t=="sl")d=`M${x+20} 66 L170 52 L${x+w-20} 66 L${x+w-6} 150 L${x+w+6} ${h-4} L${x-6} ${h-4} L${x+6} 150Z`;
 else d=`M${x+20} 66 L170 52 L${x+w-20} 66 L${x+w-6} 160 L${x+w+40} ${h-4} L${x-40} ${h-4} L${x+6} 160Z`;
 return `<svg viewBox="0 0 340 ${h}" preserveAspectRatio="none"><path d="M170 0v26M170 26L110 56h120z" fill="none" stroke="#5a3f2a" stroke-width="5" stroke-linejoin="round"/><path d="${d}" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="2"/></svg>`}
function face(el,v,k,s){const [gw,gh]=G[k];Object.assign(el.style,{width:340*s+'px',height:(gh+44)*s+'px',left:-170*s+'px'});
 el.innerHTML=`<div class="im im${k}" style="left:${(340-gw)/2*s}px;width:${gw*s}px;top:${40*s}px;height:${gh*s}px;filter:drop-shadow(0 ${4*s}px ${6*s}px rgba(50,35,20,.3))"></div><svg viewBox="0 0 340 60" style="position:absolute;left:0;top:0;width:100%;height:${60*s}px;overflow:visible"><path d="M170 28 L70 52 Q62 58 74 62 L170 46 L266 62 Q278 58 270 52Z" fill="#6a4529" stroke="#34200f" stroke-width="1.5"/><path d="M170 0 q11 0 11 10 q0 9 -11 10 v10" fill="none" stroke="#b8944f" stroke-width="3.2" stroke-linecap="round"/></svg>`}
function faceOld(el,v,k,s){const [y,h,hx]=CROP[v][k];Object.assign(el.style,{width:340*s+"px",height:(h+6)*s+"px",left:-170*s+"px"});
 if(ok[v]){el.style.backgroundImage=`url("${url(v)}")`;el.style.backgroundSize=1360*s+"px auto";el.style.backgroundPosition=`${-(hx-170)*s}px ${-y*s}px`;el.innerHTML=""}
 else{el.style.backgroundImage="none";el.style.height=(CROP.s[k][1]+6)*s+"px";el.innerHTML=fb(k,v)}}
function mk(v,k,s,cls){const e=document.createElement("div");e.className="face "+cls;face(e,v,k,s);return e}

// state
let POSX=[],sTarget=0,sAnim=false,cur=0,target=0,vel=0,maxS=0,drag=null,moved=false,hov=-1,busy=false,qk=0,qi=0,qview="f",size="S",qtok=0;
const CATOF={};[[0,1,2,10,17],[3,8,9,12,13,15,16,18],[5,6,7,11,14,21],[4,19,20]].forEach((a,c)=>a.forEach(k=>CATOF[k]=["Outerwear","Knitwear","Tops","Dresses"][c]));
const cart=[{k:3,s:"M",q:1},{k:4,s:"S",q:1},{k:1,s:"M",q:1}];
const P=[];
function railY(x){const t=(x-W/2)/(W/2);return(css("--rail-top")+css("--rail-sag")*(1-t*t))*u}
function layout(){W=page.clientWidth;H=page.clientHeight;if(!W||!H)return;mob=innerWidth<=820;
 u=mob?Math.min(innerWidth/390,innerHeight/780):Math.min(innerWidth/1440,innerHeight/900);R.style.setProperty("--u",u+"px");
 const top=$("zone").getBoundingClientRect().top,y0=(css("--rail-top")*u)-top+ (230*(mob?0:1)*0),
 ry=x=>railY(x)-(mob?260:230)*u,Y0=ry(0),Yc=2*ry(W/2)-Y0;
 [["p1",4*u,3*u],["p2",0,5.2*u],["p3",-1.3*u,1.1*u]].forEach(([id,dy,sw])=>{const p=$(id);p.setAttribute("d",`M0 ${Y0+dy} Q${W/2} ${Yc+dy} ${W} ${Y0+dy}`);p.setAttribute("stroke-width",sw)});
 const gs=css("--gs"),g=css("--gap"),st=css("--start");const pad=css("--pad");POSX=[];let acc=st,pw=0;ORDER.forEach((k,i)=>{const w=G[k][0]*gs;if(i)acc+=(pw+w)/2+pad;POSX.push(acc);pw=w});maxS=Math.max(0,(acc+st)*u-W);target=Math.min(target,maxS);
 P.forEach((o,i)=>{const k=o.k,s=gs*u;face(o.s,"s",k,s);face(o.f,"f",k,s);const h=(CROP.s[k][1]+6)*s;
  o.sh.style.width=110*(gs/.48)*u+"px";o.sh.style.top=h+4*u+"px";o.hit.style.width=(G[k][0]*gs+Math.max(css("--pad"),0)+14)*u+"px";o.hit.style.height=h+"px";
  o.tag.style.left=-6*u+"px";o.tag.style.top=52*u+"px";o.h=h});
 gsEl.style.setProperty("--ty",(mob?260:230)*u+"px")}
function build(){ORDER.forEach((k,i)=>{const g=document.createElement("div"),d=document.createElement("div"),sw=document.createElement("div"),lf=document.createElement("div"),
 sh=document.createElement("div"),hit=document.createElement("button"),tag=document.createElement("div");
 g.className="g";d.className="drop";sw.className="sway";lf.className="lift";sh.className="shadow";hit.className="hit";tag.className="tag";tag.textContent="$690";tag.style.rotate=ROT[i%10]+"deg";
 hit.setAttribute("aria-label",NAMES[k]+", $690");
 const s=mk("s",k,1,"s"),f=mk("f",k,1,"f");lf.append(s,f,tag);sw.append(lf);d.append(sw);g.append(sh,d,hit);gsEl.append(g);
 const o={k,g,d,sw,s,f,sh,hit,tag,a:0,av:0,off:0,i};P.push(o);
 hit.addEventListener("pointerenter",e=>{if(e.pointerType=="mouse"&&!drag&&!busy)setHov(i)});
 hit.addEventListener("pointerleave",()=>{if(hov==i)setHov(-1)});
 hit.addEventListener("click",()=>{if(moved)return;if(matchMedia("(hover:none)").matches&&hov!=i){setHov(i);return}openQV(i)})})}
function setHov(i){if(hov>=0)P[hov].g.classList.remove("hov");hov=i;if(i>=0){P[i].g.classList.add("hov");$("ln").textContent=NAMES[P[i].k]}document.body.classList.toggle("h",i>=0)}
let last=performance.now();
function loop(t){const dt=Math.min(3,(t-last)/16.667);last=t;if(W){const pc=cur;cur+=(target-cur)*(1-Math.pow(.915,dt));vel=(cur-pc)/dt;
 const g=css("--gap"),st=css("--start"),gs=css("--gs"),sc=gs/.48,offs=[0,50,24,9,0];
 P.forEach((o,i)=>{let to=0;if(hov>=0&&i!=hov){const d=i-hov;to=Math.sign(d)*offs[Math.min(Math.abs(d),4)]*sc*u}o.off+=(to-o.off)*.16;
  const x=POSX[i]*u-cur+o.off,y=railY(x)-3*u-(mob?260:230)*u;
  if(!reduce){const ta=Math.max(-7,Math.min(7,-vel*.22));o.av+=(ta-o.a)*.05*dt;o.av*=Math.pow(.88,dt);o.a+=o.av*dt;o.sw.style.transform=`rotate(${o.a+Math.sin(t/1250+i*.85)*1.15}deg)`}
  o.g.style.transform=`translate3d(${x}px,${y}px,0)`;o.g.style.visibility=(x<-220*u||x>W+220*u)?"hidden":"visible";o.sh.style.left="0px";if(o.qhide)o.d.style.opacity=0});
 if(sAnim){const S=$("site"),d=sTarget-S.scrollTop;if(Math.abs(d)<.6){S.scrollTop=sTarget;sAnim=false}else S.scrollTop+=d*(1-Math.pow(.88,dt))}
 $("prog").style.left=(maxS?cur/maxS*42:0)+"%"}
 requestAnimationFrame(loop)}
// input
const zone=$("zone");
function sGo(v){const S=$("site"),mx=S.scrollHeight-S.clientHeight;if(!sAnim)sTarget=S.scrollTop;sTarget=Math.max(0,Math.min(mx,v));sAnim=true}
addEventListener("wheel",e=>{const v=document.body.dataset.v||"home";if(document.body.classList.contains("qv-open")||document.body.classList.contains("cart")||v!="home")return;e.preventDefault();
 const k=e.deltaMode==1?16:1,ax=Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey;
 if(ax&&$("site").scrollTop<60){const d=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*k;target=Math.max(0,Math.min(maxS,target+d*.9))}
 else{if(!sAnim)sTarget=$("site").scrollTop;sGo(sTarget+e.deltaY*k)}},{passive:false});
function railBy(n){target=Math.max(0,Math.min(maxS,target+n*(css("--gap")*u)))}
$("pv").onclick=()=>railBy(-2);$("nx").onclick=()=>railBy(2);
$("scue").onclick=()=>sGo($("site").clientHeight*.92);
zone.addEventListener("pointerdown",e=>{drag={y:e.clientY,s:$("site").scrollTop,pt:e.pointerType,x:e.clientX,t:target,lx:e.clientX,lt:performance.now(),v:0};moved=false});
addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(drag.pt=="touch"&&!moved&&!drag.vert&&Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)*1.2)drag.vert=true;if(drag.vert){sAnim=false;$("site").scrollTop=drag.s-dy;return}if(!moved&&Math.abs(dx)>6){moved=true;zone.classList.add("drag");setHov(-1)}
 if(moved){target=Math.max(0,Math.min(maxS,drag.t-dx*1.15));const n=performance.now();drag.v=(e.clientX-drag.lx)/Math.max(1,n-drag.lt);drag.lx=e.clientX;drag.lt=n}});
addEventListener("pointerup",()=>{if(drag&&moved){target=Math.max(0,Math.min(maxS,target-drag.v*260))}drag=null;zone.classList.remove("drag");setTimeout(()=>moved=false,0)});
addEventListener("keydown",e=>{const g=css("--gap")*u;if((document.body.dataset.v||"home")=="home"&&!document.body.classList.contains("qv-open")){const S=$("site");if(e.key=="ArrowDown"||e.key=="PageDown"||e.key==" "){e.preventDefault();sGo((sAnim?sTarget:S.scrollTop)+S.clientHeight*.8)}if(e.key=="ArrowUp"||e.key=="PageUp"){e.preventDefault();sGo((sAnim?sTarget:S.scrollTop)-S.clientHeight*.8)}}if(e.key=="ArrowRight")target=Math.min(maxS,target+g);if(e.key=="ArrowLeft")target=Math.max(0,target-g);
 if(e.key=="Escape"){document.body.classList.contains("qv-open")?closeQV():document.body.classList.remove("cart")}});
addEventListener("resize",layout);
// quick view
function qScale(k){const h=Math.max(CROP.f[k][1],CROP.b[k][1])+6;return mob?Math.min(.46*u,(H*.5)/h):Math.min(1.6*u,.78*H/h)}
function placeQ(){const k=qk,s=qScale(k),hx=mob?W/2:440*u,hy=(mob?64:62)*u;const q=$("qimg");q.style.transform=`translate(${hx}px,${hy}px)`;q.innerHTML="";
 const f=mk("f",k,s,"f"),b=mk("b",k,s,"b");f.style.opacity=qview=="f"?1:0;b.style.opacity=qview=="b"?1:0;q.append(f,b);$("rod").style.left=hx+"px";$("rod").style.height=hy+"px"}
function openQV(i,el){if(busy)return;qi=i;qk=P[i].k;qview="f";size="S";const myTok=++qtok;
 $("qcnt").textContent=(i+1)+" / "+ORDER.length;$("qnm").textContent=NAMES[qk];$("qm").textContent=NAMES[qk];
 document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v=="f"));drawSizes();placeQ();
 const r=(el||(hov==i?P[i].f:P[i].s)).getBoundingClientRect(),q=$("qimg"),fr=q.querySelector(".face").getBoundingClientRect(),hx=mob?W/2:440*u,hy=(mob?64:62)*u;
 document.body.classList.add("qv-open");P[i].qhide=true;
 if(!reduce&&r.height){const sc=r.height/fr.height,dx=r.left+r.width/2-hx,dy=r.top-hy;q.getAnimations().forEach(a=>a.cancel());
  q.animate([{transform:`translate(${hx+dx}px,${hy+dy}px) scale(${sc})`,opacity:.6},{transform:`translate(${hx}px,${hy}px) scale(1)`,opacity:1}],{duration:700,easing:"cubic-bezier(.22,1,.36,1)"})}}
function closeQV(){const i=qi,myTok=++qtok;document.body.classList.remove("qv-open");setTimeout(()=>{if(myTok==qtok){P[i].qhide=false;P[i].d.style.opacity=1}},reduce?0:520)}
function drawSizes(){$("sizes").innerHTML=["S","M","L","XL"].map(s=>`<button class="${s==size?"on":""}">${s}</button>`).join("");
 $("sizes").querySelectorAll("button").forEach(b=>b.onclick=()=>{size=b.textContent;drawSizes()})}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{qview=b.dataset.v;document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x==b));
 const f=$("qimg").children;f[0].style.opacity=qview=="f"?1:0;f[1].style.opacity=qview=="b"?1:0});
$("qc").onclick=closeQV;
$("add").onclick=()=>{if(busy)return;busy=true;const b=$("add");b.classList.add("busy");b.innerHTML='<span class="spin"></span>Adding…';
 setTimeout(()=>{const src=$("qimg").children[qview=="f"?0:1],r=src.getBoundingClientRect(),clone=src.cloneNode(true);clone.className="face fly";clone.style.cssText+=`;position:fixed;left:${r.left}px;top:${r.top}px;opacity:1;transform:none`;document.body.append(clone);
  const ii=qi,k=qk,sz=size;closeQV();b.classList.remove("busy");b.textContent="Add to cart";
  const P2=P[ii];if(!reduce){P2.d.animate([{transform:`translateY(${-24*u}px)`,opacity:0},{transform:"none",opacity:1}],{duration:520,delay:260,easing:"ease-out",fill:"backwards"});P2.av+=1.4}
  const br=$("bag").getBoundingClientRect(),bx=br.left+br.width/2,by=br.top+br.height/2,cx=r.left+r.width/2,cy=r.top+r.height*.42,dx=bx-cx,dy=by-cy,end=Math.max(.04,br.height*1.6/r.height);
  const done=()=>{clone.remove();cart.unshift({k,s:sz,q:1});renderCart();busy=false;
   if(!reduce){$("badge").animate([{transform:"scale(1)"},{transform:"scale(1.45)"},{transform:"scale(1)"}],{duration:500,easing:"cubic-bezier(.3,1.6,.5,1)"});
    $("bag").animate([{transform:"scale(1) rotate(-6deg)"},{transform:"scale(1.22) rotate(0)",offset:.4},{transform:"scale(.94)",offset:.7},{transform:"scale(1)"}],{duration:520,easing:"ease-out"})}};
  if(reduce)done();else clone.animate([{transform:"none",opacity:1},{transform:`translate(${dx*.45}px,${dy*.45-90*u}px) scale(${(1+end)*.42})`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${end})`,opacity:.35}],{duration:820,easing:"cubic-bezier(.55,.05,.35,1)",fill:"forwards"}).onfinish=done},1000)};
// cart
const money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2});
function renderCart(){const n=cart.reduce((a,c)=>a+c.q,0);$("badge").textContent=n;$("chip").textContent=n;$("tot").textContent=money(n*690);
 const rows=$("rows");rows.innerHTML="";cart.forEach((c,i)=>{const r=document.createElement("div");r.className="row";
  const th=document.createElement("div");th.className="th";const s=Math.min(76/340*u,96/(CROP.f[c.k][1]+6)*u);const f=mk("f",c.k,s,"f");f.style.left=(76*u-340*s)/2+"px";f.style.top=((96*u)-(CROP.f[c.k][1]+6)*s)/2+"px";f.style.position="absolute";th.append(f);
  const mid=document.createElement("div");mid.innerHTML=`<div class="n">${NAMES[c.k]}</div><div class="d">Size ${c.s}<br>$690.00</div><div class="step"><button>−</button><span>${c.q}</span><button>+</button></div><button class="tr">Remove</button>`;
  const bt=mid.querySelectorAll("button");bt[0].onclick=()=>{c.q>1?c.q--:cart.splice(i,1);renderCart()};bt[1].onclick=()=>{c.q++;renderCart()};bt[2].onclick=()=>{cart.splice(i,1);renderCart()};
  const lt=document.createElement("div");lt.className="lt";lt.textContent=money(c.q*690);r.append(th,mid,lt);rows.append(r)})}
$("bag").onclick=()=>document.body.classList.add("cart");$("dx").onclick=()=>document.body.classList.remove("cart");
const JR=[["Why we hang every piece","12 Nov 2026","A garment shows its true shape on a hanger, so every piece is fitted that way."],["Choosing a winter coat","3 Nov 2026","Length, shoulder and weight: what to look for before the cold arrives."],["Wool, silk and the art of layering","21 Oct 2026","How our knits and tailoring are designed to be worn together."]];
function grid(){ORDER.forEach((k,i)=>{const b=document.createElement("button");b.className="pc rv";b.dataset.cat=CATOF[k];b.style.setProperty("--d",(i%4)*70+"ms");b.innerHTML=`<div class="pim im${k}"></div><b>${NAMES[k]}</b><span>$690.00</span>`;b.onclick=()=>openQV(i,b.querySelector(".pim"));$("grid").append(b)});
 JR.forEach((j,n)=>{const d=document.createElement("a");d.className="jc";d.href="#rail";d.innerHTML=`<div class="pim im${ORDER[n*5]}"></div><small>${j[1]}</small><b>${j[0]}</b><p>${j[2]}</p>`;$("jg").append(d)})}
function route(){let v=(location.hash||"#home").slice(1);if(!["home","atelier","rail","journal","contact"].includes(v))v="home";document.body.dataset.v=v;
 document.querySelectorAll(".site section").forEach(x=>x.classList.toggle("on",x.id=="v-"+v));document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("act",a.getAttribute("href")=="#"+v));$("site").scrollTop=0;sTarget=0;sAnim=false;setHov(-1);document.body.classList.remove("scrolled");document.body.style.setProperty("--sp",0);setTimeout(()=>window.revealScan&&revealScan(),60)}
addEventListener("hashchange",route);grid();route();
document.querySelectorAll(".site #cb").forEach(b=>b.onclick=()=>{$("cok").textContent=$("cn").value?"Thank you, "+$("cn").value+". We will reply within two days.":"Please add your name first."});
document.querySelectorAll(".site #nlb").forEach(b=>b.onclick=()=>{b.textContent="Subscribed"});
// start
function probe(v){return new Promise(res=>{const im=new Image();const t=setTimeout(()=>res(false),4000);im.onload=()=>{clearTimeout(t);im.decode?im.decode().then(()=>res(true),()=>res(true)):res(true)};im.onerror=()=>{clearTimeout(t);res(false)};im.src=url(v)})}
Promise.resolve(1).then(()=>{ok={s:true,f:true,b:true};build();layout();renderCart();requestAnimationFrame(loop);
 if(!reduce){P.forEach((o,i)=>{o.d.animate([{transform:`translateY(${-42*u}px)`,opacity:0,filter:"blur(6px)"},{transform:"none",opacity:1,filter:"blur(0)"}],{duration:620,delay:i*70,easing:"cubic-bezier(.2,.9,.3,1)",fill:"backwards"});setTimeout(()=>o.av+=i%2?-1.6:1.6,i*70+420)});
  document.querySelectorAll("#h1 span").forEach((s,j)=>s.animate([{filter:"blur(12px)",opacity:0,transform:`translateY(${6*u}px)`},{filter:"none",opacity:1,transform:"none"}],{duration:820,delay:60+j*110,easing:"cubic-bezier(.25,.8,.3,1)",fill:"backwards"}));
  [["fl",600],["progw",680],["fr",760]].forEach(([id,d])=>$(id).animate([{opacity:0},{opacity:1}],{duration:420,delay:d,easing:"ease-out",fill:"backwards"}))}});
