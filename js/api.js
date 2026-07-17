/* =========================================================
   api.js
   Responsibility: talk to Open-Meteo's two APIs. Nothing in
   this file touches the DOM or reads/writes app state — it
   just takes inputs, returns data, or throws an error. That
   makes it the easiest file in the whole app to test.
   ========================================================= */

// Step 1: turn a place name into coordinates
export async function geocodeCity(name) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error('Place not found. Try a different search.');
    }

    const place = data.results[0];
    return {
        name: place.name,
        country: place.country,
        latitude: place.latitude,
        longitude: place.longitude,
    };
}

// Step 2: fetch weather using those coordinates.
// unitSystem is passed IN rather than read from a global —
// this file has no idea "app state" even exists.
export async function fetchWeather(latitude, longitude, unitSystem) {
    const tempUnit   = unitSystem === 'metric' ? 'celsius' : 'fahrenheit';
    const windUnit   = unitSystem === 'metric' ? 'kmh'     : 'mph';
    const precipUnit = unitSystem === 'metric' ? 'mm'      : 'inch';

    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
        `&hourly=temperature_2m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
        `&temperature_unit=${tempUnit}` +
        `&wind_speed_unit=${windUnit}` +
        `&precipitation_unit=${precipUnit}` +
        `&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Could not load weather data. Please try again.');
    }

    return response.json();
}