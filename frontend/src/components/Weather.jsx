import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.jpeg'
import clear_icon from '../assets/clear.jpeg'
import cloud_icon from '../assets/cloud.jpeg'
import drizzle_icon from '../assets/drizzle.jpeg'
import rain_icon from '../assets/rain.jpeg'
import snow_icon from '../assets/snow.jpeg'
import wind_icon from '../assets/wind.jpeg'
import humidity_icon from '../assets/humidity.jpeg'

const Weather = () => {
  const inputRef = useRef()
  const [weatherData, setWeatherData] = useState(false)

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  }

  // ✅ Updated search function
  const search = async (city) => {
    if (city === "") {
      alert("Enter City Name");
      return;
    }
    try {
      // const url = `http://localhost:5000/weather?city=${city}`;
      const url = `http://localhost:5000/weather?city=${city}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Something went wrong");
        return;
      }

      console.log("Backend data:", data);

      // If backend doesn’t send icon info, pick one manually
      const icon = allIcons["01d"] || clear_icon;

      setWeatherData({
        humidity: data.humidity,
        windSpeed: data.windSpeed,
        temperature: Math.floor(data.temperature),
        location: data.city,
        icon: icon,
      });
    } catch (error) {
      setWeatherData(false);
      console.error("Error fetching weather data:", error);
    }
  }

  useEffect(() => {
    search("London");
  }, [])

  return (
    <div className='weather'>
      <div
        className='search-bar'
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#f0f0f0',
          borderRadius: '8px',
          padding: '5px 10px'
        }}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder='Search'
          style={{
            border: 'none',
            outline: 'none',
            flexGrow: '1',
            padding: '8px',
            background: 'transparent',
            fontSize: '16px'
          }}
        />
        <img
          onClick={() => search(inputRef.current.value)}
          src={search_icon}
          alt=""
          className='image'
          style={{
            width: '24px',
            height: '24px',
            cursor: 'pointer',
            marginLeft: '10px'
          }}
        />
      </div>

      {weatherData ? (
        <>
          <img src={weatherData.icon} alt="" className='weather-icon' />
          <p className='temperature'>{weatherData.temperature}°C</p>
          <p className='location'>{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" className='humidity-icon' />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={wind_icon} alt="" className='wind-icon' />
              <div>
                <p>{weatherData.windSpeed} Km/hr</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  )
}

export default Weather
