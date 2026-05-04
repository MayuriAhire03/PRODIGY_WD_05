const apiKey = "0872f97fc54d157006594eca389acd00";

function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (!city) {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            console.log(data); 

           
            if (data.cod != 200) {
                alert(data.message);
                return;
            }

            
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText = data.main.temp + " °C";
            document.getElementById("desc").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
            document.getElementById("wind").innerText = "Wind: " + data.wind.speed + " km/h";

           
            setIcon(data.weather[0].main);
        })
        .catch(error => {
            alert("Error: " + error.message);

            
            document.getElementById("cityName").innerText = "--";
            document.getElementById("temp").innerText = "--";
            document.getElementById("desc").innerText = "--";
            document.getElementById("humidity").innerText = "--";
            document.getElementById("wind").innerText = "--";
            document.getElementById("icon").innerText = "❓";
        });
}


function setIcon(condition) {

    const icon = document.getElementById("icon");

    if (condition === "Clear") icon.innerText = "☀️";
    else if (condition === "Clouds") icon.innerText = "☁️";
    else if (condition === "Rain") icon.innerText = "🌧️";
    else if (condition === "Thunderstorm") icon.innerText = "⛈️";
    else if (condition === "Snow") icon.innerText = "❄️";
    else if (condition === "Mist" || condition === "Fog") icon.innerText = "🌫️";
    else icon.innerText = "🌍";
}