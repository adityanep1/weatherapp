import db from "../db.js";

// Save weather data to MySQL database
export const saveWeatherData = (city, temperature, humidity, windSpeed) => {
  return new Promise((resolve, reject) => {
    // Define SQL query properly
    const sql = `
      INSERT INTO weather_data (city, temperature, humidity, windSpeed)
      VALUES (?, ?, ?, ?)
    `;

    // Execute query
    db.query(sql, [city, temperature, humidity, windSpeed], (err, result) => {
      if (err) {
        console.error("❌ MySQL insert error:", err.message);
        reject(err);
      } else {
        console.log("✅ Weather data inserted into database");
        resolve(result);
      }
    });
  });
};
