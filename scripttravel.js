// THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "🌙";
} else {
  themeToggle.textContent = "☀️";
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  } else {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  }
});

// CITY SHOW/HIDE
function showCity(cityId) {
  document.querySelectorAll('.city-section').forEach(sec => sec.style.display = 'none');
  document.getElementById(cityId).style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function hideCity(cityId) {
  document.getElementById(cityId).style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// SEARCH BAR
function searchCity() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  document.querySelectorAll('.city-card').forEach(card => {
    const title = card.querySelector('h3').innerText.toLowerCase();
    card.style.display = title.includes(input) ? 'block' : 'none';
  });
}

// WEATHER LOADER
const API_KEY = "YOUR_API_KEY_HERE"; 
const cityMapping = {
  agra: "Agra", kolkata: "Kolkata", delhi: "Delhi", mumbai: "Mumbai",
  jaipur: "Jaipur", bangalore: "Bengaluru", chennai: "Chennai", goa: "Goa", hyderabad: "Hyderabad"
};

function loadWeather(cityId) {
  const cityName = cityMapping[cityId];
  if (!cityName) return;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
  fetch(url)
    .then(res => res.json())
    .then(data => displayWeather(cityId, data))
    .catch(() => {
      document.getElementById(`weather-${cityId}`).innerHTML = "<p>Unable to load weather data.</p>";
    });
}
function displayWeather(cityId, data) {
  if (!data || !data.main) return;
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;
  const humidity = data.main.humidity;
  const wind = data.wind.speed;
  document.getElementById(`weather-${cityId}`).innerHTML = `
    <h3>Live Weather</h3>
    <p><strong>Temperature:</strong> ${temp}°C</p>
    <p><strong>Condition:</strong> ${desc}</p>
    <p><strong>Humidity:</strong> ${humidity}%</p>
    <p><strong>Wind:</strong> ${wind} m/s</p>
  `;
}

// Trigger weather when card clicked
document.querySelectorAll('.city-card').forEach(card => {
  card.addEventListener('click', () => {
    const cityId = card.querySelector('h3').innerText.toLowerCase();
    setTimeout(() => loadWeather(cityId), 300);
  });
});
