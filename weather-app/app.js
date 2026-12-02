const URL_CURRENT_WEATHER =
  "https://api.openweathermap.org/data/2.5/weather?appid=69518b1f8f16c35f8705550dc4161056&units=metric&q=";

const URL_FORECAST_WEATHER =
  "https://api.openweathermap.org/data/2.5/forecast?appid=69518b1f8f16c35f8705550dc4161056&units=metric&q=";

const URL_WEATHER_ICON_PREFIX = "https://openweathermap.org/img/w/";

const cityForm = document.getElementById("city-form");
const cityInput = document.getElementById("city-input");
const currentWeather = document.getElementById("current-weather");
const forecastWeather = document.getElementById("forecast-weather");
const currentButton = document.getElementById("current-button");
const forecastButton = document.getElementById("forecast-button");

function descriptionInRomanian(description) {
  const descriptions = {
    "clear sky": "cer senin",
    "few clouds": "nori rari",
    "scattered clouds": "nori dispersati",
    "broken clouds": "norii fragmentati",
    "overcast clouds": "cer acoperit",
    "light rain": "ploaie usoara",
    "moderate rain": "ploaie moderata",
    "heavy intensity rain": "ploaie abundenta",
    "shower rain": "averse",
    "thunderstorm": "furtuna",
    "snow": "ninsoare",
    "mist": "ceata",
  };

  return descriptions[description] || description;
}

async function loadCurrentWeather(city) {
  currentWeather.innerHTML = '<p class="loading">Se incarca vremea...</p>';

  try {
    const response = await fetch(URL_CURRENT_WEATHER + encodeURIComponent(city));

    if (!response.ok) {
      throw new Error("Orasul nu a fost gasit");
    }

    const current = await response.json();
    renderCurrentWeather(current);
  } catch (error) {
    currentWeather.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

async function loadForecast(city) {
  forecastWeather.innerHTML = '<p class="loading">Se incarca prognoza...</p>';

  try {
    const response = await fetch(URL_FORECAST_WEATHER + encodeURIComponent(city));

    if (!response.ok) {
      throw new Error("Prognoza nu a fost gasita");
    }

    const forecast = await response.json();
    renderForecast(forecast);
  } catch (error) {
    forecastWeather.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function renderCurrentWeather(weather) {
  const icon = `${URL_WEATHER_ICON_PREFIX}${weather.weather[0].icon}.png`;
  const description = descriptionInRomanian(weather.weather[0].description);
  const mapCity = encodeURIComponent(weather.name);

  currentWeather.innerHTML = `
    <div class="current-details">
      <img class="weather-icon" src="${icon}" alt="${description}">
      <div></div>
      <p><strong>Descriere:</strong> ${description}</p>
      <p><strong>Umiditate:</strong> ${weather.main.humidity}</p>
      <p><strong>Presiune:</strong> ${weather.main.pressure}</p>
      <p><strong>Temperatura curenta:</strong> ${Math.round(weather.main.temp)}</p>
      <p><strong>Minima zilei:</strong> ${Math.round(weather.main.temp_min)}</p>
      <p><strong>Maxima zilei:</strong> ${Math.round(weather.main.temp_max)}</p>
    </div>
    <iframe
      class="map"
      title="Harta ${weather.name}"
      loading="lazy"
      src="https://maps.google.com/maps?q=${mapCity}&z=11&output=embed">
    </iframe>
  `;
}

function renderForecast(forecast) {
  const days = new Map();

  for (const item of forecast.list) {
    const date = item.dt_txt.split(" ")[0];
    if (!days.has(date)) days.set(date, []);
    days.get(date).push(item);
  }

  const selectedDates = [...days.entries()].slice(0, 6);

  forecastWeather.innerHTML = selectedDates
    .map(([dateText, items]) => {
      const date = new Date(`${dateText}T12:00:00`);
      const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;

      return `
        <article class="forecast-day">
          <div class="forecast-date">Ziua: ${formattedDate}</div>
          ${items.map((item) => {
            const hour = item.dt_txt.split(" ")[1].slice(0, 5);
            const description = descriptionInRomanian(item.weather[0].description);
            const icon = `${URL_WEATHER_ICON_PREFIX}${item.weather[0].icon}.png`;

            return `
              <div class="forecast-hour">
                <img src="${icon}" alt="${description}">
                <p>Ora: ${hour}</p>
                <p>Temperatura: ${item.main.temp.toFixed(2)}</p>
                <p>Descriere: ${description}</p>
              </div>
            `;
          }).join("")}
        </article>
      `;
    })
    .join("");
}

function requestWeather() {
  const city = cityInput.value.trim();

  if (city) {
    loadCurrentWeather(city);
  }
}

function requestForecast() {
  const city = cityInput.value.trim();

  if (city) {
    loadForecast(city);
  }
}

cityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  requestWeather();
});

currentButton.addEventListener("click", requestWeather);
forecastButton.addEventListener("click", requestForecast);

loadCurrentWeather(cityInput.value);
