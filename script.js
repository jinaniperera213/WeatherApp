const API_KEY = '4623bb356cff2b0e6d52ce3b3f7c0318';

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const loctionBtn = document.getElementById("loctionBtn");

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
const dailyForecast = document.getElementById("dailyForescast");

function displayDate() {
    const today = new Date();

    const options = {
        weekday:"long",
        year:"numeric",
        month: "long",
        day : "numeric"
    };

    currentDate.textContent = today.toDateString("en-US",options);
}
displayDate();





