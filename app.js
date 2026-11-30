import data  from "./plants.json" with {type:"json"};
const plants = data.plants;


function getKpiS(data){
    const reference = plants.filter(p => p.quantity > 0).length
}