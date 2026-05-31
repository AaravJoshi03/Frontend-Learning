const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const errorMessage = document.getElementById("error-message");

const temperatureElement = document.getElementById("temperature");
const cityNameElement = document.getElementById("city-name");
const windSpeedElement = document.getElementById("wind");
const humidityElement = document.getElementById("humidity");

searchBtn.addEventListener("click", async () => {
  const cityName = cityInput.value.toLowerCase().trim();
  if (!cityName) {
    errorMessage.textContent = "Please enter a city name.";
    return;
  }
  errorMessage.textContent = "";
  try {
    const apiKey = "d908bfaba5a3b0d699375ce21314f5f5";
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    if (data.cod !== 200) {
      errorMessage.textContent = "City not found";

      temperatureElement.textContent = "0°C";

      cityNameElement.textContent = "City not found";

      windSpeedElement.textContent = "0 km/h";

      humidityElement.textContent = "0%";

      return;
    }
    console.log(data);
    temperatureElement.textContent = `${data.main.temp}°C`;
    cityNameElement.textContent = data.name;
    windSpeedElement.textContent = `${data.wind.speed} km/h`;
    humidityElement.textContent = `${data.main.humidity}%`;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    errorMessage.textContent =
      "Error fetching weather data. Please write correct city name.";
    errorMessage.style.color = "red";
    temperatureElement.textContent = "0°C";
    cityNameElement.textContent = "City not found";
    windSpeedElement.textContent = "0 km/h";
    humidityElement.textContent = "0%";
  }
});
