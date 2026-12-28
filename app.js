const S=window.STORE, ALL={...S.products,...S.bundles};
const $=s=>document.querySelector(s), fmt=n=>"₪"+n.toLocaleString("he-IL");
let cart=JSON.parse(localStorage.getItem("tari_cart")||"[]"); // [{id,qty,variant}]
const save=()=>localStorage.setItem("tari_cart",JSON.stringify(cart));
function unitPrice(it){
  const p=ALL[it.id]; if(!p)return 0;
  if(it.id==="smoker"&&cart.some(c=>c.id!=="smoker"))return p.addonPrice; // gift add-on
  return p.price;
}
function cartTotal(){return cart.reduce((t,it)=>{
  const p=ALL[it.id];
  if(p.buy2&&it.qty===2)return t+p.buy2; // buy-2 deal
  if(p.buy2&&it.qty>2)return t+p.buy2+p.price*(it.qty-2);
  return t+unitPrice(it)*it.qty;
},0)}
function cartCount(){return cart.reduce((t,i)=>t+i.qty,0)}
function addToCart(id,qty=1){
  const ex=cart.find(c=>c.id===id);
  ex?ex.qty+=qty:cart.push({id,qty});
  save();renderCart();openCart();toast("נוסף לסל ✓");
}
function setQty(id,q){const it=cart.find(c=>c.id===id);if(!it)return;it.qty=q;if(q<=0)cart=cart.filter(c=>c.id!==id);save();renderCart()}
function toast(m){const t=$("#toast");if(!t)return;t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2200)}
function openCart(){const o=$("#overlay"),d=$("#drawer");if(o)o.style.display="block";if(d){d.classList.add("open");d.setAttribute("aria-hidden","false")}}
function closeCart(){const o=$("#overlay"),d=$("#drawer");if(o)o.style.display="none";if(d){d.classList.remove("open");d.setAttribute("aria-hidden","true")}}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
function renderCart(){
  const cc=$("#cartCount");if(cc)cc.textContent=cartCount();
  const box=$("#cartItems");if(!box)return;
  if(!cart.length){box.innerHTML='<div class="empty">הסל ריק עדיין 🛒<br>הוסיפו מוצר ונתחיל</div>'}
  else box.innerHTML=cart.map(it=>{const p=ALL[it.id];const deal=p.buy2&&it.qty>=2;
    return `<div class="citem"><img src="${p.img}" alt=""><div><b>${p.name}</b><br><small>${it.id==="smoker"&&unitPrice(it)===p.addonPrice?"מחיר מתנה 🎁 ":deal?"מבצע 2 יחידות ":""}${fmt(deal&&it.qty===2?p.buy2:unitPrice(it)*it.qty)}</small><br>
    <button class="qbtn" onclick="setQty('${it.id}',${it.qty-1})">−</button> ${it.qty} <button class="qbtn" onclick="setQty('${it.id}',${it.qty+1})">+</button>
    <button class="rm" onclick="setQty('${it.id}',0)">הסרה</button></div><b>${fmt(deal&&it.qty===2?p.buy2:unitPrice(it)*it.qty)}</b></div>`}).join("");
  const up=$("#upsell");
  if(up){const show=cart.length&&!cart.some(c=>c.id==="smoker");
    up.style.display=show?"block":"none";
    if(show)up.innerHTML=`<b>🎁 רוצים להוסיף מתנה?</b><br>מעשן קוקטיילים חשמלי ב־<b>${fmt(S.products.smoker.addonPrice)}</b> במקום ${fmt(S.products.smoker.price)} — רק כשמוסיפים להזמנה.<br><button class="btn gold" style="margin-top:10px;padding:10px 20px" onclick="addToCart('smoker')">הוסיפו מתנה +${fmt(S.products.smoker.addonPrice)}</button>`}
  const t=$("#cartTotal");if(t)t.textContent=fmt(cartTotal());
}
function headerHTML(){return `<div class="topbar">🚚 משלוח חינם לכל הארץ · תשלום בביט או אשראי · החזרה עד 14 יום</div>
<header><div class="nav"><a class="logo" href="index.html">${S.name}<span>.</span></a>
<nav><a href="index.html#products">מוצרים</a><a href="vacuum.html">ואקום</a><a href="herb.html">עשבי תיבול</a><a href="smoker.html">מעשן קוקטיילים</a><a href="mason.html">ואקום לצנצנות</a><a href="cutlery.html">מתקן סכו״ם</a><a href="board.html">קרש נירוסטה</a><a href="mop.html">מיני מגב</a><a href="about.html">אודות</a></nav>
<button class="cartbtn" onclick="openCart()">🛒 סל (<span id="cartCount">0</span>)</button></div></header>`}
function footerHTML(){return `<footer><div class="wrap"><div><div class="logo" style="color:#fff">${S.name}<span>.</span></div><p>${S.tagline}</p></div>
<div><b>קנייה</b><a href="vacuum.html">ערכת ואקום</a><a href="herb.html">ערכת עשבי תיבול</a><a href="smoker.html">מעשן קוקטיילים</a><a href="mason.html">ערכת ואקום לצנצנות</a><a href="cutlery.html">מתקן סכו״ם מתנקז</a><a href="board.html">קרש חיתוך נירוסטה</a><a href="mop.html">מיני מגב ספוג</a></div>
<div><b>מידע</b><a href="policy.html">משלוחים והחזרות</a><a href="policy.html#cancel">ביטול עסקה</a><a href="about.html">אודות ויצירת קשר</a></div>
<div><b>תשלום מאובטח</b><p>ביט · כרטיס אשראי<br>דרך Grow</p></div></div>
<div class="wrap" style="margin-top:22px;font-size:13px;opacity:.75">© ${new Date().getFullYear()} ${S.name} · כל המחירים כוללים מע״מ ומשלוח</div></footer>
<div class="overlay" id="overlay" onclick="closeCart()"></div>
<aside class="drawer" id="drawer" aria-label="סל קניות" aria-hidden="true"><header><b style="font-size:20px">הסל שלכם</b><button class="qbtn" onclick="closeCart()">✕</button></header>
<div class="items" id="cartItems"></div><div class="upsell" id="upsell"></div>
<div class="foot"><div class="total"><span>סה״כ</span><span id="cartTotal">₪0</span></div>
<p class="ship">✓ משלוח חינם · הגעה תוך 7–15 ימי עסקים</p>
<a class="btn" href="checkout.html" style="margin-top:12px">מעבר לתשלום ←</a></div></aside>
<div class="toast" id="toast"></div>`}
function productCard(p){return `<article class="card"><a class="ph" href="${p.page}">${p.badge?`<span class="badge">${p.badge}</span>`:""}<img src="${p.img}" alt="${p.name}" loading="lazy"></a>
<div class="body"><h3>${p.name}</h3><p>${p.short}</p>
<div><span class="price">${fmt(p.price)}</span><span class="was">${fmt(p.compareAt)}</span></div>
<div class="ship">✓ משלוח חינם</div>
<button class="btn" onclick="addToCart('${p.id}')">הוספה לסל</button>
<a href="${p.page}" style="text-align:center;font-weight:700;color:var(--green)">לפרטים נוספים ←</a></div></article>`}
document.addEventListener("DOMContentLoaded",()=>{
  const h=$("#siteHeader"),f=$("#siteFooter");
  if(h)h.innerHTML=headerHTML(); if(f)f.innerHTML=footerHTML();
  closeCart();
  renderCart();
});

// ===== Visitor counter (Abacus, free, no signup, no cookies, no personal data) =====
// Counts only: one "visits" per browser session + one per page per session.
// Nothing about the visitor is sent — just the counter name in the URL.
// Check counts (read-only, does not increment):
//   https://abacus.jasoncameron.dev/get/tari-bait-x7k2q9/visits
//   https://abacus.jasoncameron.dev/get/tari-bait-x7k2q9/page-home  (etc.)
// Owner: visit once with ?notrack=1 (sticks on device); ?track=1 undoes. Hourly/daily keys d-/h- Asia/Jerusalem.
(function(){
  try{
    if(location.hostname==="localhost"||location.hostname==="127.0.0.1"||location.protocol==="file:")return;
    var q=new URLSearchParams(location.search);
    if(q.has("notrack")){try{localStorage.setItem("tb-notrack","1")}catch(e){} return;}
    if(q.has("track")){try{localStorage.removeItem("tb-notrack")}catch(e){}}
    try{if(localStorage.getItem("tb-notrack"))return;}catch(e){}
    if(navigator.webdriver)return;
    var NS="tari-bait-x7k2q9";
    var page=(location.pathname.split("/").pop()||"index.html").replace(/\.html$/,"");
    if(page===""||page==="index")page="home";
    function hit(key){
      var sk="tb_counted_"+key;
      try{ if(sessionStorage.getItem(sk))return; sessionStorage.setItem(sk,"1"); }catch(e){}
      fetch("https://abacus.jasoncameron.dev/hit/"+NS+"/"+key,{mode:"cors",cache:"no-store",keepalive:true}).catch(function(){});
    }
    var parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jerusalem",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hour12:false}).formatToParts(new Date());
    var gv=function(t){var x=parts.find(function(p){return p.type===t});return x?x.value:"00"};
    var day=gv("year")+"-"+gv("month")+"-"+gv("day"); var hour=gv("hour")==="24"?"00":gv("hour");
    hit("visits"); hit("d-"+day); hit("h-"+day+"-"+hour);
    hit("page-"+page);
  }catch(e){}
})();
