// ===== home sections, filters, footers, scroll effects =====
(function(){
const S=document.getElementById("site"),B=document.body;
const CATS=[["Outerwear",10,"#3A2A30","#6B4A52"],["Knitwear",3,"#8A3A44","#C2828A"],["Tops",14,"#B59A78","#E3D0B0"],["Dresses",19,"#5E6B55","#A9B79C"]];
const count=c=>Object.values(CATOF).filter(x=>x==c).length;
// category cards
document.getElementById("cg").innerHTML=CATS.map(([c,k,a,b],i)=>`<a class="cc2 rv" style="--d:${i*90}ms" href="#rail" data-cat="${c}"><div class="cb" style="background:linear-gradient(160deg,${b},${a})"></div><div class="gi im${k}"></div><div class="ct"><div><b>${c==="Dresses"?"Dresses &amp; Tunics":c}</b><small>${count(c)} pieces</small></div><span class="ar">→</span></div></a>`).join("");
// new arrivals (first 4 on the rail)
const hn=document.getElementById("hn");
ORDER.slice(0,4).forEach((k,i)=>{const b=document.createElement("button");b.className="pc rv";b.style.setProperty("--d",i*90+"ms");
 b.innerHTML=`<span class="nw">NEW</span><div class="pim im${k}"></div><span class="qb">Quick view</span><b>${NAMES[k]}</b><span>$690.00</span>`;
 b.onclick=()=>openQV(i,b.querySelector(".pim"));hn.append(b)});
// journal preview
document.getElementById("hj").innerHTML=JR.map((j,n)=>`<a class="jc rv" style="--d:${n*100}ms" href="#journal"><div class="pim im${ORDER[n*5]}"></div><small>${j[1]}</small><b>${j[0]}</b><p>${j[2]}</p></a>`).join("");
// rail filter chips
const chips=document.getElementById("chips"),cats=["All","Outerwear","Knitwear","Tops","Dresses"];
chips.innerHTML=cats.map((c,i)=>`<button class="${i?"":"on"}" data-c="${c}">${c==="Dresses"?"Dresses & Tunics":c}</button>`).join("");
function filt(c){chips.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.c==c));
 document.querySelectorAll("#grid .pc").forEach((p,i)=>{p.classList.toggle("hide",c!="All"&&p.dataset.cat!=c);p.classList.remove("vis");setTimeout(()=>revealScan(),30)})}
chips.onclick=e=>{const b=e.target.closest("button");if(b)filt(b.dataset.c)};
document.querySelectorAll(".cc2").forEach(a=>a.addEventListener("click",()=>{window._pendCat=a.dataset.cat}));
addEventListener("hashchange",()=>{if(location.hash=="#rail"&&window._pendCat){filt(window._pendCat);window._pendCat=null}else if(location.hash=="#rail")filt("All")});
// footers
const FOOT=`<div class="fgrid"><div><b class="fm">MAISON VERREL</b><p>Tailoring and evening pieces, cut to hang right.</p></div><div><b>Shop</b><a href="#rail">The Rail</a><a href="#rail">Outerwear</a><a href="#rail">Knitwear</a><a href="#home">New Collection</a></div><div><b>House</b><a href="#atelier">Atelier</a><a href="#journal">Journal</a><a href="#contact">Contact</a><a href="#atelier">Care &amp; repairs</a></div><div><b>Newsletter</b><input class="in" placeholder="Your email" aria-label="Email"><button class="btn sm">Subscribe</button></div></div><p class="cp"><span>© 2026 Maison Verrel. All rights reserved.</span><span>14 Rue des Tailleurs, Paris</span></p>`;
document.querySelectorAll("[data-foot]").forEach(f=>{f.innerHTML=FOOT;f.querySelector(".btn").onclick=e=>{e.target.textContent="Subscribed ✓"}});
document.querySelectorAll(".nlf .btn").forEach(b=>b.onclick=()=>{b.textContent="Subscribed ✓"});
// reveal on scroll + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vis");io.unobserve(e.target);}}),{root:S,threshold:.12});
function cnt(el){const n=+el.dataset.n,t0=performance.now(),d=1400;(function f(t){const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e);if(p<1)requestAnimationFrame(f)})(t0)}
window.revealScan=()=>{document.querySelectorAll(".rv:not(.vis)").forEach(el=>{if(el.offsetParent!==null)io.observe(el)})};
new MutationObserver(()=>revealScan()).observe(S,{attributes:true,subtree:true,attributeFilter:["class"]});
revealScan();
// stat counters (observe the number wrappers)
document.querySelectorAll(".sx b").forEach(b=>{const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){cnt(b);o.disconnect()}},{root:S,threshold:.6});o.observe(b)});
// scroll progress -> hero fade + header shadow
S.addEventListener("scroll",()=>{const h=S.clientHeight;B.style.setProperty("--sp",Math.min(1,S.scrollTop/(h*.75)).toFixed(3));B.classList.toggle("scrolled",S.scrollTop>h*.5)},{passive:true});
})();
