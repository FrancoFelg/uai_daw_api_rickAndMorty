async function callAPI(url){
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

var nextPageLink = null;
var prevPageLink = null;
var currentPage = 1;
var totalPages = 1;
var rickAndMortyAPIURL = 'https://rickandmortyapi.com/api/character';

function addParameter(link, parameter){
    var isFirstParameter = link.includes("?");
    const separator = isFirstParameter ? "?" : "&";
    return `${link}${separator}${parameter}`;
}

function renderCatalog(result, page) {
    var stringUrlParams = addParameter(rickAndMortyAPIURL,)
    console.log()
}

async function loadPage(url, pageNumber) {
    try {
        const data = await callAPI(url);
        currentPage = pageNumber;
        renderCatalog(data, currentPage);
    } catch (error) {
        console.error("Error cargando la API:", error);
    }
}

document.getElementById('btn-prev').addEventListener("click", () => {
    if (prevPageLink) loadPage(prevPageLink, currentPage - 1);
});

document.getElementById('btn-next').addEventListener("click", () => {
    if (nextPageLink) loadPage(nextPageLink, currentPage + 1);
});

document.getElementById('btn-first').addEventListener("click", () => {
    if (currentPage > 1) {
        loadPage(rickAndMortyAPIURL+'?page=1', 1);
    }
});

document.getElementById('btn-last').addEventListener("click", () => {
    if (currentPage < totalPages) {
        loadPage(`https://rickandmortyapi.com/api/character?page=${totalPages}`, totalPages);
    }
});