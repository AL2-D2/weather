import "./style.css";
import { getWeatherData } from "./data.js";

const weather = await getWeatherData("united states");
console.log(weather);