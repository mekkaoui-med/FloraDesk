export function validateInput(input){
    const errorElmnt = document.getElementById(`${input.id}-error`)
    let errorMessag = "";
    if(input.id === "name"){
        const nameRegex = /^[\p{L}\s'-]{2,50}$/u;
        if(input.value.trim() === ""){
            errorMessag = "Le nom est obligatoir"
        }else if (!nameRegex.test(input.value.trim())) {
            errorMessag = "Le nom doit contenir entre 2 et 50 lettres";
        }
    }else if(input.id === "price"){
        const priceRegex = /^\d+(\.\d{1,2})?$/;
        if(input.value.trim() === ""){
            errorMessag = "Le prix est obligatoir"
        }else if (!priceRegex.test(input.value.trim()) || Number(input.value) <= 0){
            errorMessag = "le prix doit etre supérieur a 0"
        }
    }else if (input.id === "quantity"){
        const quantityRegex = /^\d+$/;
        if(input.value.trim() === ""){
            errorMessag = "La Quantité est obligatoir"
        }else if (!quantityRegex.test(input.value)){
            errorMessag = "la Quantité doit etre supérieur a 0"
        }
    }
    console.log(input.id, document.getElementById(`${input.id}-error`));
    errorElmnt.textContent = errorMessag;
    input.setAttribute("aria-invalid", errorMessag ? "true" : "false");
    return errorMessag === "";
}