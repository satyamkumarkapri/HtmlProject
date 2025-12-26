/* --------------------
   OOP CLASSES
-------------------- */
class Product {
    constructor(id, title, price, genre, description, image) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.genre = genre;
        this.description = description;
        this.image = image;
    }
}

class FeaturedProduct extends Product {
    constructor(id, title, price, genre, description, image) {
        super(id, title, price, genre, description, image);
        this.badge = "★ Featured";
    }
}

/* --------------------
   PRODUCT LIST
-------------------- */
const products = [
    new FeaturedProduct(1, "The Alchemist", 499, "fiction", "A magical journey.", "https://m.media-amazon.com/images/M/MV5BNzdiYzU3NWYtOGM2ZC00ZTYyLThiMDgtN2M2NGNjZGJlMmEwXkEyXkFqcGc@._V1_.jpg"),
    new Product(2, "Atomic Habits", 399, "self-help", "Improve your habits.", "https://m.media-amazon.com/images/I/41Wkr448KSL._AC_UF1000,1000_QL80_.jpg"),
    new Product(3, "Harry Potter", 699, "fantasy", "Wizard adventure.", "https://www.universalorlando.com/webdata/k2/en/us/files/Images/gds/uor-wwohp-logo-3-kids-clouds-key-art-hero-b.jpg"),
    new Product(4, "Sapiens", 899, "history", "History of humankind.", "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1703329310i/23692271.jpg"),
    new Product(5, "1984", 299, "fiction", "Dystopian world.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAes6WBZTP7B7-tSnT6A6V7KKQIHY0yAFkgA&s"),
    new Product(6, "Dune", 599, "sci-fi", "Epic sci-fi saga.", "https://cdn8.openculture.com/2020/12/16000433/duneillustrated-scaled.jpeg"),
    new Product(7, "Think Again", 350, "self-help", "Rethink your beliefs.", "https://m.media-amazon.com/images/I/71Igxu7V6mL.jpg"),
    new Product(8, "The Hobbit", 560, "fantasy", "Adventure to the mountain.", "https://www.thoughtco.com/thmb/8ioUx2MObPyOISPCi4Ej_vY-by0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ScreenShot2019-03-06at2.19.49PM-5c8049af46e0fb00011bf42b.jpg"),
    new Product(9, "Rich Dad Poor Dad", 299, "self-help", "Finance wisdom.", "https://brlibrary.unipune.ac.in/wp-content/uploads/2025/01/rich-dad-poor-dad.png"),
    new Product(10, "Brief Answers", 499, "sci-fi", "Universe questions.", "https://m.media-amazon.com/images/I/81p7FfEdFAL._AC_UF1000,1000_QL80_.jpg"),
    new Product(11, "Inferno", 450, "fiction", "Dan Brown thriller.", "https://m.media-amazon.com/images/I/71y4X5150dL.jpg"),
    new Product(12, "The Witcher", 550, "fantasy", "Monster hunter story.", "https://m.media-amazon.com/images/I/71XLDEW-FtL._AC_UF1000,1000_QL80_.jpg"),
];

/* --------------------
    GLOBAL STATE
-------------------- */
let cart = [];
let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
let currentPage = 1;
const itemsPerPage = 6;
let modalProductId = null;

/* --------------------
   RENDER PRODUCTS
-------------------- */
function renderProducts() {
    let list = [...products];

    // SEARCH
    const search = document.getElementById("searchInput").value.toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(search));

    // GENRE FILTER
    const genre = document.getElementById("genreFilter").value;
    if (genre !== "all") list = list.filter(p => p.genre === genre);

    // PRICE SLIDER
    const maxPrice = Number(document.getElementById("priceSlider").value || 2000);
    list = list.filter(p => p.price <= maxPrice);

    // SORT
    const sort = document.getElementById("sortSelect").value;
    if (sort === "az") list.sort((a,b)=>a.title.localeCompare(b.title));
    if (sort === "price-low") list.sort((a,b)=>a.price-b.price);

    // PAGINATION
    const start = (currentPage - 1) * itemsPerPage;
    const paginated = list.slice(start, start + itemsPerPage);

    // RENDER GRID
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    paginated.forEach(p => {
        const div = document.createElement("div");
        div.className = "card glass";

        div.innerHTML = `
            ${p.badge ? `<div class="badge">${p.badge}</div>` : ""}
            <img src="${p.image}" onclick="openProductModal(${p.id})">
            <h3>${p.title}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <div class="wishlist ${wishlist.includes(p.id) ? "active" : ""}" onclick="toggleWishlist(${p.id})">❤️</div>
        `;

        grid.appendChild(div);
    });

    document.getElementById("pageIndicator").textContent = `Page ${currentPage}`;
}

/* --------------------
   PAGINATION
-------------------- */
function nextPage() {
    currentPage++;
    renderProducts();
}

function prevPage() {
    if (currentPage > 1) currentPage--;
    renderProducts();
}

/* --------------------
   PRODUCT MODAL
-------------------- */
function openProductModal(id) {
    const p = products.find(x => x.id === id);
    modalProductId = id;

    document.getElementById("modalImg").src = p.image;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalPrice").textContent = p.price;

    document.getElementById("productModal").classList.remove("hidden");
}

function closeProductModal() {
    document.getElementById("productModal").classList.add("hidden");
}

/* --------------------
   ADD TO CART
-------------------- */
function addToCart(id) {
    const item = cart.find(c => c.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });

    updateCartBadge();
    renderCart();
}

/* --------------------
   REAL-TIME CART EDITING
-------------------- */
function renderCart() {
    const box = document.getElementById("cartItems");
    box.innerHTML = "";

    cart.forEach(item => {
        const prod = products.find(p => p.id === item.id);
        box.innerHTML += `
            <div class="cart-item">
                <span>${prod.title}</span>
                <div>
                    <button onclick="changeQty(${item.id},-1)">-</button>
                    ${item.qty}
                    <button onclick="changeQty(${item.id},1)">+</button>
                </div>
            </div>
        `;
    });
}

function changeQty(id, amt) {
    const item = cart.find(c => c.id === id);
    item.qty += amt;

    if (item.qty <= 0)
        cart = cart.filter(c => c.id !== id);

    updateCartBadge();
    renderCart();
}

function updateCartBadge() {
    document.getElementById("cartCount").textContent =
        cart.reduce((s, i) => s + i.qty, 0);
}

/* --------------------
   CART MODAL
-------------------- */
function openCartModal() {
    document.getElementById("cartModal").classList.remove("hidden");
}
function closeCartModal() {
    document.getElementById("cartModal").classList.add("hidden");
}

/* --------------------
   WISHLIST
-------------------- */
function toggleWishlist(id) {
    if (wishlist.includes(id))
        wishlist = wishlist.filter(x => x !== id);
    else
        wishlist.push(id);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderProducts();
}

/* --------------------
   THEME
-------------------- */
function changeTheme(theme) {
    document.body.className = theme;
}

/* --------------------
   EVENT LISTENERS
-------------------- */
document.getElementById("searchInput").addEventListener("input", renderProducts);
document.getElementById("genreFilter").addEventListener("change", renderProducts);
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("priceSlider").addEventListener("input", () => {
    document.getElementById("priceValue").textContent =
        document.getElementById("priceSlider").value;
    renderProducts();
});

/* INITIAL LOAD */
document.getElementById("priceSlider").value = 2000;
renderProducts();
