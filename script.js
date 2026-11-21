const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');

searchButton.addEventListener('click',function()  {
    const city = cityInput.value;
    console.log("Searching for weather in:", city);

});