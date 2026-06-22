import { format } from "date-fns";
import { appendInfoDiv } from "./helperFunc.js";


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

    currentTemp.textContent = `${Math.round(tempObj.currentConditions.temp)}°C`;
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
    const additionalInfoContainer = document.createElement("div");

    additionalInfoContainer.classList = "additionalInfo1";

    appendInfoDiv("Feels Like:", `${addObj.currentConditions.feelslike}°C`, additionalInfoContainer);
    appendInfoDiv("Humidity:", `${addObj.currentConditions.humidity}`, additionalInfoContainer);
    appendInfoDiv("Pressure:", `${addObj.currentConditions.pressure}`, additionalInfoContainer);


    infoContainer.append(additionalInfoContainer);

}



async function showNextDaysInfo(location) {
    const daysObj = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=tempmax,tempmin,icon,datetime`);

    const infoContainer = document.querySelector("#infoContainer");
    const daysContainer = document.createElement("div");
    daysContainer.classList = "additionalInfo2";



    for (let i = 1; i <= 5; i++) {
        const dayDiv = document.createElement("div");
        const day = document.createElement("p");
        const dayIcon = document.createElement("img");
        const minTemp = document.createElement("p");
        const maxTemp = document.createElement("p");
        const tempBar = document.createElement("span");
        const dayTempDiv = document.createElement("div");

        dayDiv.classList = "dayDiv";
        dayIcon.classList = "dayIcon";
        tempBar.classList = "tempBar";
        dayTempDiv.classList = "dayTempDiv";

        day.textContent = `${format((daysObj.days[i].datetime), "EEEE")}`;
        minTemp.textContent = `${Math.round(daysObj.days[i].tempmin)}°C`;
        maxTemp.textContent = `${Math.round(daysObj.days[i].tempmax)}°C`;

        let iconName = daysObj.days[i].icon;
        const iconObj = await import(`./assets/icons/${iconName}.svg`, { with: { type: "svg" }, });
        dayIcon.src = iconObj.default;

        dayTempDiv.append(minTemp, tempBar, maxTemp);
        dayDiv.append(day, dayIcon, dayTempDiv);
        daysContainer.append(dayDiv);

    }

    infoContainer.append(daysContainer);

}

export { showTodayConditions, showTodayTemp, showAdditionalInfo, showNextDaysInfo }