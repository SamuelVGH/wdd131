// PHOTOGRAPH DATA

const photographs = [
    // portait
    {
        id: 1,
        title: "Quiet Reflection",
        category: "candid",
        categoryLabel: "Candid Portraits",
        image: "images/DSC04383.jpg",
        description: "Candid portrait of a man smiling warmly while holding a blue book."
    },
    {
        id: 2,
        title: "Open Arms",
        category: "candid",
        categoryLabel: "Candid Portraits",
        image: "images/friendly.JPG",
        description: "A welcoming man standing on a tree-lined walkway with arms outstretched."
    },
    {
        id: 3,
        title: "Unaware",
        category: "candid",
        categoryLabel: "Candid Portraits",
        image: "images/DSC00373.JPG",
        description: "Close-up candid portrait of a young man in a white shirt looking thoughtfully."
    },
    {
        id: 4,
        title: "Between Moments",
        category: "candid",
        categoryLabel: "Candid Portraits",
        image: "images/DSC09987.JPG",
        description: "Young man absorbed in thought outdoors under dappled sunlight."
    },
    {
        id: 5,
        title: "Steady Gaze",
        category: "candid",
        categoryLabel: "Candid Portraits",
        image: "images/DSC01425.JPG",
        description: "Candid street portrait of a young man standing in an open plaza."
    },
    {
        id: 6,
        title: "Afternoon Pause",
        category: "candid",
        categoryLabel: "Candid Portraits",
        image: "images/DSC00339.JPG",
        description: "Candid portrait of a young man speaking outdoors near red brick steps."
    },

    // street
    {
        id: 7,
        title: "Tending the Garden",
        category: "everyday",
        categoryLabel: "Everyday & Labor",
        image: "images/garderner.JPG",
        description: "Gardener caring for vibrant flower beds in a public park."
    },
    {
        id: 8,
        title: "High Branches",
        category: "everyday",
        categoryLabel: "Everyday & Labor",
        image: "images/cutting tree.JPG",
        description: "Worker pruning branches surrounded by green foliage."
    },
    {
        id: 9,
        title: "Morning Grounds",
        category: "everyday",
        categoryLabel: "Everyday & Labor",
        image: "images/DSC00103.JPG",
        description: "Groundskeeper working quietly along a shaded walkway."
    },
    {
        id: 10,
        title: "City Transit",
        category: "everyday",
        categoryLabel: "Everyday & Labor",
        image: "images/DSC00355.JPG",
        description: "Worker walking across an urban street during daily routines."
    },
    {
        id: 11,
        title: "On the Move",
        category: "everyday",
        categoryLabel: "Everyday & Labor",
        image: "images/working.jpg",
        description: "Candid view of a worker carrying equipment past sunlit greenery."
    },
    {
        id: 12,
        title: "Stillness on the Ledge",
        category: "everyday",
        categoryLabel: "Everyday & Labor",
        image: "images/pigeon.JPG",
        description: "A solitary pigeon resting quietly on a stone ledge."
    },

    // moments
    {
        id: 13,
        title: "Conversations on the Bench",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC01101.JPG",
        description: "Two companions deep in conversation on a park bench."
    },
    {
        id: 14,
        title: "Milestone in White",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC09974.JPG",
        description: "Family and companions gathered in a doorway celebrating a special occasion."
    },
    {
        id: 15,
        title: "Shared Table",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC00018.JPG",
        description: "Candid moment around a table filled with food and conversation."
    },
    {
        id: 16,
        title: "Animated Exchange",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC00022.JPG",
        description: "Two people talking expressively indoors during a gathering."
    },
    {
        id: 17,
        title: "Living Room Stories",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC00109.JPG",
        description: "Small group seated together sharing a warm conversation."
    },
    {
        id: 18,
        title: "Notes Together",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC00146.JPG",
        description: "Two young men reading and discussing notes side by side."
    },
    {
        id: 19,
        title: "Under the Hat",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC00300.JPG",
        description: "Lighthearted outdoor conversation with a wide-brimmed hat."
    },
    {
        id: 20,
        title: "Walking in Step",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC01411.JPG",
        description: "Group of friends walking together through a busy courtyard."
    },
    {
        id: 21,
        title: "Street Crossing",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC04266.jpg",
        description: "Candid street scene capturing passersby in conversation."
    },
    {
        id: 22,
        title: "Doorway Greeting",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC05064.JPG",
        description: "Three companions talking together in a bright doorway."
    },
    {
        id: 23,
        title: "Garden Bench",
        category: "community",
        categoryLabel: "Community",
        image: "images/DSC09972.JPG",
        description: "Quiet moment shared on a bench surrounded by trees."
    }
];


const galleryGrid = document.querySelector("#gallery-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const favoriteCount = document.querySelector("#favorite-count");



let favorites = JSON.parse(localStorage.getItem("lensFavorites")) || [];

let currentFilter = "all";

// to save

function saveFavorites() {
    localStorage.setItem("lensFavorites", JSON.stringify(favorites));
    updateFavoriteCount();
}



function updateFavoriteCount() {
    if (favoriteCount) {
        favoriteCount.textContent = `${favorites.length}`;
    }
}

// displaaaaaaaaay

function displayPhotographs(photoList) {
    if (!galleryGrid) {
        return;
    }

    if (photoList.length === 0) {
        galleryGrid.innerHTML = `
            <p class="empty-message">
                No photographs found in this collection.
            </p>
        `;
        return;
    }

    galleryGrid.innerHTML = photoList.map((photo) => {
        const isFavorite = favorites.includes(photo.id);

        return `
            <article class="photo-card">
                <img
                    src="${photo.image}"
                    alt="${photo.description}"
                    loading="lazy">

                <div class="photo-info">
                    <div>
                        <h3>${photo.title}</h3>
                        <p>${photo.categoryLabel}</p>
                    </div>

                    <button
                        class="favorite-btn ${isFavorite ? "selected" : ""}"
                        data-id="${photo.id}"
                        aria-label="${isFavorite ? "Remove" : "Add"} ${photo.title} ${isFavorite ? "from" : "to"} favorites"
                        aria-pressed="${isFavorite}">
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>
            </article>
        `;
    }).join("");
}


function filterPhotographs(category) {
    currentFilter = category;

    let filteredPhotos;

    if (category === "all") {
        filteredPhotos = photographs;
    } else if (category === "favorites") {
        filteredPhotos = photographs.filter((photo) => {
            return favorites.includes(photo.id);
        });
    } else {
        filteredPhotos = photographs.filter((photo) => {
            return photo.category === category;
        });
    }

    displayPhotographs(filteredPhotos);
}



function updateActiveButton(category) {
    filterButtons.forEach((button) => {
        button.classList.remove("active");

        if (button.dataset.filter === category) {
            button.classList.add("active");
        }
    });
}



filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        updateActiveButton(selectedCategory);
        filterPhotographs(selectedCategory);
    });
});


if (galleryGrid) {
    galleryGrid.addEventListener("click", (event) => {
        const favoriteButton = event.target.closest(".favorite-btn");

        if (!favoriteButton) {
            return;
        }

        const photoId = Number(favoriteButton.dataset.id);

        if (favorites.includes(photoId)) {
            favorites = favorites.filter((id) => id !== photoId);
        } else {
            favorites.push(photoId);
        }

        saveFavorites();
        filterPhotographs(currentFilter);
    });
}



const urlParameters = new URLSearchParams(window.location.search);
const requestedCategory = urlParameters.get("category");

const validCategories = photographs.map((photo) => photo.category);

if (
    requestedCategory &&
    (validCategories.includes(requestedCategory) || requestedCategory === "all")
) {
    updateActiveButton(requestedCategory);
    filterPhotographs(requestedCategory);
} else {
    filterPhotographs("all");
}

updateFavoriteCount();