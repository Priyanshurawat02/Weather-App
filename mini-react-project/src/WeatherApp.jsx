import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";


export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] =useState({
        city: "Delhi",
        feelsLike: 22.14,
        humidity: 28,
        temp: 23.05,
        tempMax: 23.05,
        tempMin: 23.05,
        weather: "haze",
    });

    let updateInfo= (newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <div style={{textAlign: "center"}}>
            <h2 style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: 'white',
                textShadow: '3px 3px 8px rgba(0, 0, 0, 0.4)',
                marginBottom: '18px',
                letterSpacing: '3px',
                textTransform: 'uppercase'}}> 
                Weather App </h2>
            <SearchBox updateInfo= {updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}