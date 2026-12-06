const form = document.querySelector("form");
const toggle = document.querySelector("#temperature-unit-toggle");
const locationInput = document.querySelector("#location");

let currentUnit = "metric";
let temperatureSymbol = "°C";
let lastPlaceName = "";

function setupToggleButton(getWeatherData) {
    toggle.addEventListener("click", async () => {
        currentUnit = currentUnit === "metric" ? "us" : "metric";
        temperatureSymbol = temperatureSymbol === "°C" ? "°F" : "°C";

        if (!lastPlaceName) return;

        try {
            const weather = await getWeatherData(lastPlaceName, currentUnit);
            renderWeather(weather);
        } catch (error) {
            console.error("Failed to fetch weather:", error);
        }
    });
}

export function setupFormHandler(getWeatherData) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const placeName = locationInput.value.trim();

        if (!placeName) {
            return;
        }
        try {
            const weather = await getWeatherData(placeName, currentUnit);
            lastPlaceName = placeName;
            renderWeather(weather);
            form.reset();
        } catch (error) {
            console.error("Failed to fetch weather:", error);
        }
    });
    setupToggleButton(getWeatherData);
}

function renderWeather(weather) {
    const main = document.querySelector("main");
    let container = main.querySelector(".weather-card");

    if (!container) {
        container = document.createElement("div");
        container.classList.add("weather-card");

        const locationName = document.createElement("h1");
        locationName.classList.add("location-name");
        locationName.innerText = weather.location;

        const temperature = document.createElement("p");
        temperature.classList.add("temperature");

        const feelsLike = document.createElement("p");
        feelsLike.classList.add("feels-like");

        const condition = document.createElement("p");
        condition.classList.add("condition");

        container.append(locationName, temperature, feelsLike, condition);

        main.append(container);
    }

    container.querySelector(".location-name").textContent = weather.location.toUpperCase();
    container.querySelector(".temperature").textContent = `Temperature: ${temperatureSymbol} ${weather.temperature}`;
    container.querySelector(".feels-like").textContent = `Feels Like: ${temperatureSymbol} ${weather.feelsLike}`;
    container.querySelector(".condition").textContent = "Condition: " + weather.weatherCondition;
}