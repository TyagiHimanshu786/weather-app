const apikey = "38b2025ce3191cfa8221eb4096d866bf";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkweather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
  
  if(response.status == 404 || response.status == 400){
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  }
  else{
     const data = await response.json();

    

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/hr";

const condition = data.weather[0].main.toLowerCase();

    if(data.weather[0].main === "clouds"){
        weatherIcon.src ="images/clouds.png";
    }
    else if(data.weather[0].main === "clear"){
        weatherIcon.src ="images/clear.png";
    }
    else if(data.weather[0].main === "Rain"){
        weatherIcon.src ="images/rain.png";
    }
    else if(data.weather[0].main === "Drizzle"){
        weatherIcon.src ="images/drizzle.png";
    }
    else if(data.weather[0].main === "Mist"){
        weatherIcon.src ="images/mist.png";
    }



    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";  
}
  
   
}



searchbtn.addEventListener("click", () => {
  const city = searchbox.value.trim();
 
  checkweather(city);
});

