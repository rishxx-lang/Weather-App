async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "a528999aee834028ac1184502260403";

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            document.getElementById("result").innerHTML = "City not found!";
        } else {
            document.getElementById("result").innerHTML =
                `<h3>${data.location.name}, ${data.location.country}</h3>
                 <p>Temperature: ${data.current.temp_c}°C</p>
                 <p>Condition: ${data.current.condition.text}</p>`;
        }

    } catch (error) {
        document.getElementById("result").innerHTML = "Something went wrong!";
    }
}