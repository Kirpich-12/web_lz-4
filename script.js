// Вставь свой ключ Weatherbit
const API_KEY = "08e81daaf023430e8433e4ae3fb8b731";

const btnGet = document.getElementById("getWeather");
const weatherBox = document.getElementById("weather");
const errorBox = document.getElementById("error");
const cityName = document.getElementById("city");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const icon = document.getElementById("icon");
const cityButtons = document.querySelectorAll(".cities button");

btnGet.addEventListener("click", () => {
  const lat = document.getElementById("lat").value;
  const lon = document.getElementById("lon").value;

  if (!lat || !lon) {
    showError("Введите координаты!");
    return;
  }
  getWeather(lat, lon);
});

cityButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const lat = btn.dataset.lat;
    const lon = btn.dataset.lon;
    const name = btn.dataset.name;
    getWeather(lat, lon, name);
  });
});

async function getWeather(lat, lon, name = "") {
  try {
    errorBox.textContent = "";
    weatherBox.classList.add("hidden");

    const url = `https://api.weatherbit.io/v2.0/current?lat=${lat}&lon=${lon}&key=${API_KEY}&lang=ru`;
    console.log(url)
    const res = await fetch(url);
    if (!res.ok) throw new Error("Ошибка запроса");

    const data = await res.json();
    const info = data.data[0];

    const temperature = Math.round(info.temp);
    const description = info.weather.description;
    const iconCode = info.weather.icon;
    const weatherCode = info.weather.code;

    cityName.textContent = name || info.city_name || "Неизвестный город";
    temp.textContent = `Температура: ${temperature}°C`;
    desc.textContent = description;
    icon.src = `https://www.weatherbit.io/static/img/icons/${iconCode}.png`;

    weatherBox.classList.remove("hidden");
    setTheme(weatherCode, description.toLowerCase());

  } catch (err) {
    showError("Не удалось получить данные. Проверьте координаты или сеть.");
  }
}

function setTheme(code, desc) {
  document.body.classList.remove(
    "clear", "clouds", "rain", "storm", "snow", "fog", "drizzle"
  );

  if (code >= 200 && code < 300) {
    document.body.classList.add("storm");
  } else if (code >= 300 && code < 400) {
    document.body.classList.add("drizzle");
  } else if (code >= 500 && code < 600) {
    document.body.classList.add("rain");
  } else if (code >= 600 && code < 700) {
    document.body.classList.add("snow");
  } else if (code >= 700 && code < 800) {
    document.body.classList.add("fog");
  } else if (code === 800) {
    document.body.classList.add("clear");
  } else if (code > 800 && code < 900) {
    document.body.classList.add("clouds");
  } else {
    document.body.style.background = "linear-gradient(to bottom, #b3e5fc, #e1f5fe)";
  }
}


function showError(msg) {
  errorBox.textContent = msg;
  weatherBox.classList.add("hidden");
}
