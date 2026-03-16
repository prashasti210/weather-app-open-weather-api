const apiKey = '4732dc6a624b1187df6a91d35c334148'; // Replace with your OpenWeatherMap API key
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const errorDiv = document.getElementById('error');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`${apiUrl}?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (response.ok) {
            displayWeather(data);
            hideError();
        } else {
            if (response.status === 404) {
                showError('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                showError('Invalid API key. Please check your OpenWeatherMap API key.');
            } else {
                showError('An error occurred. Please try again later.');
            }
            hideWeather();
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError('Network error. Please check your internet connection.');
        hideWeather();
    }
}

function displayWeather(data) {
    cityName.textContent = data.name;
    temperature.textContent = Math.round(data.main.temp);
    description.textContent = data.weather[0].description;
    humidity.textContent = data.main.humidity;
    weatherInfo.classList.remove('hidden');
}

function hideWeather() {
    weatherInfo.classList.add('hidden');
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function hideError() {
    errorDiv.classList.add('hidden');
}