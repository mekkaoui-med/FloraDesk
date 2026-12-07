const geo_url = "https://geocoding-api.open-meteo.com/v1/search"
const weatehr_url = "https://api.open-meteo.com/v1/forecast";

export async function gitCoordonee(cuty) { new york
    const url = `${geo_url}?name=${encodeURIComponent(cuty)}&count=1&language=fr`
    const response = await fetch(url);
    if(!response.ok){
        throw new Error("La recherche de la ville a échoué")
    }
    const data = await response.json();
    if(!data.results || data.results.length === 0){
        throw new Error("Aucune ville trouvée")
    }
    // console.log(data.results[0])
    return data.results[0]
}

export async function gitWeather(lat,long) {
    const params = new URLSearchParams({
        latitude:lat,
        longitude:long,
        current:"temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,precipitation",
        timezone:"auto"
    })
    const response = await fetch(`${weatehr_url}?${params}`)
    if(!response.ok){
        throw new Error("Erreur lors de la récupération de la météo")
    }
    const data = await response.json()
    return data;
    
}

