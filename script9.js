// Elements
const destBox = document.getElementById("destinations");
const bookmarkList = document.getElementById("bookmarkList");
const searchInput = document.getElementById("searchInput");
const darkToggle = document.getElementById("darkToggle");
const tripInput = document.getElementById("tripInput");
const tripList = document.getElementById("tripList");
const countrySelect = document.getElementById("countrySelect");
const weatherBox = document.getElementById("weatherBox");
const flightResult = document.getElementById("flightResult");

let page = 1;
let bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

// *************************
// INITIALIZE LEAFLET MAP
// *************************
const map = L.map('map').setView([20, 80], 4);  
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// *************************
// LOAD COUNTRIES IN DROPDOWN
// *************************
async function loadCountries() {
    const res = await fetch("https://restcountries.com/v3.1/all");
    const data = await res.json();

    data.forEach(c => {
        let opt = document.createElement("option");
        opt.value = c.name.common;
        opt.textContent = c.name.common;
        countrySelect.appendChild(opt);
    });
}
loadCountries();

// *************************
// WEATHER API + MAP ZOOM
// *************************
countrySelect.addEventListener("change", async () => {
    let country = countrySelect.value;
    if (country === "all") return weatherBox.innerHTML = "";

    weatherBox.innerHTML = "Loading weather...";

    try {
        let geo = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${country}`
        ).then(r => r.json());

        if (!geo.results) return weatherBox.innerHTML = "Not found";

        const { latitude, longitude } = geo.results[0];

        let weather = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        ).then(r => r.json());

        weatherBox.innerHTML = `
            <h3>${country} Weather</h3>
            <p>Temperature: ${weather.current_weather.temperature}°C</p>
        `;

        map.setView([latitude, longitude], 6);
        L.marker([latitude, longitude]).addTo(map);

    } catch {
        weatherBox.innerHTML = "Unable to load weather";
    }
});

// *************************
// FETCH DESTINATIONS
// *************************
async function fetchDestinations() {
    const res = await fetch(`https://dummyjson.com/products?limit=6&skip=${(page - 1) * 6}`);
    const data = await res.json();
    return data.products;
}

// *************************
// RENDER DESTINATIONS
// *************************
function renderDestinations(list) {
    list.forEach(place => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${place.thumbnail}">
            <h3>${place.title}</h3>
            <p>${place.description}</p>
            <button onclick="addBookmark('${place.title}')">⭐ Save</button>
        `;

        destBox.appendChild(card);
    });
}

// *************************
// BOOKMARKS
// *************************
function addBookmark(name) {
    bookmarks.push(name);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    loadBookmarks();
}

function loadBookmarks() {
    bookmarkList.innerHTML = "";
    bookmarks.forEach(b => {
        let li = document.createElement("li");
        li.textContent = b;
        bookmarkList.appendChild(li);
    });
}
loadBookmarks();

// *************************
// LOAD MORE BUTTON
// *************************
document.getElementById("loadMoreBtn").addEventListener("click", async () => {
    page++;
    let data = await fetchDestinations();
    renderDestinations(data);
});

// *************************
// SEARCH WORKING
// *************************
searchInput.addEventListener("input", () => {
    let term = searchInput.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let title = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = title.includes(term) ? "block" : "none";
    });
});

// *************************
// TRIP PLANNER
// *************************
document.getElementById("addTripBtn").addEventListener("click", () => {
    if (tripInput.value.trim() === "") return;

    let li = document.createElement("li");
    li.innerHTML = `${tripInput.value} <span class="delete-trip">🗑</span>`;
    tripList.appendChild(li);

    li.querySelector(".delete-trip").addEventListener("click", () => li.remove());

    tripInput.value = "";
});

// *************************
// FLIGHT PRICE CHECKER
// *************************
document.getElementById("checkFlightBtn").addEventListener("click", () => {
    let from = document.getElementById("fromCity").value;
    let to = document.getElementById("toCity").value;

    if (!from || !to) return alert("Enter both cities!");

    let price = Math.floor(5000 + Math.random() * 20000);

    flightResult.innerHTML = `
        <h3>Flight Price</h3>
        <p>${from} ➝ ${to}</p>
        <p><strong>₹${price}</strong></p>
    `;
});

// *************************
// DARK MODE WORKING
// *************************
darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// *************************
// FIRST LOAD
// *************************
(async () => {
    let data = await fetchDestinations();
    renderDestinations(data);
})();
