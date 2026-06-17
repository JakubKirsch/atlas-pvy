const countriesDiv = document.getElementById("countries");

const searchInput = document.getElementById("search");

const continentSelect = document.getElementById("continent");

let countries = [];


async function loadCountries() {
    try {

        const response = await fetch(
            "https://restcountries.com/v3.1/all"
        );

        countries = await response.json();

        console.log(countries); // zkontroluješ, že se data načetla

        displayCountries(countries);

    } catch(err) {

        console.error(err);

        countriesDiv.innerHTML = `
            <div class="text-center">
                <h3>❌ Nepodařilo se načíst data.</h3>
                <p>${err}</p>
            </div>
        `;
    }
}


function displayCountries(list){

    countriesDiv.innerHTML="";

    list.sort((a,b)=>a.name.common.localeCompare(b.name.common));

    list.forEach(country=>{

        const col=document.createElement("div");

        col.className="col-lg-3 col-md-4 col-sm-6";

        col.innerHTML=`

        <div class="card h-100">

            <img class="flag" src="${country.flags.png}" alt="">

            <div class="card-body">

                <h5>${country.name.common}</h5>

                <p>🏛️ ${country.capital ? country.capital[0] : "Není"}</p>

                <p>👥 ${country.population.toLocaleString()}</p>

            </div>

        </div>

        `;

        col.onclick=()=>showDetails(country);

        countriesDiv.appendChild(col);

    });

}


function showDetails(country){

    document.getElementById("modalTitle").innerText=country.name.common;

    const currencies=country.currencies

        ? Object.values(country.currencies)

            .map(c=>`${c.name} (${c.symbol||""})`)

            .join(", ")

        :"Neznámá";


    const languages=country.languages

        ? Object.values(country.languages).join(", ")

        :"Neznámé";


    document.getElementById("modalBody").innerHTML=`

        <img src="${country.flags.svg}">

        <p><strong>Oficiální název:</strong> ${country.name.official}</p>

        <p><strong>Kontinent:</strong> ${country.region}</p>

        <p><strong>Hlavní město:</strong> ${country.capital ? country.capital[0] : "Není"}</p>

        <p><strong>Počet obyvatel:</strong> ${country.population.toLocaleString()}</p>

        <p><strong>Rozloha:</strong> ${country.area.toLocaleString()} km²</p>

        <p><strong>Jazyky:</strong> ${languages}</p>

        <p><strong>Měna:</strong> ${currencies}</p>

        <p><strong>Časová pásma:</strong> ${country.timezones.join(", ")}</p>

        <p>

            <strong>Mapa:</strong>

            <a href="${country.maps.googleMaps}" target="_blank">

                Otevřít v Google Maps

            </a>

        </p>

    `;


    const modal=new bootstrap.Modal(

        document.getElementById("countryModal")

    );

    modal.show();

}


function filterCountries(){

    const text=searchInput.value.toLowerCase();

    const continent=continentSelect.value;


    const filtered=countries.filter(country=>{

        const matchesName=

            country.name.common

            .toLowerCase()

            .includes(text);


        const matchesContinent=

            continent==="all"

            ||

            country.region===continent;


        return matchesName && matchesContinent;

    });


    displayCountries(filtered);

}


searchInput.addEventListener("input",filterCountries);

continentSelect.addEventListener("change",filterCountries);


loadCountries();