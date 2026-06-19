import "./styles.css";
import { showTodayTemp, showTodayConditions, showAdditionalInfo, showNextDaysInfo } from "./fetchFunc.js";
import { clearContainer, getSearchLocation } from "./helperFunc.js";


const countryBar = document.querySelector("#country");
const cityBar = document.querySelector("#city");
const switchBtn = document.querySelector("#switchInput");
const form = document.querySelector("form");


form.addEventListener("submit", (e) => {
    e.preventDefault();

    let city = cityBar.value;
    let country = countryBar.value;
    let location = getSearchLocation(country, city);

    switchBtn.checked = false;
    clearContainer();
    showTodayTemp(location);
    showTodayConditions(location);
    showAdditionalInfo(location);
})


switchBtn.addEventListener("change", () => {
    const location = document.querySelector("#address").textContent;
    clearContainer();
    if (switchBtn.checked) {
        showNextDaysInfo(location);
    } else {
        showAdditionalInfo(location);
    }
});

