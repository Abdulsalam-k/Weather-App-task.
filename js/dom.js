/* =========================================================
   dom.js
   Responsibility: look up every DOM element ONCE, here, and
   export them. Every other file imports what it needs from
   this file instead of calling querySelector itself. If an
   HTML class name ever changes, you only fix it in ONE place.
   ========================================================= */

export const searchForm  = document.querySelector('.searchForm');
export const searchInput = document.querySelector('.searchInput');

export const cityNameEl   = document.querySelector('.cityName');
export const dateEl        = document.querySelector('.date');
export const weatherIconEl = document.querySelector('.weatherIcon');
export const tempEl        = document.querySelector('.temp');

export const feelsLikeEl = document.querySelector('[data-stat="feelsLike"]');
export const humidityEl  = document.querySelector('[data-stat="humidity"]');
export const windEl      = document.querySelector('[data-stat="wind"]');
export const precipEl    = document.querySelector('[data-stat="precipitation"]');

export const dailyCardsEl = document.querySelector('.dailyCards');
export const hourlyListEl = document.querySelector('.hourlyList');

export const dayDropdownBtn   = document.querySelector('.dayDropdown');
export const dayDropdownLabel = document.querySelector('.dayDropdownLabel');
export const dayDropdownMenu  = document.querySelector('.dayDropdownMenu');

export const unitsBtn = document.querySelector('.unitsBtn');