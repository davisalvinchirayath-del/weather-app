async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");
  const loader = document.getElementById("loader");

  if (!city) {
    result.innerText = "Please enter a city name";
    return;
  }

  try {
    result.innerText = "";
    loader.style.display = "block";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8aa98ff3366141f268ad6597d2c717e1&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    result.innerText = `🌡️ ${data.main.temp}°C | ${data.weather[0].description}
📍 ${data.name}, ${data.sys.country}`;
  } catch (error) {
    result.innerText = error.message;
  } finally {
    loader.style.display = "none";
  }
}
