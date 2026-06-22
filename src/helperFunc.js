export function clearContainer() {
    const infoContainer = document.querySelector("#infoContainer");

    while (infoContainer.firstChild) {
        infoContainer.removeChild(infoContainer.firstChild);
    }
};

export function getSearchLocation(countryName, cityName) {
    const name1 = countryName.split(" ");
    const name2 = cityName.split(" ");

    countryName = name1.map((word) => {
        return word[0].toUpperCase() + word.slice(1).toLowerCase();
    }).join(" ");

    cityName = name2.map((word) => {
        return word[0].toUpperCase() + word.slice(1).toLowerCase();
    }).join(" ");


    return `${countryName}, ${cityName}`;
};

export function appendInfoDiv(info1, info2, appendContainer) {
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    h3.textContent = info1;
    p.textContent = info2;
    div.classList = "infoDataDiv";
    div.append(h3, p);
    appendContainer.append(div);
}