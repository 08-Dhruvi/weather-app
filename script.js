let button = document.getElementById("btn");
let title =document.getElementById("title");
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

  let city = cityInput.value;

  if (city === "") {
    result.innerText = "Please enter a city";
    return;
  }

  // Show loading symbol while fetching
  result.innerText = "⏳ Getting weather...";

  try {
    let response = await fetch(
      `https://wttr.in/${city}?format=j1`
    );

    let data = await response.json();

    let temp = data.current_condition[0].temp_C;
    let weather =
      data.current_condition[0].weatherDesc[0].value;
    let humidity =
      data.current_condition[0].humidity;

    let wind =
      data.current_condition[0].windspeedKmph;

    result.innerText =
     `🌡️ Temp: ${temp}°C
     🌤️ Weather: ${weather}
     💧 Humidity: ${humidity}%
     🌬️ Wind: ${wind} km/h`;

    icon.src =
      data.current_condition[0].weatherIconUrl[0].value;
    
   if (weather.includes("Sunny")) {

  document.body.style.background =
    "linear-gradient(to right, orange, yellow)";

  title.style.color =
    "darkorange";

}

else if (
  weather.includes("Rain")
) {

  document.body.style.background =
    "linear-gradient(to right, gray, darkblue)";

  title.style.color =
    "dimgrey";

}

else {

  document.body.style.background =
    "linear-gradient(to right, #74ebd5, #ACB6E5)";

  title.style.color =
    "black";

}

  } catch (error) {
    result.innerText =
      "City not found or internet problem";
  }
});

function updateTime() {

  let now = new Date();

  time.innerText =
    now.toLocaleString();

}
setInterval(updateTime, 1000);