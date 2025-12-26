export function showWeather(data) {
    const html = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Temperature: <b>${data.main.temp}°C</b></p>
        <p>💧 Humidity: <b>${data.main.humidity}%</b></p>
        <p>🌤 Weather: <b>${data.weather[0].description}</b></p>
    `;
    document.getElementById("weatherResult").innerHTML = html;
}

export function showError(message) {
    document.getElementById("weatherResult").innerHTML =
        `<p style="color:#ff6b6b">${message}</p>`;
}
