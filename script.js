async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherBox = document.getElementById("weatherBox");
  const apiKey = " 8c37d0db2839443c8b462611250108"; 

  if (!city) {
    weatherBox.innerText = "Please enter a city name.";
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      weatherBox.innerText = "City not found.";
      return;
    }

    const temp = data.current.temp_c;
    const condition = data.current.condition.text;
    const icon = data.current.condition.icon;
    const humidity = data.current.humidity;

    document.body.style.backgroundImage = chooseBackground(condition);

    weatherBox.innerHTML = `
      <img src="https:${icon}" class="weather-icon" />
      <p><strong>${data.location.name}</strong></p>
      <p>${condition}</p>
      <p>Temperature: ${temp}°C</p>
      <p>Humidity: ${humidity}%</p>
    `;
  } catch (error) {
    weatherBox.innerText = "Error fetching data.";
    console.error(error);
  }
}

function chooseBackground(condition) {
  condition = condition.toLowerCase();

  if (condition.includes("sunny")) {
    return "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1400&q=80')";
  } else if (condition.includes("rain")) {
    return "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1400&q=80')";
  } else if (condition.includes("cloud")) {
    return "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1400&q=80')";
  } else if (condition.includes("snow")) {
    return "url('https://images.unsplash.com/photo-1608889175125-57b84f3511a5?auto=format&fit=crop&w=1400&q=80')";
  } else {
    return "url('https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=80')";
  }
}
