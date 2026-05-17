const searchBtn = document.getElementById('searchBtn');
const city_input = document.getElementById('city-input');
const weather_cards_container = document.getElementById('weather-cards-container');

searchBtn.addEventListener('click', () => {
    if (city_input.value.trim() !== "") getWeather(city_input.value);
});

city_input.addEventListener('keydown', (e)=> {
    if (e.key === 'Enter' && city_input.value.trim() !== "") getWeather(city_input.value);
});

function getWeatherDetails(code) {
    if (code === 0) return {text:'მოწმენდილი ცა', icon: "fa-sun", color: "#fcc419"};
    if (code >= 1 && code <= 3) return {text: "ნაწილობრივ ღრუბლიანი", icon: "fa-cloud-sun", color: "#e9ecef"};
    if (code >= 45 && code <= 48) return { text: "ნიაღვარი / ნისლი", icon: "fa-smog", color: "#ced4da" };
    if (code >= 51 && code <= 55) return {text: "ჟინჟღლი", icon: "fa-cloud-rain", color: "#74c0fc"};
    if (code >= 61 && code <= 65) return {text: "წვიმა", icon: "fa-cloud-showers-heavy", color: "#4dabf7"};
    if (code >= 71 && code <= 77) return { text: "თოვლი", icon: "fa-snowflake", color: "#a5d8ff" };
    if (code >= 80 && code <= 82) return { text: "ძლიერი წვიმა", icon: "fa-cloud-showers-water", color: "#3b5bdb" };
    if (code >= 95 && code <= 99) return { text: "ჭექა-ქუხილი", icon: "fa-cloud-bolt", color: "#fcc419" };

    return { text: "მიმდინარე ამინდი", icon: "fa-cloud", color: "#ffffff" };
}

async function getWeather (city) {
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();
    
        if(!geoData.results || geoData.results.length === 0) {
            alert('ქალაქი ვერ მოიძებნა!');
            return;
        }
        
        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const exactCityName = geoData.results[0].name;
    
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();
    
        const temp = Math.round(weatherData.current.temperature_2m);
        
        // 🌟 ჩაემატა გამოტოვებული კოდი და details ცვლადი!
        const code = weatherData.current.weather_code;
        const details = getWeatherDetails(code);
    
        // 🌟 გასწორდა HTML ტეგი <p class="info"> ბოლოში
        weather_cards_container.innerHTML = `
            <div class="weather-card">
                <h2>${exactCityName}</h2>
                <i class="fa-solid ${details.icon} weather-icon-main" style="color: ${details.color}; font-size: 4rem; margin: 15px 0; display: block;"></i>
                <h1 class="temperature">${temp}°C</h1>
                <p class="info">${details.text}</p>
            </div>`;
            
        } catch (error) {
            console.error("შეცდომაა:", error);
        }
}
