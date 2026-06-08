import "./styles.css";



async function getData(location) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=tempmax,tempmin,temp,feelslike,humidity,icon,conditions,pressure`);
        return response.json();
    } catch (err) {
        console.log(err);
    }
}

const searchBar = document.querySelector("#searchBar");
const searchBtn = document.querySelector("#searchBtn");
const addressInfo = document.querySelector("#address");
const conditionsInfo = document.querySelector("#conditions");
const currentTemp = document.querySelector("#currentTemp");
const minMaxTemp = document.querySelector("#minMaxTemp");

searchBtn.addEventListener("click", () => {
    let city = searchBar.value;
    getData(city)
        .then((result) => {
            addressInfo.textContent = result.address;
            conditionsInfo.textContent = result.currentConditions.conditions;
            currentTemp.textContent = `${result.currentConditions.temp}°C`
            minMaxTemp.textContent = `${result.days[0].tempmin}°C - ${result.days[0].tempmax}°C`
        })

})