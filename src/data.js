const API_KEY = "NWNB29DXSFGEDL69F626QQRKZ";

async function getRawData(placeName, unit = "metric") {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${placeName}?unitGroup=${unit}&key=${API_KEY}&contentType=json`);
        const data = await response.json();

        const temperature = data.currentConditions.temp;
        const weatherCondition = data.currentConditions.conditions;
        const feelsLike = data.currentConditions.feelslike;
        const location = data.resolvedAddress;

        return { temperature, weatherCondition, feelsLike, location };
    } catch (err) {
        console.log(err);
    }
}

export async function getWeatherData(placeName, unit) {
    const weather = await getRawData(placeName, unit);
    return weather;
}