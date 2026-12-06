import "./style.css";
import "./toggle.css"
import { setupFormHandler } from "./inputHandler.js";
import { getWeatherData } from "./data.js";

setupFormHandler(getWeatherData);