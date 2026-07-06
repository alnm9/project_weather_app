import "./styles.css";

import { showContent, switchContent } from "./fetchFunc.js";
import { clearContainer, getSearchLocation } from "./helperFunc.js";


const countryBar = document.querySelector("#country");
const cityBar = document.querySelector("#city");
const switchBtn = document.querySelector("#switchInput");
const form = document.querySelector("form");
const introContent = document.querySelector("#welcomeMessage");


form.addEventListener("submit", (e) => {
    e.preventDefault();
    introContent.style.display = "none";

    let city = cityBar.value;
    let country = countryBar.value;
    let location = getSearchLocation(country, city);

    switchBtn.checked = false;
    clearContainer();
    showContent(location);
})

switchBtn.addEventListener("change", () => {
    const location = document.querySelector("#address").textContent;
    clearContainer();
    switchContent(location, switchBtn);
});



