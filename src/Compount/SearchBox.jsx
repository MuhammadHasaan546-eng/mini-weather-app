import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({updateWeather}) {
     const [city, setCity] = useState("");
     const [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "6d2ff99432c02174affd919c4b3e9e69";

    let getweather = async () => {
      try {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();
        console.log(jsonResponse);
        let  result = {
          city : city,
          temperature: jsonResponse.main.temp,
          temperature_min: jsonResponse.main.temp_min,
          huminditly: jsonResponse.main.humidity,
          feelsLike: jsonResponse.main.feels_like,
          weather: jsonResponse.weather[0].main,
        }
        console.log(result);
        return (result);
      } catch(err) {
        throw(err);
      }
      
        
    }

 

  const handleChange= (event) => {
    setCity(event.target.value)
  }
  const handleSubmit =async (event) => {
    try {
       event.preventDefault();
    console.log(city);
    setCity("");
    let newinfo = await getweather();
    updateWeather(newinfo);
    } catch(err) {
      setError(true)
    }
   
  }
  return (
    <div className="search-box">
      <h3>Search for Weather</h3>

      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="Search City"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /> <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        <br /><br />
        {error&& <p style={{color:"red"}}>No such place exists!</p>}
      </form>
    </div>
  );
}
