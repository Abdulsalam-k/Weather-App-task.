import { getWeatherEmoji } from "./helpers";
import { getWeatherData } from "./services";

const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");

const apiKey = "139f4697054d626717a3bfd333e36dc1"

weatherForm.addEventListener("submit",  async event => {
    event.preventDefault();

    const city = cityInput.value.trim();
    if(city){

        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);

            
        }

        catch(error){
            console.log(error);

            displayError("could not fetch data.");
        }
    }

    else{
        displayError("please enter a city.");
    }
});

function displayWeatherInfo(data){

    const {
        name: city,
        main: {temp, humidity},
        weather:[{description, id}]
    } = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");



    cityDisplay.textContent = city;
    tempDisplay.textContent = `${temp}°C`;
    humidityDisplay.textContent = `Hummidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);
}

function displayError(message){
    card.textContent = "";
    card.style.display = "flex";

    const errorDisplay = document.createElement("p");

    errorDisplay.textContent = message;

    errorDisplay.classList.add("errorDisplay");

    card.appendChild(errorDisplay);
}





