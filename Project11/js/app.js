import { fetchWeather } from "./api.js";
import { showWeather, showError } from "./ui.js";
import { registerSearch } from "./events.js";

async function getWeather() {
    const city = document.getElementById("locationInput").value.trim();

    if (city === "") {
        showError("Please enter a city name!");
        return;
    }

    try {
        const data = await fetchWeather(city);
        showWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

registerSearch(getWeather);
