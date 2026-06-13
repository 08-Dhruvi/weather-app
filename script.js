let button = document.getElementById("btn");
let title = document.getElementById("title");
let time = document.getElementById("time");
let result = document.getElementById("result");
let icon = document.getElementById("icon");
let cityInput = document.getElementById("city");

// Allow Enter key to trigger search
cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    button.click();
  }
});

button.addEventListener("click", async function () {

  let city = cityInput.value.trim();

  if (city === "") {
    result.innerText = "⚠️ Please enter a city name";
    return;
  }

  result.innerText = "⏳ Getting weather...";

  try {
    let response = await fetch(`https://wttr.in/${city}?format=j1`);

    if (!response.ok) {
      throw new Error("API Error");
    }

    let data = await response.json();

    let current = data.current_condition[0];

    let temp = current.temp_C;
    let weather = current.weatherDesc[0].value;
    let humidity = current.humidity;
    let wind = current.windspeedKmph;

    result.innerText =
      `🌡️ Temperature: ${temp}°C
🌤️ Weather: ${weather}
💧 Humidity: ${humidity}%
🌬️ Wind Speed: ${wind} km/h`;

    icon.src = current.weatherIconUrl[0].value;

    // Background change based on weather
    if (weather.toLowerCase().includes("sun")) {
      document.body.style.background =
        "linear-gradient(to right, #f7971e, #ffd200)";
      title.style.color = "darkorange";
    }
    else if (weather.toLowerCase().includes("rain")) {
      document.body.style.background =
        "linear-gradient(to right, #2c3e50, #3498db)";
      title.style.color = "white";
    }
    else if (weather.toLowerCase().includes("cloud")) {
      document.body.style.background =
        "linear-gradient(to right, #bdc3c7, #2c3e50)";
      title.style.color = "black";
    }
    else {
      document.body.style.background =
        "linear-gradient(to right, #74ebd5, #ACB6E5)";
      title.style.color = "black";
    }

  } catch (error) {
    result.innerText = "❌ City not found or network error";
  }
});

// Live time update
function updateTime() {
  let now = new Date();
  time.innerText = now.toLocaleString();
}

setInterval(updateTime, 1000);
updateTime();