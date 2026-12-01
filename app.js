import data from "./plants.json" with { type: "json" };
const plants = data.plants;
const plantsCards = document.getElementById("plants-cards");

getKpiS(plants);

function getKpiS(list) {
  const reference = list.filter((p) => p.quantity > 0).length;

  const units = list.reduce((acc, i) => {
    return acc + i.quantity;
  }, 0);
  const value = list.reduce((acc, i) => {
    return acc + i.price * i.quantity;
  }, 0);
  document.getElementById("kpi-references").textContent = reference;
  document.getElementById("kpi-units").textContent =
    units.toLocaleString("fr-FR");
  document.getElementById("kpi-value").textContent =
    value.toLocaleString("fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " DH";
}

function displayPlants(plants) {
  plantsCards.innerHTML = "";
  plants.forEach((plant) => {
    const plantCarrd = document.createElement("article");
    plantCarrd.className = "card";

    const img = document.createElement("img");
    img.src = plant.image;
    img.alt = plant.name;
    img.loading = "lazy"
    img.className = "card-img";

    const name = document.createElement("h2");
    name.className = "card-title"
    name.textContent = plant.name;

    const scientificName = document.createElement("p");
    scientificName.className = "scientific-name"
    scientificName.textContent = plant.scientificName;

    const category = document.createElement("p");
    category.className = "card-category"
    category.textContent = plant.category;

    const exposition = document.createElement("p");
    exposition.className = "card-info"
    exposition.textContent = `Exposition : ${plant.exposition}`;

    const watering = document.createElement("p");
    exposition.classList.add("card-info")
    watering.textContent = `Watring: ${plant.watering}`;

    const quantity = document.createElement("p");
    quantity.className = "stock-card";
    if(plant.quantity === 0){
        quantity.classList.add("stock-vide");
        quantity.textContent = `le stock est vide !! ${plant.quantity}`;
    }else if(plant.quantity <= 5){
        quantity.classList.add("stock-faible")
        quantity.textContent = `le stock est faible : ${plant.quantity}`
    }else {
        quantity.textContent = `${plant.quantity} en stock`
    }
    const price = document.createElement("p");
    price.className = "card-price"
    price.textContent = `Price : ${plant.price} DH`;

    plantCarrd.append(
      img,
      name,
      scientificName,
      category,
      exposition,
      watering,
      quantity,
      price,
    );
    plantsCards.appendChild(plantCarrd)
  });
}
displayPlants(plants)

