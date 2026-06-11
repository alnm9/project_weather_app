import "./styles.css";
import { showTodayTemp, showTodayConditions, showAdditionalInfo, showNextDaysInfo, clearContainer } from "./fetchFunc.js";


const searchBar = document.querySelector("#searchBar");
const searchBtn = document.querySelector("#searchBtn");
const switchBtn = document.querySelector("#switchInput");



searchBtn.addEventListener("click", () => {
    let city = searchBar.value;
    switchBtn.checked = false;
    clearContainer();
    showTodayTemp(city);
    showTodayConditions(city);
    showNextDaysInfo(city);
});

switchBtn.addEventListener("change", () => {
    let city = searchBar.value;
    clearContainer();
    if (switchBtn.checked) {
        showAdditionalInfo(city);
    } else {
        showNextDaysInfo(city);
    }
});

