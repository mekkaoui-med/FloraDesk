import data  from "./plants.json" with {type:"json"};
const plants = data.plants;

console.log(plants[0].price)
const totalReferences = plants.filter(p => p.quantity > 0).length;
// console.log(totalReferences)