import "./style.css";
import { setupFormHandler } from "./inputHandler.js";
import { getWeatherData } from "./data.js";

setupFormHandler(getWeatherData);