var nextPageLink = null;
var prevPageLink = null;
var currentPage = 1;
var totalPages = 1;
var rickAndMortyAPIURL = 'https://rickandmortyapi.com/api/character';
var catalog = {}
var currentFilters = {};

async function callAPI(url){
    var response = await fetch(url);
    var data = await response.json();
    return data;
}

function generateCatalogUrl(baseUrl, filters) {
    var url = new URL(baseUrl);
    // Convertimos en clave-valor
    for (var [key, value] of Object.entries(filters)) {
        var isArray = Array.isArray(value);
        if (isArray) {
            value.forEach(item => {
                var isItemEmpty = item == "";
                if (!isItemEmpty) {
                    url.searchParams.append(key, item);
                }
            });
        }
        else if (value !== undefined && value !== null && value !== "") {
            url.searchParams.append(key, value);
        }
    }

    return url.toString();
}

async function renderCatalog(filters) {
    var finalUrl = generateCatalogUrl(rickAndMortyAPIURL, filters);
    
    try {
        var data = await callAPI(finalUrl); 

        catalog = data;
        nextPageLink = data.info.next;
        prevPageLink = data.info.prev;
        totalPages = data.info.pages;
        
        var urlObj = new URL(finalUrl);
        var pageParam = urlObj.searchParams.get("page");
        currentPage = pageParam ? parseInt(pageParam) : 1;
        var catalogContainer = document.getElementById("catalog-container");
        var htmlCards = "";

        data.results.forEach(character => {
            htmlCards += `
                <div class="catalog-element">
                    <img class="catalog-element-image" src="${character.image}" alt="${character.name}">
                    <div class="catalog-element-data">
                        <p class="name">${character.name}</p>
                        <p class="status">Estado: ${character.status}</p>
                        <p class="species">Especie: ${character.species}</p>
                        <p class="type">Tipo: ${character.type || "Normal"}</p>
                        <p class="gender">Género: ${character.gender}</p>
                    </div>
                </div>
            `;
        });
        catalogContainer.innerHTML = htmlCards;
        renderPaginator();
    } catch (error) {
        console.error("Error al obtener los datos de la API:", error);
        document.getElementById("catalog-paginator").style.style.display = "none";
    }
}

function renderPaginator() {
    var paginatorContainer = document.getElementById("catalog-paginator");

    var catalogIsNull = !catalog && !catalog.results;
    var catalogDoesntHaveResults = catalog.results.length === 0;
    if ( catalogIsNull || catalogDoesntHaveResults) {
        paginatorContainer.style.display = "none";
        return;
    }

    paginatorContainer.style.display = "flex";
    paginatorContainer.innerHTML = "";

    var isPageSuperiorToOne = currentPage > 1; 
    if (isPageSuperiorToOne) {
        var btnFirst = document.createElement("div");
        btnFirst.textContent = "Principio";
        btnFirst.addEventListener("click", () => goToPage(1));
        paginatorContainer.appendChild(btnFirst);
    }

    if (isPageSuperiorToOne) {
        var btnPrev = document.createElement("div");
        btnPrev.textContent = currentPage - 1;
        btnPrev.addEventListener("click", () => goToPage(currentPage - 1));
        paginatorContainer.appendChild(btnPrev);
    }

    var btnCurrent = document.createElement("div");
    btnCurrent.textContent = currentPage;
    btnCurrent.className = "active"; 
    paginatorContainer.appendChild(btnCurrent);

    var isCurrentPageNotLastOne = currentPage < totalPages;
    if (isCurrentPageNotLastOne) {
        var btnNext = document.createElement("div");
        btnNext.textContent = currentPage + 1;
        btnNext.addEventListener("click", () => goToPage(currentPage + 1));
        paginatorContainer.appendChild(btnNext);
    }

    if (isCurrentPageNotLastOne) {
        var btnLast = document.createElement("div");
        btnLast.textContent = "Fin";
        btnLast.addEventListener("click", () => goToPage(totalPages));
        paginatorContainer.appendChild(btnLast);
    }
}

function goToPage(targetPage) {
    currentFilters.page = targetPage;
    renderCatalog(currentFilters);
}

renderCatalog({ name: "", status: [], gender: "" });