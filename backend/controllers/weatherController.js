import fetch from "node-fetch";
import { saveWeatherData } from "../models/weatherModel.js";

/**
 * Controller: Fetch weather from OpenWeather, store in MySQL, and return data
 */
export const getWeather = async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({ message: "City is required" });
  }

  try {
    // Log to confirm environment variable is loaded
    console.log("🔑 Using API key:", process.env.OPENWEATHER_API_KEY ? "Loaded ✅" : "❌ Missing");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;

    // Fetch data from OpenWeather
    const response = await fetch(url);
    const data = await response.json();

    console.log("🌍 OpenWeather response:", data);

    // Handle invalid API responses gracefully
    if (!response.ok || data.cod !== 200) {
      console.warn("⚠️ OpenWeather error:", data.message);
      return res.status(404).json({ message: data.message || "City not found" });
    }

    // Extract required values
    const { temp, humidity } = data.main;
    const windSpeed = data.wind?.speed || 0;

    // Save to database
    try {
      await saveWeatherData(city, temp, humidity, windSpeed);
      console.log(`💾 Saved weather data for ${city}`);
    } catch (dbError) {
      console.error("❌ Database save failed:", dbError.message);
      return res.status(500).json({ message: "Database error" });
    }

    // Send back data to frontend
    res.json({
      city,
      temperature: temp,
      humidity,
      windSpeed,
    });
  } catch (error) {
    console.error("🔥 Unexpected error fetching weather:", error);
    res.status(500).json({ message: "Server error" });
  }
};
