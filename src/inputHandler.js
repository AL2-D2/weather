const form = document.querySelector("form");
const locationInput = document.querySelector("#location");

export function setupFormHandler(getWeatherData) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const placeName = locationInput.value.trim();

        if (!placeName) {
            return;
        }
        try {
            const weather = await getWeatherData(placeName);
            renderWeather(weather);
            form.reset();
        } catch (error) {
            console.error("Failed to fetch weather:", error);
        }
    })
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
    container.querySelector(".temperature").textContent = "Temperature: " + weather.temperature;
    container.querySelector(".feels-like").textContent = "Feels Like: " + weather.feelsLike;
    container.querySelector(".condition").textContent = "Condition: " + weather.weatherCondition;
}