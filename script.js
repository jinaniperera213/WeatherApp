const API_KEY = '902b753e890e2c6c440fa4d0a055aec5';

const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const feelsLikeDetail = document.getElementById("feelsLikeDetail");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const currentDate = document.getElementById("currentDate");

const hourlyForecast = document.getElementById("hourlyForecast");
const dailyForecast = document.getElementById("dailyForecast");

const weatherEmoji = document.getElementById("weatherEmoji");

function displayDate() {
    const today = new Date();

    const options = {
        weekday:"long",
        year:"numeric",
        month: "long",
        day : "numeric"
    };
    currentDate.textContent = today.toLocaleDateString("en-US", options);
}
displayDate();

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

async function getWeather(city) {
    try {
        const respone = await fetch (`${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);

        if(!respone.ok) {
            throw new Error("City not found!");
        }
        const data = await respone.json();
        displayWeather(data);
    }catch (error){
        alert(error.message);
    }   
}

function displayWeather(data){
    cityName.textContent = data.name;
    countryName.textContent = data.sys.country;

    temperature.textContent = Math.round(data.main.temp) +  "°C";

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    feelsLike.textContent = Math.round(data.main.feels_like) + "°C";
    feelsLikeDetail.textContent = Math.round(data.main.feels_like) + "°C";

    humidity.textContent = data.main.humidity + "%";
    pressure.textContent = data.main.pressure + " hPa";
    windSpeed.textContent = data.wind.speed + " m/s";
    
    const timezone = data.timezone;

    sunrise.textContent = formatTime(data.sys.sunrise, timezone);
    sunset.textContent = formatTime(data.sys.sunset, timezone);

    changeWeatherTheme(data);
    changeWeatherEmoji(data);
    getForecast(data.name);
}

function formatTime(timestamp, timezone) {

    const date = new Date((timestamp + timezone) * 1000);

    return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC"
    });
}

searchBtn.addEventListener("click", function() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keydown",function(event) {
     if (event.key === "Enter"){
        searchBtn.click();
    }
});

function getCurrentLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                getWeatherByLocation(latitude,longitude);
            },
            function(error) {
                alert("Unable to get your loction. Please allow loction access.");
            }
        );
    }else {
        alert("Gelocation is not supported by your browser.")
    }
}

 async function getWeatherByLocation(latitude,longitude){
    try {
       const response = await fetch(
            `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
            throw new Error("Unable to get weather data!");
        }

        const data = await response.json();
        displayWeather(data);     

    } catch (error) {
        alert(error.message);
    }
}
locationBtn.addEventListener("click", function() {
    getCurrentLocation();
});

function changeWeatherTheme(data){
    const weather = data.weather[0].main;
    const icon = data.weather[0].icon;

    const body = document.body;

     body.classList.remove(
        "default-theme",
        "sunny-theme",
        "rainy-theme",
        "cloudy-theme",
        "thunderstorm-theme",
        "snow-theme",
        "night-theme"
    );

    if(icon.endsWith("n")){
        body.classList.add("night-theme");
    }else if (weather === "Clear"){
        body.classList.add("sunny-theme");
    }else if (weather === "Rain" || weather === "Drizzle"){
        body.classList.add("rainy-theme");
    }else if (weather === "Clouds" || weather === "Mist" || weather === "Fog" || weather === "Haze"){
        body.classList.add("cloudy-theme");
    }else if (weather === "Thunderstorm"){
        body.classList.add("thunderstorm-theme");
    }else if (weather === "Snow"){
        body.classList.add("snow-theme");
    }else {
        body.classList.add("default-theme");
    }
}
async function getForecast(city) {
    try {
        const response = await fetch(
            `${FORECAST_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
            throw new Error("Unable to get forecast data!");
        }
        const data = await response.json();
        displayHourlyForecast(data);
        displayDailyForecast(data);
    } catch (error) {
        console.error(error.message);
    }
}

function  displayHourlyForecast(data){
    hourlyForecast.innerHTML = "";
    const hourlyData = data.list.slice(0,8);

    hourlyData.forEach(item => {
        const time = new Date(item.dt * 1000);
        const hour = time.toLocaleDateString("en-US",{
            hour:"numeric",
            hour12: true
        });

        const temp = Math.round(item.main.temp);
        const icon = item.weather[0].icon;
        const condition = item.weather[0].main;

        let emoji = "🌤️";

        if(icon.endsWith("n")){
            emoji = "🌙";
        }else if (condition === "Clear"){
            emoji = "☀️";
        }else if (condition === "Clouds"){
            emoji = "☁️";
        }else if (condition === "Drizzle"){
            emoji = "🌦️"
        }else if (condition === "Thunderstorm"){
            emoji ="⛈️";
        } else if (condition === "Snow") {
            emoji = "❄️";
        }else if (["Mist", "Fog", "Haze"].includes(condition)) {
            emoji = "🌫️";
        }
        const card = document.createElement("div");

        card.classList.add("hourly-card");
        card.innerHTML = `
            <p>${hour}</p>
            <div class="hourly-emoji">${emoji}</div>
            <h3>${temp}°C</h3>
        `;

        hourlyForecast.appendChild(card);

    });
}

// Display 5 Days Forecast

function displayDailyForecast(data) {

    dailyForecast.innerHTML = "";

    const dailyData = {};

    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toLocaleDateString("en-US", {
            weekday: "long"
        });

        if (!dailyData[day]) {
            dailyData[day] = [];
        }

        dailyData[day].push(item);

    });

    const days = Object.values(dailyData).slice(0, 5);
    days.forEach(dayData => {
        const item = dayData[Math.floor(dayData.length / 2)];
        const date = new Date(item.dt * 1000);
        const day = date.toLocaleDateString("en-US", {
            weekday: "long"
        });

        const temp = Math.round(item.main.temp);
        const condition = item.weather[0].main;
        const icon = item.weather[0].icon;
        let emoji = "🌤️";

        if (icon.endsWith("n")) {
            emoji = "🌙";
        } else if (condition === "Clear") {
            emoji = "☀️";
        }else if (condition === "Clouds") {
            emoji = "☁️";
        }else if (condition === "Rain") {
            emoji = "🌧️";
        }else if (condition === "Drizzle") {
            emoji = "🌦️";
        }else if (condition === "Thunderstorm") {
            emoji = "⛈️";
        }else if (condition === "Snow") {
            emoji = "❄️";
        }else if (["Mist", "Fog", "Haze"].includes(condition)) {
            emoji = "🌫️";
        }

        const card = document.createElement("div");
        card.classList.add("daily-card");

        card.innerHTML = `
            <p>${day}</p>
            <span class="daily-emoji">${emoji}</span>
            <p>${condition}</p>
            <h3>${temp}°C</h3>
        `;

        dailyForecast.appendChild(card);
    });
}
