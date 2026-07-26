const url = "https://api.openweathermap.org/data/2.5/weather";
const apiKey = "be6a27af8a8c06e17a13f0e6d185f41f";

const cityInput = document.getElementById("city");
const submit = document.getElementById("submit");

const welcomePage = document.getElementById("welcomePage");
const weatherPage = document.getElementById("weatherPage");
const errorPage = document.getElementById("errorPage");

const startBtn = document.getElementById("startBtn");
const homeBtn = document.getElementById("homeBtn");

// Get Start Button
startBtn.addEventListener("click", () => {
    welcomePage.style.display = "none";
    weatherPage.style.display = "block";
    errorPage.style.display = "none";
});

// Go Home Button
homeBtn.addEventListener("click", () => {
    errorPage.style.display = "none";
    weatherPage.style.display = "none";
    welcomePage.style.display = "block";
});

// Weather Function
async function getWeatherData(city) {

    try {

        let finalUrl = `${url}?q=${city}&appid=${apiKey}`;
        let response = await fetch(finalUrl);
        let weatherData = await response.json();

        console.log(weatherData);

        // Invalid City
        if (weatherData.cod == "404") {

            weatherPage.style.display = "none";
            errorPage.style.display = "block";
            return;
        }

        // Valid City
        errorPage.style.display = "none";
        weatherPage.style.display = "block";

        document.getElementById("temp").innerHTML =
            Math.round(weatherData.main.temp - 273.15) + "℃";

        document.getElementById("temp_min").innerHTML =
            Math.round(weatherData.main.temp_min - 273.15) + "℃";

        document.getElementById("temp_max").innerHTML =
            Math.round(weatherData.main.temp_max - 273.15) + "℃";

        document.getElementById("name").innerHTML =
            weatherData.name;

        document.getElementById("feels_like").innerHTML =
            Math.round(weatherData.main.feels_like - 273.15) + "℃";

        document.getElementById("humidity").innerHTML =
            weatherData.main.humidity + "%";

        document.getElementById("pressure").innerHTML =
            weatherData.main.pressure + " mb";

        document.getElementById("main").innerHTML =
            weatherData.weather[0].main;

        document.getElementById("speed").innerHTML =
            weatherData.wind.speed + " m/s";

        document.getElementById("deg").innerHTML =
            weatherData.wind.deg + "°";

    } catch (error) {

        weatherPage.style.display = "none";
        errorPage.style.display = "block";

        console.log(error);
    }
}

// Search Button
submit.addEventListener("click", function (e) {

    e.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeatherData(city);

});