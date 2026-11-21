
const API_KEY = '4623bb356cff2b0e6d52ce3b3f7c0318';

async function getWeather() {

    const city = document.getElementById('cityInput').value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    try {

        // Get city coordinates
        const geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find the location.");
        }

        const geoData = await geoResponse.json();

        if (geoData.length === 0) {
            throw new Error("Location not found.");
        }

        const { lat, lon } = geoData[0];

        // Get weather data
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather data.");
        }

        const data = await weatherResponse.json();

        // Display weather data
        document.getElementById('cityName').innerText = data.name;

        document.getElementById('temperature').innerText =
            `Temperature: ${Math.round(data.main.temp)} °C`;

        document.getElementById('condition').innerText =
            `Condition: ${data.weather[0].description}`;

        document.getElementById('humidity').innerText =
            `Humidity: ${data.main.humidity}%`;

        document.getElementById('windSpeed').innerText =
            `Wind Speed: ${data.wind.speed} m/s`;

        // Display weather icon
        document.getElementById('weatherIcon').src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }
    catch (error) {

        alert(error.message);

    }
}
