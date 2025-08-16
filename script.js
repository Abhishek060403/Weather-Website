const apiKey="c356b95695a2fa0b449078f26ad22fae";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon= document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response=await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data= await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+ " %";
    document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";

    if(data.weather[0].main.toLowerCase()=="clouds"){
        weatherIcon.src="images/clouds.png";
    }
    else if(data.weather[0].main=="clear"){
        weatherIcon.src="images/clear.png";
    }
    else if(data.weather[0].main.toLowerCase()=="rain"){
        weatherIcon.src="images/rain.png";
    }
    else if(data.weather[0].main.toLowerCase()=="drizzle"){
        weatherIcon.src="images/drizzle.png";
    }
    else if(data.weather[0].main.toLowerCase()=="mist"){
        weatherIcon.src="images/mist.png";
    }
    else {
        weatherIcon.src = "images/rain.png";
    }
    
}
searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})



checkWeather();

