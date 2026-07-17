
/* =========================================================
   main.js
   Responsibility: the "conductor." This is the ONLY file
   that imports from every other module and connects them —
   api.js doesn't know render.js exists, render.js doesn't
   know api.js exists. main.js is what ties the whole app
   together.
   ========================================================= */

import { geocodeCity, fetchWeather } from './api.js';

import {
    searchForm, searchInput,
    dayDropdownBtn, dayDropdownMenu, dayDropdownLabel,
    unitsBtn,
} from './dom.js';

import {
    renderCurrentWeather, renderDailyForecast,
    renderHourlyForecast, renderDayDropdown,
} from './render.js';

import {
    getLastLocation, setLastLocation,
    getLastWeatherData, setLastWeatherData,
    getUnitSystem, toggleUnitSystem,
    getSelectedDayIndex, setSelectedDayIndex,
} from './state.js';


/* ---------------------------------------------------------
   SEARCH: geocode → fetch → save state → render everything
--------------------------------------------------------- */
async function searchWeather(placeName) {
    try {
        const location = await geocodeCity(placeName);
        const data = await fetchWeather(location.latitude, location.longitude, getUnitSystem());

        setLastLocation(location);
        setLastWeatherData(data);
        setSelectedDayIndex(0);

        renderCurrentWeather(data, location, getUnitSystem());
        renderDailyForecast(data);
        renderDayDropdown(data, handleDaySelect);
        renderHourlyForecast(data, getSelectedDayIndex());

    } catch (err) {
        alert(err.message || 'Something went wrong. Please try again.');
    }
}

/* ---------------------------------------------------------
   UNIT TOGGLE: re-fetch the same place with new units
--------------------------------------------------------- */
async function handleUnitsToggle() {
    toggleUnitSystem();

    const location = getLastLocation();
    if (!location) return; // nothing searched yet

    const data = await fetchWeather(location.latitude, location.longitude, getUnitSystem());
    setLastWeatherData(data);

    renderCurrentWeather(data, location, getUnitSystem());
    renderDailyForecast(data);
    renderHourlyForecast(data, getSelectedDayIndex());
}

/* ---------------------------------------------------------
   DAY SELECT: called by render.js when a dropdown item is clicked
--------------------------------------------------------- */
function handleDaySelect(index, dayName) {
    setSelectedDayIndex(index);
    dayDropdownLabel.textContent = dayName;
    dayDropdownMenu.classList.add('hidden');
    renderHourlyForecast(getLastWeatherData(), index);
}


/* ---------------------------------------------------------
   EVENT LISTENERS
--------------------------------------------------------- */
searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const place = searchInput.value.trim();
    if (place === '') return;
    searchWeather(place);
});

dayDropdownBtn.addEventListener('click', function () {
    dayDropdownMenu.classList.toggle('hidden');
});

document.addEventListener('click', function (e) {
    if (!e.target.closest('.dayDropdownWrapper')) {
        dayDropdownMenu.classList.add('hidden');
    }
});

unitsBtn.addEventListener('click', handleUnitsToggle);


/* ---------------------------------------------------------
   INITIAL LOAD
--------------------------------------------------------- */
searchWeather('Berlin');




