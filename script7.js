// --------------------- Book Data ----------------------
const books = [
    { title: "Atomic Habits", category: "Business", img: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg" },
    { title: "The Alchemist", category: "Fiction", img: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg" },
    { title: "Elon Musk Biography", category: "Biography", img: "https://m.media-amazon.com/images/I/81oZxfgfH-L.jpg" },
    { title: "Rich Dad Poor Dad", category: "Business", img: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg" },
    { title: "Harry Potter", category: "Fiction", img: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg" },
    { title: "The Martian", category: "Sci-Fi", img: "https://m.media-amazon.com/images/I/91wYB1SYxDL.jpg" },
    { title: "Dune", category: "Sci-Fi", img: "https://m.media-amazon.com/images/I/71E9fcmVknL.jpg" },
    { title: "Steve Jobs", category: "Biography", img: "https://m.media-amazon.com/images/I/81VStYnDGrL.jpg" }
];

// --------------------- Variables ----------------------
let cart = [];
let wishlist = [];

let currentPage = 1;
const booksPerPage = 4;

// --------------------- Load Books ----------------------
function loadBooks() {
    let list = document.getElementById("bookList");
    list.innerHTML = "";

    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("categoryFilter").value;

    let filteredBooks = books.filter(b =>
        b.title.toLowerCase().includes(search) &&
        (filter === "All" || filter === b.category)
    );

    // Pagination
    let start = (currentPage - 1) * booksPerPage;
    let end = start + booksPerPage;
    let paginatedBooks = filteredBooks.slice(start, end);

    paginatedBooks.forEach((book, index) => {
        list.innerHTML += `
            <div class="col-md-3 mb-4">
                <div class="glass-card p-3">
                    <img src="${book.img}" class="book-img" onclick="showDetails('${book.title}','${book.img}','${book.category}')">

                    <h5 class="mt-2">${book.title}</h5>
                    <p class="text-info">${book.category}</p>

                    <button class="btn btn-outline-info w-100 mb-2" onclick="addToCart('${book.title}')">
                        Add to Cart
                    </button>

                    <button class="btn btn-outline-warning w-100" onclick="addToWishlist('${book.title}')">
                        ❤️ Add to Wishlist
                    </button>
                </div>
            </div>
        `;
    });

    document.getElementById("pageInfo").innerText =
        `Page ${currentPage} of ${Math.ceil(filteredBooks.length / booksPerPage)}`;
}

// --------------------- Cart Functions ----------------------
function addToCart(title) {
    cart.push(title);
    updateCart();
}
function updateCart() {
    const list = document.getElementById("cartList");
    list.innerHTML = "";
    cart.forEach((item, i) => {
        list.innerHTML += `
        <li class="list-group-item d-flex justify-content-between">
            ${item}
            <button class="btn btn-danger btn-sm" onclick="removeCart(${i})">Remove</button>
        </li>`;
    });
}
function removeCart(i) {
    cart.splice(i, 1);
    updateCart();
}

// --------------------- Wishlist ----------------------
function addToWishlist(title) {
    if (!wishlist.includes(title)) wishlist.push(title);
    updateWishlist();
}
function updateWishlist() {
    const list = document.getElementById("wishlistList");
    list.innerHTML = "";
    wishlist.forEach((item, i) => {
        list.innerHTML += `
        <li class="list-group-item d-flex justify-content-between">
            ${item}
            <button class="btn btn-danger btn-sm" onclick="removeWishlist(${i})">Remove</button>
        </li>`;
    });
}
function removeWishlist(i) {
    wishlist.splice(i, 1);
    updateWishlist();
}

// --------------------- Modal ----------------------
function showDetails(title, img, category) {
    document.getElementById("modalTitle").innerHTML = title;
    document.getElementById("modalImg").src = img;
    document.getElementById("modalCategory").innerHTML = "Category: " + category;

    new bootstrap.Modal(document.getElementById("bookModal")).show();
}

// --------------------- Theme Toggle ----------------------
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

// --------------------- Pagination Buttons ----------------------
document.getElementById("nextPage").addEventListener("click", () => {
    currentPage++;
    loadBooks();
});
document.getElementById("prevPage").addEventListener("click", () => {
    if (currentPage > 1) currentPage--;
    loadBooks();
});

// --------------------- Init ----------------------
document.getElementById("searchInput").addEventListener("keyup", loadBooks);
document.getElementById("categoryFilter").addEventListener("change", loadBooks);

loadBooks();
