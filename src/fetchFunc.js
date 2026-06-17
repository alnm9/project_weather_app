import { format } from "date-fns";

function clearContainer() {
    const infoContainer = document.querySelector("#infoContainer");

    while (infoContainer.firstChild) {
        infoContainer.removeChild(infoContainer.firstChild);
    }
}

async function loadData(url) {
    try {
        const response = await fetch(url);
        return response.json();
    } catch (err) {
        alert(err);
        console.log(err);
    }
};



async function showTodayTemp(location) {
    const tempObj = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=tempmax,tempmin,temp`);


    const currentTemp = document.querySelector("#currentTemp");
    const minMaxTemp = document.querySelector("#minMaxTemp");

    currentTemp.textContent = `Current: ${Math.round(tempObj.currentConditions.temp)}°C`;
    minMaxTemp.textContent = `${Math.round(tempObj.days[0].tempmin)}°C - ${Math.round(tempObj.days[0].tempmax)}°C`;

}


async function showTodayConditions(location) {

    const conditionsObj = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=icon,conditions,address`);


    const addressInfo = document.querySelector("#address");
    const conditionsInfo = document.querySelector("#conditions");
    const todayIcon = document.querySelector("#todayIcon");


    addressInfo.textContent = conditionsObj.address;
    conditionsInfo.textContent = conditionsObj.currentConditions.conditions;

    let imgName = conditionsObj.currentConditions.icon;
    const imgUrl = await import(`./assets/icons/${imgName}.svg`, { with: { type: "svg" }, });
    todayIcon.src = imgUrl.default;

}




async function showAdditionalInfo(location) {

    const addObj = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=feelslike,humidity,pressure`);


    const infoContainer = document.querySelector("#infoContainer");
    const addInfoContainer = document.createElement("div");
    const feelslikeTemp = document.createElement("p");
    const humidityInfo = document.createElement("p");
    const pressureInfo = document.createElement("p");



    feelslikeTemp.textContent = `Feels Like: ${addObj.currentConditions.feelslike}°C`;
    humidityInfo.textContent = `Humidity: ${addObj.currentConditions.humidity}`;
    pressureInfo.textContent = `Pressure: ${addObj.currentConditions.pressure}`;


    addInfoContainer.classList = "additionalInfo";

    addInfoContainer.append(feelslikeTemp, humidityInfo, pressureInfo);
    infoContainer.append(addInfoContainer);

}



async function showNextDaysInfo(location) {
    const daysObj = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=tempmax,tempmin,icon,datetime`);

    const infoContainer = document.querySelector("#infoContainer");
    const daysContainer = document.createElement("div");
    daysContainer.classList = "daysContainer";



    for (let i = 1; i <= 5; i++) {
        const dayDiv = document.createElement("div");
        const day = document.createElement("p");
        const dayIcon = document.createElement("img");
        const minTemp = document.createElement("p");
        const maxTemp = document.createElement("p");
        const tempBar = document.createElement("span");

        dayDiv.classList = "dayDiv";
        dayIcon.classList = "dayIcon";
        tempBar.classList = "tempBar";


        day.textContent = `${format((daysObj.days[i].datetime), "EEEE")}`;
        minTemp.textContent = `${Math.round(daysObj.days[i].tempmin)}°C`;
        maxTemp.textContent = `${Math.round(daysObj.days[i].tempmax)}°C`;

        let iconName = daysObj.days[i].icon;
        const iconObj = await import(`./assets/icons/${iconName}.svg`, { with: { type: "svg" }, });
        dayIcon.src = iconObj.default;

        dayDiv.append(day, dayIcon, minTemp, tempBar, maxTemp);
        daysContainer.append(dayDiv);

    }

    infoContainer.append(daysContainer);

}

export { showTodayConditions, showTodayTemp, showAdditionalInfo, showNextDaysInfo, clearContainer }