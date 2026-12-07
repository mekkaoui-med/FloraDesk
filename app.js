import data from "./plants.json" with { type: "json" };
import { validateInput } from "./validation.js";
import { gitWeather, gitCoordonee } from "./api.js";

const plants = data.plants;
const plantsCards = document.getElementById("plants-cards");

getKpiS(plants);

function getKpiS(list) {
  //   console.log("KPI function called");
  //   console.log("Received data:", list);
  const reference = list.length;

  const units = list.reduce((acc, i) => {
    return acc + i.quantity;
  }, 0);
  const value = list.reduce((acc, i) => {
    return acc + i.price * i.quantity;
  }, 0);
  const stockCritique = list.filter((plant) => plant.quantity <= 5).length;
  document.getElementById("kpi-references").textContent = reference;
  document.getElementById("kpi-units").textContent = units;
  document.getElementById("kpi-value").textContent =
    value.toLocaleString("fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " DH";
  document.getElementById("kpi-stocl-critique").textContent = stockCritique;
}

function displayPlants(plants) {
  plantsCards.innerHTML = "";
  plants.forEach((plant) => {
    const plantCarrd = document.createElement("article");
    plantCarrd.className = "card";

    const img = document.createElement("img");
    img.src = plant.image;
    img.alt = plant.name;
    img.loading = "lazy";
    img.className = "card-img";

    const name = document.createElement("h2");
    name.className = "card-title";
    name.textContent = plant.name;

    const scientificName = document.createElement("p");
    scientificName.className = "scientific-name";
    scientificName.textContent = plant.scientificName;

    const category = document.createElement("p");
    category.className = "card-category";
    category.textContent = plant.category;

    const exposition = document.createElement("p");
    exposition.className = "card-info";
    exposition.textContent = `Exposition : ${plant.exposition}`;

    const watering = document.createElement("p");
    exposition.classList.add("card-info");
    watering.textContent = `Watring: ${plant.watering}`;

    const quantity = document.createElement("p");
    quantity.className = "stock-card";
    if (plant.quantity === 0) {
      quantity.classList.add("stock-vide");
      quantity.textContent = `le stock est vide !! ${plant.quantity}`;
    } else if (plant.quantity <= 5) {
      quantity.classList.add("stock-faible");
      quantity.textContent = `le stock est faible : ${plant.quantity}`;
    } else {
      quantity.textContent = `${plant.quantity} en stock`;
    }
    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = `Price : ${plant.price} DH`;

    plantCarrd.append(
      name,
      scientificName,
      category,
      img,
      exposition,
      watering,
      quantity,
      price,
    );
    plantsCards.appendChild(plantCarrd);
  });
}

const plantForm = document.getElementById("plant-form");
const ajoutButtn = document.getElementById("ajoutBtn");

ajoutButtn.addEventListener("click", function (e) {
  e.preventDefault();
  swap(document.getElementById("divCherch"), plantForm);

  plantForm.classList.remove("hidden");
  inputModifer.classList.add("hidden");
  modifieBtn.classList.remove("hidden");

  plantForm.scrollIntoView({ behavior: "smooth" });
  if (ajoutToModifier.textContent === "Modifier") {
    ajoutToModifier.textContent = "Ajouter";
  }
  inputSupprimer.classList.add("hidden");
  weatherResult.classList.add("hidden");
});

let annuleBtnClicket = false;
const AnnulerBrn = document.getElementById("AnnulerBrn");
AnnulerBrn.addEventListener("click", () => {
  plantForm.classList.add("hidden");
  annuleBtnClicket = true;
  if (annuleBtnClicket) {
    inputModifer.classList.add("hidden");
    modifieBtn.classList.remove("hidden");
  }
});

const plantName = document.getElementById("name");
const plantPrice = document.getElementById("price");
const plantQuantite = document.getElementById("quantity");
const nomscientifique = document.getElementById("scientificName");
const plantcategory = document.getElementById("category");
const plantexposition = document.getElementById("exposition");
const plantImage = document.getElementById("image");
const plantWatring = document.getElementById("Arrosage");

plantForm.addEventListener("input", (e) => {
  if (e.target.matches("input")) {
    validateInput(e.target);
  }
});

plantForm.addEventListener("submit", (e) => {
  e.preventDefault();

if (ajoutToModifier.textContent === "Modifier") {
  const index = plants.findIndex(
    (plant) => plant.id === editingId
  );

  if (index === -1) {
    console.log("Plant not found");
    return;
  }

  // Update the selected plant
  plants[index] = {
    ...plants[index],
    name: plantName.value.trim(),
    price: Number(plantPrice.value),
    quantity: Number(plantQuantite.value),
    scientificName: nomscientifique.value.trim(),
    category: plantcategory.value,
    exposition: plantexposition.value,
    image: plantImage.value.trim(),
    watering: plantWatring.value,
  };

  // Refresh the interface
  displayPlants(plants);
  getKpiS(plants);

  // Reset the form
  plantForm.reset();
  plantForm.classList.add("hidden");
  inputModifer.classList.add("hidden")
  modifieBtn.classList.remove("hidden")
  inputModifer.value = "";
  editingId = null;

  // console.log("Plant modified successfully!");
}


  if (ajoutToModifier.textContent === "Modifier") {
    let index = plants.findIndex((plant) => plant.name === plantName.value);
    plants[index].name = plantName.value;
    console.log("work here");
    plants[index].price = plantPrice.value;
    plants[index].quantity = plantQuantite.value;
    


    displayPlants(plants);
  }
});

const modifieBtn = document.getElementById("modifierBtn");
const supprimeBtn = document.getElementById("suprimeBtn");
const inputModifer = document.getElementById("inputModifer");
const inputSupprimer = document.getElementById("inputSupprimer");
const ajoutToModifier = document.getElementById("ajoutToModifier");
const deletConvermation = document.getElementById("delet-convermation");
const cancelDelet = document.getElementById("cancel-delet");
const confirmDelet = document.getElementById("confirm-delet");


inputModifer.addEventListener("input", () => {
  const id = inputModifer.value.trim();

  const plant = plants.find((plant) => plant.id === id);

  if (!plant) {
    editingId = null;
    return;
  }

  editingId = plant.id;

  plantName.value = plant.name;
  plantPrice.value = plant.price;
  plantQuantite.value = plant.quantity;
  nomscientifique.value = plant.scientificName;
  plantcategory.value = plant.category;
  plantexposition.value = plant.exposition;
  plantImage.value = plant.image;
  plantWatring.value = plant.watering;
});

let modifieBtnIsClicked = false;
let editingId = null;
modifieBtn.addEventListener("click", function () {
  swap(document.getElementById("divCherch"), plantForm);
  modifieBtnIsClicked = true;
  plantForm.classList.remove("hidden");
  modifieBtn.classList.add("hidden");
  inputSupprimer.classList.add("hidden");
  inputModifer.classList.remove("hidden");
  weatherResult.classList.add("hidden");

  // console.log("hena khedam")
  ajoutToModifier.textContent = "Modifier";

});
supprimeBtn.addEventListener("click", function () {
  inputSupprimer.classList.remove("hidden");
  weatherResult.classList.add("hidden");

  if (modifieBtnIsClicked) {
    inputModifer.classList.add("hidden");
    plantForm.classList.add("hidden");
  }
});
// const chercheSection = document.getElementById("chercheSection")
inputSupprimer.addEventListener("input", (e) => {
  document.getElementById("divCherch").classList.add("hidden");
  deletConvermation.classList.remove("hidden");
  // inputSupprimer.classList.add("hidden") to fix ???
});
cancelDelet.addEventListener("click", function () {
  deletConvermation.classList.add("hidden");
  inputSupprimer.value = "";
  inputSupprimer.classList.add("hidden");
  document.getElementById("divCherch").classList.remove("hidden");
});

confirmDelet.addEventListener("click", function () {
  let index = plants.findIndex((plant) => plant.id == inputSupprimer.value);
  console.log("the index is ", index);
  console.log(plants[index].name);
  if (index != -1) {
    plants.splice(index, 1);
    displayPlants(plants);
  }

  deletConvermation.classList.add("hidden");
  inputSupprimer.classList.add("hidden");
  getKpiS(plants);
});
//pagination
let currentPage = 1;
const plantsPerPage = 8;
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageInfo = document.getElementById("page-info");

function getTotalpage() {
  return Math.ceil(plants.length / plantsPerPage);
}
function getPaginatedPlants() {
  const startIndex = (currentPage - 1) / plantsPerPage;
  const endIndex = startIndex + plantsPerPage;
  return plants.slice(startIndex, endIndex);
}
function updatePagination() {
  const totalPages = getTotalpage;
  displayPlants(getPaginatedPlants());
  pageInfo.textContent = `Page${currentPage} / ${totalPages}`;
}
nextBtn.addEventListener("click", () => {
  if (currentPage < getTotalPages()) {
    currentPage++;
    updatePagination();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    updatePagination();
  }
});
const chercheInput = document.getElementById("motCleCherch");
const cherchBtn = document.getElementById("cherchBtn");
cherchBtn.addEventListener("click", function () {
  const searchValue = chercheInput.value.trim().toLowerCase();
  if (searchValue == "") {
    displayPlants(plants);
    return;
  }
  const plantFound = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchValue),
  );
  console.log(plantFound);
  displayPlants(plantFound);
});

const FiltrerBtn = document.getElementById("FiltrerBtn");
const categoryFilter = document.getElementById("categoryFilter");

FiltrerBtn.addEventListener("click", function () {
  const selectedOption = categoryFilter.value;
  if (selectedOption === "") {
    displayPlants(plants);
    return;
  }
  const filtredPlants = plants.filter(
    (plant) => plant.category === selectedOption,
  );
  displayPlants(filtredPlants);
});
const sortFilter = document.getElementById("sortFilter");
const trieBtn = document.getElementById("trieBtn");

trieBtn.addEventListener("click", function () {
  const selectedTrie = sortFilter.value;
  if (selectedTrie == "") {
    displayPlants(plants);
    return;
  }
  const sortedPlants = [...plants];
  switch (selectedTrie) {
    case "nameAZ":
      sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "nameZA":
      sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "pricecroissant":
      sortedPlants.sort((a, b) => a.price - b.price);
      break;
    case "pricedecroissant":
      sortedPlants.sort((a, b) => b.price - a.price);
      break;
    case "quantitycroissant":
      sortedPlants.sort((a, b) => a.quantity - b.quantity);
      break;
    case "quantitydécroissant":
      sortedPlants.sort((a, b) => b.quantity - a.quantity);
    default:
      break;
  }
  displayPlants(sortedPlants);
});

const metioDialog = document.getElementById("metioDialog");
const cityInput = document.getElementById("city");
const dialog = document.getElementById("searchDialog");
const closeDialog = document.getElementById("closeDialog");
const searchCity = document.getElementById("searchCity");
metioDialog.addEventListener("click", (e) => {
  e.preventDefault();
  cityInput.value = "";
  dialog.showModal();
  plantForm.classList.add("hidden");
  inputModifer.classList.add("hidden");
  inputSupprimer.classList.add("hidden");
  deletConvermation.classList.add("hidden");

  cityInput.focus();
});

closeDialog.addEventListener("click", () => {
  dialog.close();
});
const dialogerror = document.getElementById("dialogerror");
const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const précipitations = document.getElementById("précipitations");
const windSpeed = document.getElementById("windSpeed");
// const weatherDescription = document.getElementById("weatherDescription");
const weatherResult = document.getElementById("weatherResult");
const fermerBtn = document.getElementById("fermeWeatherResult");
const loading = document.getElementById("loading");

const careAdvice = document.getElementById("careAdvice");

searchCity.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  if (city === "") {
    dialogerror.classList.remove("hidden");
    dialogerror.textContent = "Veuillez saisir une ville";
    return;
  }

  dialogerror.textContent = "";
  loading.textContent = "Recherche de la météo en cours...";

  searchCity.disabled = true;

  try {
    const cityData = await gitCoordonee(city);

    const weather = await gitWeather(cityData.latitude, cityData.longitude);

    const recommendations = getCareAdvice(weather);

    careAdvice.textContent = recommendations.join(" ");

    cityName.textContent = cityData.name;
    country.textContent = cityData.country;

    temperature.textContent = `${weather.current.temperature_2m} °C`;
    feelsLike.textContent = `${weather.current.apparent_temperature} °C`;
    précipitations.textContent = `${weather.current.precipitation} mm`;
    windSpeed.textContent = `${weather.current.wind_speed_10m} km/h`;

    dialog.close();
    weatherResult.classList.remove("hidden");
  } catch (error) {
    dialogerror.classList.remove("hidden");
    dialogerror.textContent = error.message;
  } finally {
    loading.textContent = "";
    searchCity.disabled = false;
  }
});
fermerBtn.addEventListener("click", function () {
  weatherResult.classList.add("hidden");
  // dialog.scrollIntoView({ behavior: "smooth" })
});
function getCareAdvice(weather) {
  const temperature = weather.current.temperature_2m;
  const precipitation = weather.current.precipitation;
  const windSpeed = weather.current.wind_speed_10m;

  const advice = [];

  if (temperature >= 30) {
    advice.push(
      "Forte chaleur : surveiller l'hydratation des plantes et éviter l'arrosage aux heures les plus chaudes.",
    );
  }

  if (temperature <= 5) {
    advice.push("Température basse : protéger les plantes sensibles au froid.");
  }

  if (precipitation > 0) {
    advice.push(
      "Précipitations en cours : réduire l'arrosage des plantes en extérieur.",
    );
  }

  if (windSpeed >= 30) {
    advice.push(
      "Vent fort : protéger les plantes fragiles et vérifier la stabilité des pots.",
    );
  }

  if (advice.length === 0) {
    advice.push(
      "Conditions météorologiques favorables : maintenir le programme d'entretien habituel.",
    );
  }

  return advice;
}

function swap(a, b) {
  const tmpDev = document.createElement("div");
  a.replaceWith(tmpDev);
  b.replaceWith(a);
  tmpDev.replaceWith(b);
}

displayPlants(plants);

// price : 14 dh;
const cards = document.querySelectorAll(".card")
for(let i=0 ; i <= cards.length;i++){
  const card = cards[i];
  const cardprice = Number(cards[i].querySelector(".card-price").textContent.replace("Price : ","").replace("DH","").trim())
  if(cardprice > 100){
    const title = cards[i].querySelector(".card-title").textContent
    console.log(title)
  }


}
