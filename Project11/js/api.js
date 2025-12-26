const API_KEY = "6a255d41a008f6723dad251ba3552ab5";

export async function fetchWeather(city) {
    try {
        const url = 
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
}
