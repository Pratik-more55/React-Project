import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';

export default function WeatherApp() {
    const [ weatherInfo, setWeatherInfo ] = useState ({
        city: "Wonderland",
        feelslike: 25.75,
        temp: 24.67,
        tempMin: 24.67,
        tempMax: 24.67,
        humidity: 98,
        weather: "overcast clouds",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style={ {textAlign: "center"}}>
            <h2>Weather App by Pratik</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info = {weatherInfo}/>
        </div>
        
    );
}