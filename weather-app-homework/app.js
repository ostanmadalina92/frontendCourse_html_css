const WEATHER_API_BASE_URL = "https://api.openweathermap.org/data/2.5";
const WEATHER_API_KEY = "69518b1f8f16c35f8705550dc4161056";
const UNIT_STORAGE_KEY = "weather-temperature-unit";
const UNIT_COOKIE_NAME = "weather-temperature-unit";
const DEFAULT_CITY = "Iasi";

const URL_WEATHER_ICON_PREFIX = "https://openweathermap.org/img/w/";

const cityForm = document.getElementById("city-form");
const cityInput = document.getElementById("city-input");
const currentWeather = document.getElementById("current-weather");
const forecastWeather = document.getElementById("forecast-weather");
const currentButton = document.getElementById("current-button");
const forecastButton = document.getElementById("forecast-button");
const temperatureUnitSelect = document.getElementById("temperature-unit");
const locationStatus = document.getElementById("location-status");

let activeLocation = null;
let hasManualCitySearch = false;
let currentWeatherRequest = 0;
let temperatureUnit = readTemperatureUnit();
temperatureUnitSelect.value = temperatureUnit;

function readCookie(name) {
  const cookie = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${encodeURIComponent(name)}=`));

  return cookie ? decodeURIComponent(cookie.split("=").slice(1).join("=")) : null;
}

function readTemperatureUnit() {
  let savedUnit = null;

  try {
    savedUnit = localStorage.getItem(UNIT_STORAGE_KEY);
  } catch (error) {
    console.error("Could not read the temperature preference from local storage.", error);
  }

  savedUnit ||= readCookie(UNIT_COOKIE_NAME);
  return savedUnit === "F" ? "F" : "C";
}

function saveTemperatureUnit(unit) {
  let saved = false;

  try {
    localStorage.setItem(UNIT_STORAGE_KEY, unit);
    saved = true;
  } catch (error) {
    console.error("Could not save the temperature preference to local storage.", error);
  }

  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie =
      `${encodeURIComponent(UNIT_COOKIE_NAME)}=${encodeURIComponent(unit)}; max-age=31536000; path=/; SameSite=Lax${secure}`;
    saved ||= readCookie(UNIT_COOKIE_NAME) === unit;
  } catch (error) {
    console.error("Could not save the temperature preference in a cookie.", error);
  }

  if (!saved) {
    throw new Error("The temperature preference could not be saved.");
  }
}

function getWeatherUrl(endpoint, location) {
  const query = location.coordinates
    ? `lat=${location.coordinates.latitude}&lon=${location.coordinates.longitude}`
    : `q=${encodeURIComponent(location.city)}`;

  return `${WEATHER_API_BASE_URL}/${endpoint}?appid=${WEATHER_API_KEY}&units=metric&${query}`;
}

function toDisplayTemperature(celsius) {
  return temperatureUnit === "F" ? (celsius * 9) / 5 + 32 : celsius;
}

function formatTemperature(celsius, decimals = 0) {
  return `${toDisplayTemperature(celsius).toFixed(decimals)} °${temperatureUnit}`;
}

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

async function loadCurrentWeather(location) {
  const requestId = ++currentWeatherRequest;
  currentWeather.innerHTML = '<p class="loading">Se incarca vremea...</p>';

  try {
    const response = await fetch(getWeatherUrl("weather", location));

    if (!response.ok) {
      throw new Error(`Nu am putut incarca vremea (HTTP ${response.status}).`);
    }

    const current = await response.json();
    if (requestId !== currentWeatherRequest) {
      return;
    }

    activeLocation = location.coordinates
      ? { ...location, cityName: current.name }
      : { city: current.name, cityName: current.name };
    cityInput.value = current.name;
    renderCurrentWeather(current);
    locationStatus.textContent = "";
  } catch (error) {
    if (requestId !== currentWeatherRequest) {
      return;
    }

    currentWeather.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

async function loadForecast(location) {
  forecastWeather.innerHTML = '<p class="loading">Se incarca prognoza...</p>';

  try {
    const response = await fetch(getWeatherUrl("forecast", location));

    if (!response.ok) {
      throw new Error("Nu am putut incarca prognoza pentru aceasta locatie.");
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
      <p><strong>Temperatura curenta:</strong> ${formatTemperature(weather.main.temp)}</p>
      <p><strong>Minima zilei:</strong> ${formatTemperature(weather.main.temp_min)}</p>
      <p><strong>Maxima zilei:</strong> ${formatTemperature(weather.main.temp_max)}</p>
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
                <p>Temperatura: ${formatTemperature(item.main.temp, 2)}</p>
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
    hasManualCitySearch = true;
    loadCurrentWeather({ city });
  }
}

function requestForecast() {
  const city = cityInput.value.trim();
  const location = activeLocation?.coordinates
    && city === activeLocation.cityName
    ? activeLocation
    : activeLocation?.cityName === city
      ? { city: activeLocation.cityName }
      : { city };

  if (location.coordinates || location.city) {
    loadForecast(location);
  }
}

cityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  requestWeather();
});

currentButton.addEventListener("click", requestWeather);
forecastButton.addEventListener("click", requestForecast);

temperatureUnitSelect.addEventListener("change", () => {
  const previousUnit = temperatureUnit;
  temperatureUnit = temperatureUnitSelect.value;

  try {
    saveTemperatureUnit(temperatureUnit);
    if (activeLocation) {
      loadCurrentWeather(activeLocation);
    }
    if (forecastWeather.childElementCount > 0) {
      requestForecast();
    }
  } catch (error) {
    temperatureUnit = previousUnit;
    temperatureUnitSelect.value = previousUnit;
    currentWeather.insertAdjacentHTML(
      "afterbegin",
      `<p class="error">${error.message}</p>`,
    );
  }
});

function loadWeatherForCurrentLocation() {
  cityInput.value = DEFAULT_CITY;
  activeLocation = { city: DEFAULT_CITY, cityName: DEFAULT_CITY };
  loadCurrentWeather(activeLocation);

  if (!navigator.geolocation) {
    locationStatus.textContent =
      "Geolocatia nu este disponibila. Poti cauta manual un oras.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      if (hasManualCitySearch) {
        return;
      }

      locationStatus.textContent = "Locatia a fost detectata.";
      const location = {
        coordinates: {
          latitude: coords.latitude,
          longitude: coords.longitude,
        },
      };

      loadCurrentWeather(location);
    },
    (error) => {
      const messages = {
        [error.PERMISSION_DENIED]:
          "Nu s-a permis accesul la locatie. Afisam vremea pentru orasul implicit; poti cauta alt oras.",
        [error.POSITION_UNAVAILABLE]:
          "Locatia nu este disponibila. Afisam vremea pentru orasul implicit.",
        [error.TIMEOUT]:
          "Detectarea locatiei a expirat. Afisam vremea pentru orasul implicit.",
      };

      locationStatus.textContent =
        messages[error.code] || "Nu am putut detecta locatia. Afisam vremea pentru orasul implicit.";
    },
    { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 },
  );
}

loadWeatherForCurrentLocation();
