
import { useState, useEffect} from "react"
import styles from "./hero.module.css"
import WeatherCard from "./WeatherCard";
import { WiHumidity, WiBarometer } from "react-icons/wi";
import {
  FaSun,
  FaCloud,
  FaCloudRain,
  FaCloudShowersHeavy,
  FaBolt,
  FaSnowflake,
  FaSmog,
  FaCloudMeatball,
  FaWind,
  FaTemperatureLow,
} from "react-icons/fa";

const Hero = ({query}) => {

  const [weather, setWeather] = useState ();
  const [error, setError] = useState();
 

    useEffect(() =>{

       if (!query) return;
      
      async function getData(){

        let city = query;
        let apiKey = "8b06bf0bfca49ef45d926930655467d4";

        try{
          const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
          if(!response.ok){
            throw new Error("Network response was not ok");
          }
          const data = await response.json();
          setWeather(data)
        }catch(err){
          setError(err)
        }

      }

      getData();

    }, [query])

      function fetchingIcons() {
        if (!weather) return null;

        const condition = weather.weather[0].main;

        const iconMap = {
          Clear: <FaSun />,
          Clouds: <FaCloud />,
          Rain: <FaCloudRain />,
          Drizzle: <FaCloudShowersHeavy />,
          Thunderstorm: <FaBolt />,
          Snow: <FaSnowflake />,
          Mist: <FaSmog />,
          Fog: <FaSmog />,
          Smoke: <FaSmog />,
          Dust: <FaWind />,
          Haze: <FaSmog />,
          Sand: <FaWind />,
          Ash: <FaCloudMeatball />,
          Squall: <FaWind />,
          Tornado: <FaWind />,
        };

    return iconMap[condition] || <FaCloud />;
  }

  

  return (
    <div className={styles.root}>
      {error && <p>Error: {error}</p>}
      {!weather && !error && <p className={styles.loading}>Loading...</p>}
      {weather && (
        <div className={styles.container}>
          <div className={styles.weatherIcon}>
            {fetchingIcons()}
          </div>
          <div className={styles.second}>

            <div className={styles.temp}>
              <h1>{weather.main.temp}°C</h1>
              <div className={styles.condition}>
                <p className={styles.now}>{weather.weather[0].main}</p>
                <p className={styles.city_name}>{weather.name}, {weather.sys.country}</p>
              </div>
            </div>

            <div className={styles.data}>
              <p className={styles.datetime}>
                {new Date((weather.dt + weather.timezone) * 1000)
                  .toUTCString()
                  .split(' ')
                  .slice(0, 4)
                  .join(' ')}
              </p>

            </div>
          </div>
          
          <div className={styles.details}>
            <WeatherCard
              icon={<FaTemperatureLow />}
              label="Feels Like"
              value={weather.main.feels_like}
              unit="°C"
            />
            <WeatherCard
              icon={<WiHumidity />}
              label="Humidity"
              value={weather.main.humidity}
              unit="%"
            />
            <WeatherCard
              icon={<FaWind />}
              label="Wind Speed"
              value={weather.wind.speed}
              unit="m/s"
            />
            <WeatherCard
              icon={<WiBarometer />}
              label="Pressure"
              value={weather.main.pressure}
              unit="hPa"
            />
          </div>

          </div>
      )}
    </div>
  );
};

export default Hero