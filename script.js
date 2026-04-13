const api_key = "525445d534554f7c6a33003bfa8ef840"; 
const city = "Nairobi";
const base_url = "https://api.openweathermap.org/data/2.5/weather?q=";
const searchBox = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");
async function checkWeather(city){
    const response = await fetch(`${base_url}${city}&appid=${api_key}&units=metric`);
    const data = await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
}

searchBtn.addEventListener("click", (event) => {
    event.preventDefault();
    checkWeather(searchBox.value);
})
    

checkWeather(city);


