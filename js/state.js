/* =========================================================
   state.js
   Responsibility: hold the few pieces of data the app needs
   to remember between actions (last search, current units,
   which day is selected). Other files can't reach in and
   change these variables directly — they go through the
   functions below. That's intentional: it's the one place
   in the app where "what do we currently know?" lives.
   ========================================================= */

let lastLocation = null;    // { name, country, latitude, longitude }
let lastWeatherData = null; // full API response from the last search
let unitSystem = 'metric';  // 'metric' or 'imperial'
let selectedDayIndex = 0;   // which daily-forecast day the hourly panel shows

export function getLastLocation() {
    return lastLocation;
}

export function setLastLocation(location) {
    lastLocation = location;
}

export function getLastWeatherData() {
    return lastWeatherData;
}

export function setLastWeatherData(data) {
    lastWeatherData = data;
}

export function getUnitSystem() {
    return unitSystem;
}

export function toggleUnitSystem() {
    unitSystem = unitSystem === 'metric' ? 'imperial' : 'metric';
    return unitSystem;
}

export function getSelectedDayIndex() {
    return selectedDayIndex;
}

export function setSelectedDayIndex(index) {
    selectedDayIndex = index;
}