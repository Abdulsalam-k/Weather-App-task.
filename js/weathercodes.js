/* =========================================================
   weatherCodes.js
   Responsibility: translate Open-Meteo's numeric weather
   codes into an icon + readable label. Pure data — no DOM,
   no network, no app state. That means it can be reused or
   tested completely on its own.
   ========================================================= */

export const weatherCodeMap = {
    0:  { icon: 'icon-sunny.webp',         label: 'Clear' },
    1:  { icon: 'icon-partly-cloudy.webp', label: 'Mainly Clear' },
    2:  { icon: 'icon-partly-cloudy.webp', label: 'Partly Cloudy' },
    3:  { icon: 'icon-overcast.webp',      label: 'Overcast' },
    45: { icon: 'icon-fog.webp',           label: 'Fog' },
    48: { icon: 'icon-fog.webp',           label: 'Fog' },
    51: { icon: 'icon-drizzle.webp',       label: 'Drizzle' },
    53: { icon: 'icon-drizzle.webp',       label: 'Drizzle' },
    55: { icon: 'icon-drizzle.webp',       label: 'Drizzle' },
    56: { icon: 'icon-drizzle.webp',       label: 'Freezing Drizzle' },
    57: { icon: 'icon-drizzle.webp',       label: 'Freezing Drizzle' },
    61: { icon: 'icon-rain.webp',          label: 'Rain' },
    63: { icon: 'icon-rain.webp',          label: 'Rain' },
    65: { icon: 'icon-rain.webp',          label: 'Heavy Rain' },
    66: { icon: 'icon-rain.webp',          label: 'Freezing Rain' },
    67: { icon: 'icon-rain.webp',          label: 'Freezing Rain' },
    71: { icon: 'icon-snow.webp',          label: 'Snow' },
    73: { icon: 'icon-snow.webp',          label: 'Snow' },
    75: { icon: 'icon-snow.webp',          label: 'Heavy Snow' },
    77: { icon: 'icon-snow.webp',          label: 'Snow Grains' },
    80: { icon: 'icon-rain.webp',          label: 'Rain Showers' },
    81: { icon: 'icon-rain.webp',          label: 'Rain Showers' },
    82: { icon: 'icon-rain.webp',          label: 'Violent Rain Showers' },
    85: { icon: 'icon-snow.webp',          label: 'Snow Showers' },
    86: { icon: 'icon-snow.webp',          label: 'Snow Showers' },
    95: { icon: 'icon-storm.webp',         label: 'Thunderstorm' },
    96: { icon: 'icon-storm.webp',         label: 'Thunderstorm' },
    99: { icon: 'icon-storm.webp',         label: 'Thunderstorm' },
};

export function getWeatherInfo(code) {
    return weatherCodeMap[code] || { icon: 'icon-overcast.webp', label: 'Unknown' };
}