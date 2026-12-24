console.log("Js work"); 

let weatherSearch = document.querySelector(".weather__search");
let weatherInput = document.querySelector(".weather__input");

let weatherBtn = document.querySelector(".weather__btn");
let weatherMessage = document.querySelector(".weather__message");

let weatherCity = document.querySelector(".weather__city");
let weatherTemperature = document.querySelector(".weather__temperature");

let weatherCondition = document.querySelector(".weather__condition");
let weatherHumidity = document.querySelector(".weather__humidity");

let weatherWind = document.querySelector(".weather__wind");
let weatherFeels = document.querySelector(".weather__feels");

let weatherIcon = document.querySelector(".weather__icon");

async function getWeather(){
    weatherMessage.textContent = "";
    if(weatherInput.value.trim() === ""){
        weatherMessage.textContent = "Please enter a city!";
        return;
    }

    try{
        let city = weatherInput.value.trim();
        let url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Request failed!");
        }

        let data = await response.json();
        if (!data.results || data.results.length === 0) {
            weatherMessage.textContent = "City not found!";
            return;
        }

        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;

        let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;

        let weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Request failed!");
        }

        let weatherData = await weatherResponse.json();

        console.log(weatherData);

        let temperature = weatherData.current.temperature_2m;
        let humidity = weatherData.current.relative_humidity_2m;
        let feelsLike = weatherData.current.apparent_temperature;
        let windSpeed = weatherData.current.wind_speed_10m;
        let weatherCode = weatherData.current.weather_code;
        let icon = getWeatherIcon(weatherCode);
        weatherIcon.textContent = icon;

        let condition = getWeatherCondition(weatherCode);
        weatherCondition.textContent = condition;
        console.log(condition);


        console.log(temperature,humidity,feelsLike,windSpeed,weatherCode);

        weatherTemperature.textContent = temperature + "°C";
        weatherHumidity.textContent = humidity + "%";
        weatherFeels.textContent = feelsLike + "°C";
        weatherWind.textContent = windSpeed + " km/h";
        weatherCity.textContent = data.results[0].name;


    }catch(error){
        weatherMessage.textContent = "Something went wrong!";
        console.log(error);
    };
    
    
    
}

function getWeatherCondition(weatherCode) {
    switch (weatherCode) {
        case 0:
            return "Clear sky";

        case 1:
            return "Mainly clear";
            // Переважно ясно

        case 2:
            return "Partly cloudy";
        
        case 3:
            return "Overcast";
            // Хмарно

        case 45:
        case 48:
            return "Fog";
            // Туман

        case 51:
        case 53:
        case 55:
            return "Drizzle";
            // Мряка
        
        case 61:
        case 63:
        case 65:
            return "Rain";

        case 71:
        case 73:
        case 75:
            return "Snow";

        case 80:
        case 81:
        case 82:
            return "Rain showers";

        case 95:
        case 96:
        case 99:
            return "Thunderstorm";

        default:
            return "Unknown weather";
    }
}

function getWeatherIcon(weatherCode){
    switch (weatherCode) {
        case 0:
            return "☀️";

        case 1:
            return "🌤️";

        case 2:
            return "⛅";

        case 3:
            return "☁️";

        case 45:
        case 48:
            return "🌫️";
            // Туман

        case 51:
        case 53:
        case 55:
            return "🌦️";
            // Мряка
        
        case 61:
        case 63:
        case 65:
            return "🌧️";

        case 71:
        case 73:
        case 75:
            return "❄️";

        case 80:
        case 81:
        case 82:
            return "🌦️";

        case 95:
        case 96:
        case 99:
            return "⛈️";

        default:
            return "🌡️";
    }
}

weatherSearch.addEventListener("submit", function(event){
    event.preventDefault();
    getWeather();
});