const books = [
  {id:1,title:"Build Better Habits",category:"Personal Growth",description:"A practical sample guide to small, steady improvements.",price:99,cover:"c1",coverText:"BUILD<br>BETTER<br>HABITS"},
  {id:2,title:"The Learning Path",category:"Education",description:"A sample study companion for curious lifelong learners.",price:79,cover:"c2",coverText:"THE<br>LEARNING<br>PATH"},
  {id:3,title:"Ideas Into Action",category:"Business",description:"Explore the basics of planning and developing an idea.",price:129,cover:"c3",coverText:"IDEAS<br>INTO<br>ACTION"}
];
let cart = [];
const grid = document.getElementById("ebookGrid");
const search = document.getElementById("searchInput");
const category = document.getElementById("categoryFilter");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");
document.getElementById("year").textContent = new Date().getFullYear();

function renderBooks(){
  const q = search.value.trim().toLowerCase();
  const filtered = books.filter(b => (category.value==="all" || b.category===category.value) && (b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)));
  grid.innerHTML = filtered.length ? filtered.map(b => `
    <article class="product-card">
      <div class="cover ${b.cover}"><span>${b.coverText}</span></div>
      <div class="product-info"><span class="tag">${b.category}</span><h3>${b.title}</h3><p>${b.description}</p>
        <div class="product-bottom"><span class="price">₹${b.price}</span><button class="add-button" data-add="${b.id}">Add to cart +</button></div>
      </div>
    </article>`).join("") : '<p class="no-results">No matching books found. Try another search.</p>';
  grid.querySelectorAll("[data-add]").forEach(btn => btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add))));
}
function addToCart(id){const item=books.find(b=>b.id===id);const existing=cart.find(x=>x.id===id);if(existing)existing.qty++;else cart.push({...item,qty:1});renderCart();showToast("Added to your cart");}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent="₹"+total;
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div><b>${x.title}</b><small>₹${x.price} × ${x.qty}</small></div><div><b>₹${x.price*x.qty}</b><br><button class="remove" data-remove="${x.id}">Remove</button></div></div>`).join(""):'<p class="empty-cart">Your cart is empty.</p>';
  document.querySelectorAll("[data-remove]").forEach(btn=>btn.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==Number(btn.dataset.remove));renderCart();}));
}
function openCart(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");overlay.hidden=false;}
function closeCart(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");overlay.hidden=true;}
function showToast(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800);}
search.addEventListener("input",renderBooks);category.addEventListener("change",renderBooks);
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>showToast("Demo store only — payment checkout is not connected."));
renderBooks();renderCart();
