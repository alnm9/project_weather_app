import { showTodayTemp, showTodayConditions, showAdditionalInfo, showNextDaysInfo } from "./populateFunc.js";

async function loadData(url) {
    try {
        const response = await fetch(url);
        return response.json();
    } catch (err) {
        alert(err);
        console.log(err);
    }
};

async function loadContent(location) {
    const todayTemp = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=tempmax,tempmin,temp`);
    const todayConditions = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=icon,conditions,address`);
    const additionalInfo = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=feelslike,humidity,pressure`);

    return Promise.all([todayTemp, todayConditions, additionalInfo]);
}


async function showContent(location) {

    await loadContent(location).then((values) => {
        showTodayTemp(values[0]);
        showTodayConditions(values[1]);
        showAdditionalInfo(values[2]);
    });

}

async function switchContent(location, switcher) {

    if (switcher.checked) {
        const daysInfo = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=tempmax,tempmin,icon,datetime`);
        showNextDaysInfo(daysInfo);

    } else {
        const additionalInfo = await loadData(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today/next5days?unitGroup=metric&key=8YHDBNNZAQQHR9HM62ZB4FGC4&contentType=json&elements=feelslike,humidity,pressure`);
        showAdditionalInfo(additionalInfo);
    }
}

export { loadData, loadContent, showContent, switchContent }