const products=[
{id:1,name:'Studio Wireless Headphones',category:'Audio',price:78500,old:92000,badge:'BESTSELLER',rating:'4.9',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',desc:'Rich, balanced sound meets everyday comfort. Designed for long listening sessions, calls and focused work.',specs:{Connectivity:'Bluetooth 5.3',Battery:'Up to 30 hours',Feature:'Built-in microphone'}},
{id:2,name:'Pulse Portable Speaker',category:'Audio',price:49500,badge:'POPULAR',rating:'4.8',image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',desc:'Take your soundtrack anywhere with a compact speaker built for clear audio and easy everyday use.',specs:{Connectivity:'Bluetooth',Battery:'12 hours',Feature:'Portable design'}},
{id:3,name:'Smart Watch Series One',category:'Mobile',price:68000,badge:'NEW ARRIVAL',rating:'4.7',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',desc:'A clean, versatile smartwatch for keeping your activity, notifications and daily routine close at hand.',specs:{Display:'Touchscreen',Connectivity:'Bluetooth',Feature:'Activity tracking'}},
{id:4,name:'Pro Wireless Earbuds',category:'Audio',price:42500,rating:'4.8',image:'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85',desc:'Compact wireless earbuds with a comfortable fit and a charging case made for life on the move.',specs:{Connectivity:'Bluetooth 5.2',Battery:'Up to 20 hours with case',Feature:'Charging case'}},
{id:5,name:'Minimal Desk Keyboard',category:'Accessories',price:39500,rating:'4.6',image:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',desc:'A refined keyboard for a more comfortable and considered desk setup, whether you work or create.',specs:{Layout:'Compact',Connection:'Wireless',Use:'Work and everyday typing'}},
{id:6,name:'Magnetic Wireless Charger',category:'Accessories',price:18500,badge:'EVERYDAY PICK',rating:'4.7',image:'https://images.unsplash.com/photo-1591290619762-c5884b7c8c57?auto=format&fit=crop&w=900&q=85',desc:'Keep compatible devices powered with a simple, space-saving wireless charging solution.',specs:{Type:'Wireless',Design:'Compact stand',Use:'Desk and bedside'}},
{id:7,name:'Smart Home Camera',category:'Smart home',price:57000,rating:'4.8',image:'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=900&q=85',desc:'A practical home monitoring camera with a discreet design for keeping an eye on your space.',specs:{Use:'Indoor monitoring',Connectivity:'Wi-Fi',Feature:'Mobile viewing'}},
{id:8,name:'Power Bank 20000mAh',category:'Mobile',price:32000,badge:'TRAVEL READY',rating:'4.9',image:'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=85',desc:'Extra power for busy days, commutes and trips. A dependable charging companion for compatible devices.',specs:{Capacity:'20,000mAh',Ports:'USB output',Feature:'Portable charging'}}
];

const $=s=>document.querySelector(s);
const naira=n=>'₦'+Number(n).toLocaleString('en-NG');

let category='All',
cart=JSON.parse(localStorage.getItem('xlnc_cart')||'[]'),
user=JSON.parse(localStorage.getItem('xlnc_user')||'null'),
orders=JSON.parse(localStorage.getItem('xlnc_orders')||'[]'),
activeProduct=null,
accountTab='profile';

function persist(){
localStorage.setItem('xlnc_cart',JSON.stringify(cart));
localStorage.setItem('xlnc_orders',JSON.stringify(orders));
localStorage.setItem('xlnc_user',JSON.stringify(user));
updateCart()
}

function renderProducts(){
let list=products.filter(p=>category==='All'||p.category===category);
let sort=$('#sort-select').value;

if(sort==='low')list.sort((a,b)=>a.price-b.price);
if(sort==='high')list.sort((a,b)=>b.price-a.price);

$('#result-count').textContent=`${list.length} products`;

$('#product-grid').innerHTML=list.map(p=>`
<article class="product-card" data-product="${p.id}">
<div class="product-photo">
<img loading="lazy" src="${p.image}" alt="${p.name}">
${p.badge?`<span class="badge">${p.badge}</span>`:''}
<button class="quick-add" data-add="${p.id}">Add to bag +</button>
</div>
<div class="product-info">
<span class="product-category">${p.category}</span>
<h3>${p.name}</h3>
<div class="product-bottom">
<span class="price">${naira(p.price)}</span>
<span class="rating">★ ${p.rating}</span>
</div>
</div>
</article>`).join('')
}

function updateCart(){
let count=cart.reduce((s,x)=>s+x.qty,0);
let total=cart.reduce((s,x)=>s+x.price*x.qty,0);

$('#cart-count').textContent=count;
$('#drawer-count').textContent=`(${count})`;
$('#cart-subtotal').textContent=naira(total);

$('#cart-items').innerHTML=cart.length?
cart.map(x=>`
<div class="cart-row">
<img src="${x.image}" alt="">
<div>
<h4>${x.name}</h4>
<small>${naira(x.price)}</small>
<div class="qty">
<button data-qty="${x.id}" data-change="-1">−</button>
<span>${x.qty}</span>
<button data-qty="${x.id}" data-change="1">+</button>
</div>
</div>
<button class="remove" data-remove="${x.id}">Remove</button>
</div>`).join(''):
`<div class="empty-state">
<b>Your bag is waiting.</b>
Your selected gadgets will appear here.
<br><br>
<a class="quiet-link" href="#shop" id="continue-shopping">Explore products ↗</a>
</div>`;

persistCountOnly()
}

function persistCountOnly(){
localStorage.setItem('xlnc_cart',JSON.stringify(cart))
}

function addToCart(id){
let p=products.find(x=>x.id===id);
let item=cart.find(x=>x.id===id);

item?item.qty++:cart.push({...p,qty:1});

updateCart();
toast(`${p.name} added to your bag.`)
}

function toast(msg){
let t=$('#toast');
t.textContent=msg;
t.classList.add('show');
setTimeout(()=>t.classList.remove('show'),2300)
}

function openOverlay(){
$('#overlay').classList.add('show')
}

function closeAll(){
$('#overlay').classList.remove('show');
document.querySelectorAll('.drawer,.modal').forEach(x=>x.classList.remove('open'))
}

function openCart(){
openOverlay();
$('#cart-drawer').classList.add('open')
}

function openModal(id){
openOverlay();
$(id).classList.add('open')
}

function showProduct(id){
let p=products.find(x=>x.id===id);
activeProduct=p;

$('#product-detail').innerHTML=`
<div class="product-detail-grid">
<div class="detail-image">
<img src="${p.image}" alt="${p.name}">
</div>
<div class="detail-copy">
<div class="eyebrow">${p.category.toUpperCase()} / X.L.N.C SELECTION</div>
<h2>${p.name}</h2>
<div class="rating">★ ${p.rating} customer rating</div>
<p>${p.desc}</p>
<div class="detail-price">${naira(p.price)}</div>
<div class="specs">
${Object.entries(p.specs).map(([k,v])=>`
<div><span>${k}</span><b>${v}</b></div>`).join('')}
</div>
<button class="btn btn-dark full" id="detail-add">Add to bag ↗</button>
<p class="demo-note">Secure demo checkout. No real payment is collected.</p>
</div>
</div>`;

openModal('#product-modal');

$('#detail-add').onclick=()=>{
addToCart(p.id);
closeAll();
openCart()
}
}

function showAuth(mode='login'){
let signup=mode==='signup';

$('#account-content').innerHTML=`
<div class="eyebrow">X.L.N.C CUSTOMER ACCOUNT</div>
<h2>${signup?'Create your account.':'Welcome back.'}</h2>
<p class="modal-intro">
${signup?'Create an account to keep your orders and details in one place.':'Sign in to view your profile, order updates and purchase history.'}
</p>

<form id="auth-form">

${signup?`
<div class="field">
<label>Full name</label>
<input name="name" required placeholder="Your full name">
</div>`:''}

<div class="field">
<label>Email address</label>
<input name="email" type="email" required placeholder="you@example.com">
</div>

<div class="field">
<label>Password</label>
<input name="password" type="password" minlength="6" required placeholder="At least 6 characters">
</div>

<button class="btn btn-dark form-submit">
${signup?'Create account':'Sign in'} ↗
</button>

</form>

<div class="switch-auth">
${signup?'Already have an account?':'New to X.L.N.C?'}
<button id="switch-auth">${signup?'Sign in':'Create an account'}</button>
</div>`;

openModal('#account-modal');

$('#switch-auth').onclick=()=>showAuth(signup?'login':'signup');

$('#auth-form').onsubmit=e=>{
e.preventDefault();

let d=Object.fromEntries(new FormData(e.target));

if(signup){
user={name:d.name,email:d.email};
toast('Your demo account has been created.')
}else{
if(!user||user.email.toLowerCase()!==d.email.toLowerCase()){
toast('No demo account found for that email. Create an account first.');
return
}
user={...user,email:d.email}
}

persist();
showAccount()
}
}

function showAccount(){
if(!user){
showAuth();
return
}

$('#account-content').innerHTML=`
<div class="eyebrow">YOUR X.L.N.C ACCOUNT</div>
<h2>Hello, ${user.name.split(' ')[0]}.</h2>
<p class="modal-intro">Manage your details and keep an eye on your orders.</p>

<div class="account-tabs">
<button data-tab="profile" class="${accountTab==='profile'?'active':''}">Profile</button>
<button data-tab="orders" class="${accountTab==='orders'?'active':''}">
Orders & history (${orders.filter(o=>o.email===user.email).length})
</button>
</div>

<div id="account-tab-content"></div>

<button class="text-btn" id="logout" style="margin-top:18px;color:#b34b4b">Sign out</button>
`;

openModal('#account-modal');
renderAccountTab();

document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
accountTab=b.dataset.tab;

document.querySelectorAll('[data-tab]').forEach(x=>
x.classList.toggle('active',x===b));

renderAccountTab()
});

$('#logout').onclick=()=>{
user=null;
persist();
closeAll();
toast('You have signed out.')
}
}

function renderAccountTab(){
let el=$('#account-tab-content');

if(accountTab==='profile'){

el.innerHTML=`
<div class="account-card">
<b>${user.name}</b>
<span>${user.email}</span>
</div>
<p style="font-size:11px;color:#89939b">
Your account gives you access to order tracking and your purchase history on this device.
</p>`

}else{

let mine=orders.filter(o=>o.email===user.email);

el.innerHTML=mine.length?
mine.map(o=>`
<div class="order-line">
<div class="order-line-top">
<b>Order ${o.id}</b>
<span class="status">${o.status}</span>
</div>
<p>
${new Date(o.date).toLocaleDateString()} ·
${o.items.length} item(s) · ${naira(o.total)}
</p>
<button class="quiet-link" data-track="${o.id}">Track this order ↗</button>
</div>`).join(''):

`<div class="empty-state">
<b>No purchases yet.</b>
Your order history will appear here after checkout.
</div>`;

el.querySelectorAll('[data-track]').forEach(b=>
b.onclick=()=>showTracking(b.dataset.track))
}
}

function showTracking(id){
let o=orders.find(x=>x.id===id);

$('#account-tab-content').innerHTML=`
<div class="account-card">
<b>Order ${o.id}</b>
<span>${o.status} · Placed ${new Date(o.date).toLocaleDateString()}</span>
<p>
Thank you for shopping with X.L.N.C Gadgets.
This is a demo order, so delivery updates are illustrative only.
</p>
</div>

<div class="standard-list">

<div>
<span>01</span>
<p><b>Order received</b><small>Your order has been recorded.</small></p>
</div>

<div>
<span>02</span>
<p><b>Processing</b><small>Preparing your order for dispatch.</small></p>
</div>

<div>
<span>03</span>
<p><b>Out for delivery</b><small>Delivery status will be updated here.</small></p>
</div>

<div>
<span>04</span>
<p><b>Delivered</b><small>Order successfully delivered.</small></p>
</div>

</div>

<button class="quiet-link" id="back-orders">← Back to order history</button>
`;

$('#back-orders').onclick=()=>{
accountTab='orders';
showAccount();
document.querySelector('[data-tab="orders"]').click()
}
}

function checkout(){

if(!cart.length){
toast('Your bag is empty.');
return
}

if(!user){
closeAll();
showAuth('signup');
toast('Create an account before placing your demo order.');
return
}

let total=cart.reduce((s,x)=>s+x.price*x.qty,0);

$('#checkout-content').innerHTML=`
<div class="eyebrow">FINAL STEP</div>
<h2>Complete your order.</h2>

<p class="modal-intro">
Review your details. This demo checkout does not collect payment or send a real order to a store.
</p>

<form id="checkout-form">

<div class="field">
<label>Full name</label>
<input name="name" value="${user.name}" required>
</div>

<div class="field">
<label>Email address</label>
<input name="email" type="email" value="${user.email}" required>
</div>

<div class="field">
<label>Phone number</label>
<input name="phone" type="tel" required placeholder="e.g. 08012345678">
</div>

<div class="field">
<label>Delivery address</label>
<textarea name="address" rows="2" required placeholder="House number, street, area, city and state"></textarea>
</div>

<div class="checkout-summary">

${cart.map(x=>`
<div>
<span>${x.name} × ${x.qty}</span>
<b>${naira(x.price*x.qty)}</b>
</div>`).join('')}

<div class="total">
<span>Total</span>
<b>${naira(total)}</b>
</div>

</div>

<div class="account-card">
<b>Demo payment mode</b>
<span>No card details, bank transfer or real payment will be requested.</span>
</div>

<button class="btn btn-dark form-submit">Place demo order ↗</button>

</form>
`;

openModal('#checkout-modal');

$('#checkout-form').onsubmit=e=>{
e.preventDefault();

let d=Object.fromEntries(new FormData(e.target));

let order={
id:'XL'+Date.now().toString().slice(-7),
date:new Date().toISOString(),
email:user.email,
name:d.name,
phone:d.phone,
address:d.address,
items:cart.map(x=>({
id:x.id,
name:x.name,
price:x.price,
qty:x.qty,
image:x.image
})),
total,
status:'Order received'
};

orders.unshift(order);
user={...user,name:d.name};
cart=[];

persist();

$('#checkout-content').innerHTML=`
<div class="eyebrow">ORDER CONFIRMED</div>
<h2>Your order is recorded.</h2>

<p class="modal-intro">
Your demo order number is <b>${order.id}</b>.
No payment was taken and no physical order has been sent to a retailer.
</p>

<div class="account-card">
<b>${order.id}</b>
<span>${naira(order.total)} · ${order.items.length} product(s)</span>
</div>

<button class="btn btn-dark full" id="view-order">
View order tracking ↗
</button>
`;

$('#view-order').onclick=()=>{
closeAll();
accountTab='orders';
showAccount();
setTimeout(()=>showTracking(order.id),80)
}
}
}

$('#product-grid').addEventListener('click',e=>{

let add=e.target.closest('[data-add]');

if(add){
e.stopPropagation();
addToCart(Number(add.dataset.add));
return
}

let card=e.target.closest('[data-product]');

if(card)showProduct(Number(card.dataset.product))
});

$('#category-tabs').addEventListener('click',e=>{

let b=e.target.closest('[data-category]');

if(!b)return;

category=b.dataset.category;

document.querySelectorAll('[data-category]').forEach(x=>
x.classList.toggle('active',x===b));

renderProducts()
});

$('#sort-select').onchange=renderProducts;

$('#cart-open').onclick=openCart;

document.querySelectorAll('.account-open').forEach(b=>
b.onclick=()=>user?showAccount():showAuth());

document.querySelectorAll('[data-close]').forEach(b=>
b.onclick=closeAll);

$('#overlay').onclick=closeAll;

$('#checkout-btn').onclick=checkout;

$('#cart-items').addEventListener('click',e=>{

if(e.target.matches('[data-qty]')){

let item=cart.find(x=>x.id===Number(e.target.dataset.qty));

item.qty+=Number(e.target.dataset.change);

if(item.qty<1)
cart=cart.filter(x=>x.id!==item.id);

updateCart()
}

if(e.target.matches('[data-remove]')){
cart=cart.filter(x=>x.id!==Number(e.target.dataset.remove));
updateCart()
}

if(e.target.id==='continue-shopping')closeAll()
});

$('#newsletter-form').onsubmit=e=>{
e.preventDefault();
toast('Thank you. You are on the update list for this demo.');
e.target.reset()
};

$('#year').textContent=new Date().getFullYear();

$('#mobile-menu').onclick=()=>{

let nav=document.querySelector('.desktop-nav');

let open=nav.style.display==='flex';

nav.style.display=open?'none':'flex';
nav.style.position='absolute';
nav.style.top='68px';
nav.style.left='0';
nav.style.right='0';
nav.style.background='white';
nav.style.padding='20px';
nav.style.flexDirection='column';
nav.style.borderBottom='1px solid #e8ebee'
};

document.querySelectorAll('[data-filter-link]').forEach(a=>
a.onclick=()=>{
category=a.dataset.filterLink;

document.querySelectorAll('[data-category]').forEach(x=>
x.classList.toggle('active',x.dataset.category===category));

renderProducts()
});

$('.search-toggle').onclick=()=>{

let q=prompt('Search the X.L.N.C collection');

if(q){

let match=products.find(p=>
p.name.toLowerCase().includes(q.toLowerCase())||
p.category.toLowerCase().includes(q.toLowerCase()));

if(match)showProduct(match.id);
else toast('No matching product found.')
}
};

$('#view-all').onclick=()=>{
category='All';

document.querySelectorAll('[data-category]').forEach(x=>
x.classList.toggle('active',x.dataset.category==='All'));

renderProducts()
};

renderProducts();
updateCart();
