var nextPageLink = null;
var prevPageLink = null;
var currentPage = 1;
var totalPages = 1;
var rickAndMortyAPIURL = 'https://rickandmortyapi.com/api/character';
var catalog = {};
var currentFilters = {};
var paginatorContainer = document.getElementById("catalog-paginator");
var userSearched = false;
var toastrSecondsShowed = 5;

async function callAPI(url){
    try {
        var response = await fetch(url);
        var data = await response.json();
        
        if (response.status === 404) {
            return { 
                info: { pages: 0, next: null, prev: null }, 
                results: [] 
            };
            
        }
        
        // un 500 del servidor, un 403
        if (!response.ok) {
            var typeAlert = "error";
            var errorMessage = data.error || `Error del servidor: ${response.status}`;
            catalogContainer.innerHTML = `<p class="catalog-empty-text">Ocurrió un error en la carga de elementos</p>`;
            showNotification(typeAlert, errorMessage, toastrSecondsShowed);
            return;
        }
        
        return data;
    } catch (error) {
        var typeAlert = "error";
        var errorMessage = data.error || `Error del servidor: ${response.status}`;
        catalogContainer.innerHTML = `<p class="catalog-empty-text">Ocurrió un error en la carga de elementos</p>`;
        showNotification(typeAlert, errorMessage, toastrSecondsShowed);
        return;
    }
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

async function renderCatalog(filters = {}) {
    currentFilters = filters;
    var finalUrl = generateCatalogUrl(rickAndMortyAPIURL, filters);
    
    try {
        var data = await callAPI(finalUrl); 
        
        catalog = data;
        nextPageLink = data.info.next;
        prevPageLink = data.info.prev;
        totalPages = data.info.pages;

        var catalogEmpty = catalog.results.length == 0;
        var catalogContainer = document.getElementById("catalog-container");
        
        if(catalogEmpty && userSearched){
            var typeAlert = "error";
            var errorMessage = "El catálogo ha llegado vacío. Intente cambiando los filtros enviados.";
            catalogContainer.innerHTML = `<p class="catalog-empty-text">No se encontraron personajes que coincidan con la búsqueda.</p>`;
            showNotification(typeAlert, errorMessage, toastrSecondsShowed);
            paginatorContainer.innerHTML = "";
            return;
        }else{
            catalogContainer.innerHTML = "";
        }
        
        var urlObj = new URL(finalUrl);
        var pageParam = urlObj.searchParams.get("page");
        currentPage = pageParam ? parseInt(pageParam) : 1;
        
        var htmlCards = "";

        console.log(data)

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

        var resultsCount = data.info.count;
        var typeAlert = "success";
        var message = "";
        if(resultsCount != 1) message = "Se encontraron "+resultsCount+" resultados";
        else message = "Se encontró "+resultsCount+" resultado";

        catalogContainer.innerHTML = `<p class="catalog-empty-text">No se encontraron personajes que coincidan con la búsqueda.</p>`;
        showNotification(typeAlert, message, toastrSecondsShowed);

        catalogContainer.innerHTML = htmlCards;
        renderPaginator();
    } catch (error) {
        var typeAlert = "error";
        var errorMessage = ("Error capturado en la petición:", error.message);
        catalogContainer.innerHTML = `<p class="catalog-empty-text">Ocurrió un error en la carga de elementos</p>`;
        showNotification(typeAlert, errorMessage, toastrSecondsShowed);

        catalog = {};
        paginatorContainer.style.display = "none";

        if (error.message === "There is nothing here") {
            catalogContainer.innerHTML = `
                <div class="error-message-container">
                    <p>No se encontraron personajes que coincidan con esos filtros.</p>
                </div>
            `;
        } else {
            catalogContainer.innerHTML = `
                <div class="error-message-container critical">
                    <p>Ocurrió un problema al conectar con el servidor.</p>
                    <small>Detalle: ${error.message}</small>
                </div>
            `;
        }
        
        return;
    }
}

function renderPaginator() {
    paginatorContainer = document.getElementById("catalog-paginator");

    var catalogIsNull = !catalog || !catalog.results;
    if (catalogIsNull) return;
    
    var catalogDoesntHaveResults = catalog.results.length === 0;
    if (catalogDoesntHaveResults) {
        paginatorContainer.style.display = "none";
        return;
    }

    paginatorContainer.style.display = "flex";
    paginatorContainer.innerHTML = "";

    var isPageSuperiorToOne = currentPage > 1; 
    if (currentPage > 2) {
        var btnFirst = document.createElement("div");
        btnFirst.textContent = 1;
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

    if (currentPage < totalPages - 1) {
        var btnLast = document.createElement("div");
        btnLast.textContent = totalPages;
        btnLast.addEventListener("click", () => goToPage(totalPages));
        paginatorContainer.appendChild(btnLast);
    }
}

function goToPage(targetPage) {
    currentFilters.page = targetPage;
    renderCatalog(currentFilters);
}

function handleSearch() {
    userSearched = true;
    var form = document.getElementById("search-form");
    
    var formData = new FormData(form);
    var filters = {};

    formData.forEach((value, key) => {filters[key] = value.trim();});

    filters.page = 1;
    renderCatalog(filters);
}

function showNotification(type, htmlContent, durationSeconds = toastrSecondsShowed) {
    var container = document.getElementById("notification-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "notification-container";
        document.body.appendChild(container);
    }
    var notification = document.createElement("div");
    notification.className = `notification-item ${type}`;
    
    notification.innerHTML = htmlContent;
    container.appendChild(notification);

    setTimeout(() => {
        notification.remove();
        if (container.children.length === 0) {
            container.remove();
        }
    }, durationSeconds * 1000);
}

var searchButton = document.getElementById("search-button");
var searchForm = document.getElementById("search-form");

searchButton.addEventListener("click", () => {
    handleSearch();
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleSearch();
});

renderCatalog();