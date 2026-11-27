
const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },

    {
        templeName: "Puebla Mexico",
        location: "Puebla, mexico",
        dedicated: "2024, May, 19",
        area: 35865,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/42fe168daf1b11eeafb4eeeeac1e9006b9466aaa/pct:0,12.4,100,75.1/!1024%2C576/0/default"
    },
    {
        templeName: "Tijuana Mexico",
        location: "Tijuana, Mexico",
        dedicated: "2015, Dec, 13",
        area: 33367,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/d3082bac914b5045a3b1517b6fa25c587bf5fd42/full/800%2C/0/default"
    },
    {
        templeName: "Guadalajara Mexico",
        location: "Guadalajara, Mexico",
        dedicated: "2001, April, 29",
        area: 10700,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/a1fb15c2f9532c712eaa069cdfd9d23c63f910d9/full/800%2C/0/default"
    }
];

// Select the temple container
const templeContainer = document.querySelector("#temple-container");

// Function to display temples
function displayTemples(templeList) {

    // Clear previous temples
    templeContainer.innerHTML = "";

    // Loop through the array
    templeList.forEach((temple) => {

        // Create a temple card
        const card = document.createElement("section");

        // Create the temple name
        const name = document.createElement("h3");
        name.textContent = temple.templeName;

        // Create location
        const location = document.createElement("p");
        location.textContent = `Location: ${temple.location}`;

        // Create dedication date
        const dedicated = document.createElement("p");
        dedicated.textContent = `Dedicated: ${temple.dedicated}`;

        // Create temple area
        const area = document.createElement("p");
        area.textContent = `Area: ${temple.area.toLocaleString()} sq ft`;

        // Create temple image
        const image = document.createElement("img");
        image.src = temple.imageUrl;
        image.alt = temple.templeName;
        image.loading = "lazy";

        // Add elements to the card
        card.appendChild(name);
        card.appendChild(location);
        card.appendChild(dedicated);
        card.appendChild(area);
        card.appendChild(image);

        // Add card to the page
        templeContainer.appendChild(card);
    });
}

// Filter functions
function filterTemples(filter) {

    let filteredTemples = temples;

    if (filter === "old") {
        filteredTemples = temples.filter((temple) =>
            Number(temple.dedicated.split(",")[0]) < 1900
        );
    }

    else if (filter === "new") {
        filteredTemples = temples.filter((temple) =>
            Number(temple.dedicated.split(",")[0]) > 2000
        );
    }

    else if (filter === "large") {
        filteredTemples = temples.filter((temple) =>
            temple.area > 90000
        );
    }

    else if (filter === "small") {
        filteredTemples = temples.filter((temple) =>
            temple.area < 10000
        );
    }

    displayTemples(filteredTemples);
}

// Navigation menu events
document.querySelectorAll("nav a").forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const filter = link.dataset.filter;

        filterTemples(filter);
    });
});

// Display all temples when page loads
displayTemples(temples);

// Footer current year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Footer last modified
document.querySelector("#lastModified").textContent =
    `Last Modification: ${document.lastModified}`;
