const searchInput = document.getElementById('search');
const searchBtn = document.getElementById('search-btn');
const clearBtn = document.getElementById('clear-btn');
const searchResult = document.getElementById('search-result');
const searchBar = document.getElementById('search-bar');

let query = "";
let travelData = null;

fetch("./travel_recommendation_api.json")
  .then(res => res.json())
  .then(data => {
    travelData = data;
    console.log("Data loaded:", travelData);
  })
  .catch(err => console.error("Error loading JSON:", err));



function searchDestination () {
    const q = query.toLowerCase();
    const result = [];

    //Data not loaded 
    if(!travelData) {
        console.log("Data not loaded!");
        return;
    }

    //Search by city
    travelData.countries.forEach(country => {
        country.cities.forEach(city => {
            if (city.name.toLowerCase().trim().includes(q)) {
                result.push({
                    type: "city",
                    ...city,
                })
            }
            console.log(result);
            renderCards(result);
        })
    })

    //Search by temple
    travelData.temples.forEach(temple => {
        if(temple.name.toLowerCase().trim().includes(q)) {
            result.push({
                type: "temple",
                ...temple,
            })
        }
        console.log(result);
        renderCards(result);
    })

    //Search by beach
    travelData.beaches.forEach(beach => {
        if(beach.name.toLowerCase().trim().includes(q)) {
            result.push({
                type: "beach",
                ...beach
            })
        }
        console.log(result);
        renderCards(result);
    })
}

function renderCards (result) {

    if (!Array.isArray(result) || result.length === 0) {
        searchResult.innerHTML = `
            <div class="no-result">
                <p>No results found.</p>
            </div>
        `;
        return;
    }

    searchResult.innerHTML = "";

        result.forEach((item) => {
        searchResult.innerHTML += `
            <div class="result-card">
                <img class="result-img" src="${item.imageUrl ?? ''}"/>
                <div class="result-info">
                    <p class="result-title">${item.name}</p>
                    <p class="result-des">${item.description ?? 'No Description'}</p>
                    <a class="result-btn" target="_blank" href="${item.visit}">${item.visit ? "Visit" : "X"}</a>
                </div>
            </div>
        `;
    });

};

function clearCards () {
    searchInput.value = "";
    searchResult.innerHTML = "";
    searchResult.style.animation = "wipe-out 1s";
    searchResult.style.display = "none";
};

searchBtn.addEventListener('click', () => {
    query = searchInput.value.trim();
    searchDestination(query);
    searchResult.style.animation = "wipe-in 1s"
    searchResult.style.display = "flex";
});

clearBtn.addEventListener('click', () => {
    clearCards();
});
