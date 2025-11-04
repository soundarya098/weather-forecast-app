const apiKeys = [
  "e79bfe9f2c5d63d566134518b370ace1",
  "afc39824e82f68805776abf1c76a8f6b",
  "f6144c9809c1d05e15219be6103c1c35",
  "eed4157fec64acfef8b89b154d9577ac"
];

async function getWeather() {
  const city = document.getElementById('cityInput').value;

  if (!city) {
    document.getElementById('weatherResult').innerHTML = "<p>⚠️ Please type a city name!</p>";
    return;
  }

  // Pick a random API key
  const apiKey = apiKeys[Math.floor(Math.random() * apiKeys.length)];
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      document.getElementById('weatherResult').innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
      `;
    } else {
      document.getElementById('weatherResult').innerHTML = "<p>❌ City not found!</p>";
    }
  } catch (error) {
    document.getElementById('weatherResult').innerHTML = "<p>⚠️ Error fetching data.</p>";
  }
}
