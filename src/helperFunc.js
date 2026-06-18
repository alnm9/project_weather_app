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
        return word[0].toUpperCase() + word.slice(1)
    }).join(" ");

    cityName = name2.map((word) => {
        return word[0].toUpperCase() + word.slice(1);
    }).join(" ");


    return `${countryName}, ${cityName}`;
};