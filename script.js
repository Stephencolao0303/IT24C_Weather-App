// Replace with your OpenWeather API key
const OPENWEATHER_API_KEY = "96bc625a9a03c36253c2ea64cba0f9e3";


const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const tempEl = document.getElementById('temp');
const descEl = document.getElementById('desc');
const detailsEl = document.getElementById('details');
const body = document.body;

// Function to fetch weather
async function fetchWeather(city) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`);
        const data = await res.json();

        if(data.cod !== 200) {
            alert(data.message);
            return;
        }

        // Update weather info
        tempEl.innerText = `${Math.round(data.main.temp)}°C`;
        descEl.innerText = data.weather[0].description;
        detailsEl.innerText = `Humidity: ${data.main.humidity}% | Wind: ${Math.round(data.wind.speed)} m/s`;

        // Change background based on weather
        const weatherMain = data.weather[0].main.toLowerCase();
        if(weatherMain.includes("cloud")) {
            body.style.backgroundImage = "url('images/cloudy.jpg')";
        } else if(weatherMain.includes("rain") || weatherMain.includes("drizzle") || weatherMain.includes("thunderstorm")) {
            body.style.backgroundImage = "url('images/rainy.jpg')";
        } else if(weatherMain.includes("mist") || weatherMain.includes("fog")) {
            body.style.backgroundImage = "url('images/mist.jpg')";
        } else {
            body.style.backgroundImage = "url('images/sunny.jpg')";
        }
        body.style.backgroundSize = "cover";
        body.style.backgroundPosition = "center";

    } catch (error) {
        console.error("Error fetching weather:", error);
        alert("Could not fetch weather data.");
    }
}

// Event listener
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if(city === "") {
        alert("Please enter a city name!");
        return;
    }
    fetchWeather(city);
});
