/* ---------------- PRODUCT DATA ---------------- */
const products = [
    {id:1, name:"Headphones", price:1999, img:"https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/AUGUST/21/8K9W92D2_65f2b3210bbb49d2bea9446ef8623b64.jpg"},
    {id:2, name:"Smart Watch", price:2999, img:"https://rukminim2.flixcart.com/image/480/640/xif0q/smartwatch/e/g/p/44-smart-watch-android-ios-spellcell-yes-original-imah7madpjhbfcry.jpeg?q=90"},
    {id:3, name:"Gaming Mouse", price:899, img:"https://images.meesho.com/images/products/388602283/94ceg_512.webp?width=512"},
    {id:4, name:"Keyboard", price:2499, img:"https://images-cdn.ubuy.co.in/63400c68afe02d2b0c7aeb85-mechanical-gaming-keyboard-87-keys-small.jpg"},
    {id:5, name:"Speaker", price:1499, img:"https://images.philips.com/is/image/philipsconsumer/53f913edc2674885ae71b0c400e6ec9e?wid=700&hei=700&$pnglarge$"},
    {id:6, name:"Laptop Bag", price:999, img:"https://www.fingers.co.in/secure/api/uploads/products/1747386406_1.png"}
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
let discount = 0;

/* ---------------- ROUTING ---------------- */
function navigate(page) {
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(page).classList.add("active");
}

/* ---------------- TOAST ---------------- */
function showToast(msg) {
    const box = document.getElementById("toastContainer");
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.remove(), 3000);
}

/* ---------------- FLY ANIMATION ---------------- */
function flyToCart(img) {
    const copy = img.cloneNode(true);
    copy.classList.add("fly-img");
    document.body.appendChild(copy);

    const rect = img.getBoundingClientRect();
    copy.style.left = rect.left + "px";
    copy.style.top = rect.top + "px";

    const cartIcon = document.querySelector("nav a:nth-child(2)").getBoundingClientRect();

    setTimeout(() => {
        copy.style.left = cartIcon.left + "px";
        copy.style.top = cartIcon.top + "px";
        copy.style.opacity = "0";
    }, 20);

    setTimeout(() => copy.remove(), 1000);
}

/* ---------------- WISHLIST ---------------- */
function toggleWishlist(id, heart) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(x => x !== id);
        heart.classList.remove("liked");
        showToast("Removed from wishlist");
    } else {
        wishlist.push(id);
        heart.classList.add("liked");
        showToast("Added to wishlist");
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

/* ---------------- RENDER PRODUCTS ---------------- */
function renderProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    let search = document.getElementById("searchInput").value.toLowerCase();

    products.filter(p => p.name.toLowerCase().includes(search))
    .forEach(p => {

        const card = document.createElement("div");
        card.className = "product glass";

        let liked = wishlist.includes(p.id) ? "liked" : "";

        card.innerHTML = `
            <div class="heart ${liked}" onclick="toggleWishlist(${p.id}, this)">❤</div>
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹ ${p.price}</p>
            <button onclick='addToCart(${p.id}, this)'>Add to Cart</button>
        `;

        list.appendChild(card);
    });
}

/* ---------------- CART FUNCTIONS ---------------- */
function addToCart(id, btn) {
    const p = products.find(x => x.id === id);
    let item = cart.find(c => c.id === id);

    flyToCart(btn.parentElement.querySelector("img"));

    if (item) item.qty++;
    else cart.push({...p, qty: 1});

    showToast("Added to cart!");
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
    const box = document.getElementById("cartItems");
    box.innerHTML = "";

    cart.forEach(item => {
        const c = document.createElement("div");
        c.className = "cart-item glass";

        c.innerHTML = `
            <span>${item.name} (x${item.qty})</span>
            <span>
                <button onclick="changeQty(${item.id},-1)">-</button>
                <button onclick="changeQty(${item.id},1)">+</button>
                <span style="color:red;cursor:pointer" onclick="removeFromCart(${item.id})">✖</span>
            </span>
        `;
        box.appendChild(c);
    });

    updateTotals();
}

function changeQty(id, amt) {
    let item = cart.find(c => c.id === id);
    item.qty += amt;
    if (item.qty <= 0) removeFromCart(id);
    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    renderCart();
    showToast("Removed from cart");
}

/* ---------------- TOTALS + COUPON ---------------- */
function updateTotals() {
    let total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let disc = Math.round(total * (discount/100));
    document.getElementById("discountAmount").innerHTML = disc;
    document.getElementById("grandTotal").innerHTML = total - disc;
}

const coupons = {
    "SAVE10": 10,
    "BIG20": 20,
    "MEGA50": 50
};

function applyCoupon() {
    let code = document.getElementById("couponInput").value.toUpperCase();
    if (coupons[code]) {
        discount = coupons[code];
        showToast(`Coupon Applied: ${discount}%`);
    } else {
        discount = 0;
        showToast("Invalid Coupon");
    }
    renderCart();
}

/* ---------------- CHECKOUT ---------------- */
function proceedCheckout() {
    if (cart.length === 0) return showToast("Cart is empty!");
    cart = [];
    saveCart();
    navigate("checkout");
}

/* ---------------- THEME SWITCH ---------------- */
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

/* ---------------- INITIAL LOAD ---------------- */
document.getElementById("searchInput").addEventListener("input", renderProducts);

renderProducts();
renderCart();
