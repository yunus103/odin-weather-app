import { fetchData } from "./api.js";

const iconMap = {
    'clear-day': 'icons/day_clear.png',
    'clear-night': 'icons/night_full_moon_clear.png',
    'partly-cloudy-day': 'icons/day_partial_cloud.png',
    'partly-cloudy-night': 'icons/night_full_moon_partial_cloud.png',
    'cloudy': 'icons/cloudy.png',
    'rain': 'icons/rain.png',
    'snow': 'icons/snow.png',
    'fog': 'icons/fog.png',
    'wind': 'icons/wind.png'
}

export function handleSearch(callApi) {
    const input = document.getElementById('search-input');
    const searchBtn = document.querySelector('.search-btn');

    searchBtn.addEventListener('click', () => {
        fetchData(input.value.trim());
    });
}

export function updateDOM (data){
    const city = document.getElementById('city');
    const icon = document.querySelector('img');
    const date = document.getElementById('date');
    const temprature = document.getElementById('temp');
    const condition = document.getElementById('condition');
    const wind = document.querySelector('.wind');
    const humidity = document.querySelector('.humidity');

    city.textContent = capitalizeFirst(data.city);
    icon.src = iconMap[data.icon];
    date.textContent = data.date;
    temprature.textContent = data.temp + '°';
    condition.textContent = data.conditions;
    wind.textContent = data.wind + ' km/h';
    humidity.textContent = data.humidity + '%';
}

function capitalizeFirst(str) {
  if (!str) return ""; // handle empty string
  return str.charAt(0).toUpperCase() + str.slice(1);
}