/* =========================================================
   render.js
   Responsibility: take weather data and put it on the page.
   This file imports WHERE to put things (dom.js) and HOW to
   translate weather codes (weatherCodes.js) — but it never
   calls fetch(), and never touches app state directly. It
   just renders whatever it's handed.
   ========================================================= */

import {
    cityNameEl, dateEl, weatherIconEl, tempEl,
    feelsLikeEl, humidityEl, windEl, precipEl,
    dailyCardsEl, hourlyListEl,
    dayDropdownMenu, dayDropdownLabel,
} from './dom.js';

import { getWeatherInfo } from './weathercodes.js';

export function renderCurrentWeather(data, location, unitSystem) {
    const current = data.current;
    const info = getWeatherInfo(current.weather_code);

    cityNameEl.textContent = `${location.name}, ${location.country}`;

    const dateObj = new Date(current.time);
    dateEl.textContent = dateObj.toLocaleDateString('en-US', {
        weekday: 'long', month: 'short', day: 'numeric', year: 'numeric'
    });

    weatherIconEl.src = `images/${info.icon}`;
    weatherIconEl.alt = info.label;

    tempEl.textContent = `${Math.round(current.temperature_2m)}°`;

    feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°`;
    humidityEl.textContent = `${Math.round(current.relative_humidity_2m)}%`;
    windEl.textContent = `${Math.round(current.wind_speed_10m)} ${unitSystem === 'metric' ? 'km/h' : 'mph'}`;
    precipEl.textContent = `${current.precipitation} ${unitSystem === 'metric' ? 'mm' : 'in'}`;
}

export function renderDailyForecast(data) {
    dailyCardsEl.innerHTML = '';

    data.daily.time.forEach((dateStr, index) => {
        const info = getWeatherInfo(data.daily.weather_code[index]);
        const dayName = new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' });

        const card = document.createElement('div');
        card.classList.add('dayCard');
        card.innerHTML = `
            <p class="dayName">${dayName}</p>
            <img src="images/${info.icon}" alt="${info.label}" class="dayIcon">
            <div class="dayTemps">
                <span class="tempHigh">${Math.round(data.daily.temperature_2m_max[index])}°</span>
                <span class="tempLow">${Math.round(data.daily.temperature_2m_min[index])}°</span>
            </div>
        `;
        dailyCardsEl.appendChild(card);
    });
}

export function renderHourlyForecast(data, selectedDayIndex) {
    const selectedDate = data.daily.time[selectedDayIndex];
    const now = new Date();

    const hours = data.hourly.time
        .map((timeStr, index) => ({
            time: timeStr,
            temp: data.hourly.temperature_2m[index],
            code: data.hourly.weather_code[index],
        }))
        .filter(hour => hour.time.startsWith(selectedDate));

    const isToday = selectedDayIndex === 0;
    const filteredHours = isToday
        ? hours.filter(hour => new Date(hour.time) >= now)
        : hours;

    hourlyListEl.innerHTML = '';

    filteredHours.forEach(hour => {
        const info = getWeatherInfo(hour.code);
        const hourLabel = new Date(hour.time).toLocaleTimeString('en-US', {
            hour: 'numeric', hour12: true
        });

        const row = document.createElement('div');
        row.classList.add('hourRow');
        row.innerHTML = `
            <img src="images/${info.icon}" alt="${info.label}" class="hourIcon">
            <span class="hourLabel">${hourLabel}</span>
            <span class="hourTemp">${Math.round(hour.temp)}°</span>
        `;
        hourlyListEl.appendChild(row);
    });
}

// onDaySelect is a callback passed in from main.js — this file
// builds the menu, but main.js decides what happens on click.
export function renderDayDropdown(data, onDaySelect) {
    dayDropdownMenu.innerHTML = '';

    data.daily.time.forEach((dateStr, index) => {
        const dayName = index === 0
            ? 'Today'
            : new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long' });

        const item = document.createElement('li');
        item.textContent = dayName;
        item.addEventListener('click', () => onDaySelect(index, dayName));

        dayDropdownMenu.appendChild(item);
    });

    dayDropdownLabel.textContent = 'Today';
}