async function getWeatherData(city) {
	const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

	const response = await fetch(apiUrl);

	if (!response.ok) {
		throw new Error("Could not fetch weather.");
	}

	return await response.json();
}

export { getWeatherData };
