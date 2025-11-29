 import SearchBox from "./SearchBox"
 import InfoBox from "./InfoBox"
import { useState } from "react"
 export default function WeatherApp() {
    let [weather , setWeather] = useState({
         city : "karachi",
    feelsLike: 25.86,
    huminditly: 10,

    temperature: 26.99,

    temperature_min: 26.99,
    weather: "Clear",
    });
    
    let updateWeather = (newinfo) => {
        setWeather(newinfo);
    }

    return(<div className="weatherApp" >
        <h2>Weather App By Muhammad Hasaan</h2>
        <SearchBox updateWeather={updateWeather} />
        <InfoBox info={weather} />
 
    </div>)
}