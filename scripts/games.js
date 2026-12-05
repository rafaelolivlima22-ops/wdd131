// Games page: filter, search, sort and save favorites
const searchInput = document.querySelector("#search");
const genreSelect = document.querySelector("#genre");
const sortSelect = document.querySelector("#sort");
const controls = document.querySelector("#controls");
const gameGrid = document.querySelector("#game-grid");
const resultsCount = document.querySelector("#results-count");
const favoriteCount = document.querySelector("#favorite-count");

function fillGenreOptions() {
    // new Set removes the repeated genres, then the list is sorted
    const genres = [...new Set(games.map((game) => game.genre))].sort();

    genres.forEach((genre) => {
        genreSelect.innerHTML += `<option value="${genre}">${genre}</option>`;
    });
}

function getVisibleGames() {
    const searchText = searchInput.value.trim().toLowerCase();
    const chosenGenre = genreSelect.value;
    const chosenSort = sortSelect.value;

    const visibleGames = games.filter((game) => {
        const matchesName = game.title.toLowerCase().includes(searchText);
        const matchesGenre = chosenGenre === "all" || game.genre === chosenGenre;

        return matchesName && matchesGenre;
    });

    if (chosenSort === "newest") {
        visibleGames.sort((a, b) => b.year - a.year);
    } else if (chosenSort === "oldest") {
        visibleGames.sort((a, b) => a.year - b.year);
    } else {
        visibleGames.sort((a, b) => a.title.localeCompare(b.title));
    }

    return visibleGames;
}

function createCard(game, favoriteIds) {
    const isFavorite = favoriteIds.includes(game.id);

    return `
        <article class="card">
            <span class="badge">${game.genre}</span>
            <h3>${game.title}</h3>
            <p class="meta">${game.platform} | Rated ${game.rating} | ${game.year}</p>
            <p>${game.description}</p>
            <button type="button" class="fav-btn" data-id="${game.id}" aria-pressed="${isFavorite}">
                ${isFavorite ? "&#9733; Saved" : "&#9734; Save"}
            </button>
        </article>`;
}

function updateFavoriteCount() {
    const total = getFavorites().length;

    favoriteCount.textContent = `Favorites saved: ${total}`;
}

function showGames() {
    const visibleGames = getVisibleGames();
    const favoriteIds = getFavorites();

    if (visibleGames.length === 0) {
        gameGrid.innerHTML = `<p>No games match your search. Try a different name or genre.</p>`;
        resultsCount.textContent = `Showing 0 of ${games.length} games`;
    } else {
        gameGrid.innerHTML = visibleGames.map((game) => createCard(game, favoriteIds)).join("");
        resultsCount.textContent = `Showing ${visibleGames.length} of ${games.length} games`;
    }

    updateFavoriteCount();
}

function toggleFavorite(event) {
    const button = event.target.closest(".fav-btn");

    if (!button) {
        return;
    }

    const gameId = Number(button.dataset.id);
    let favoriteIds = getFavorites();

    if (favoriteIds.includes(gameId)) {
        favoriteIds = favoriteIds.filter((id) => id !== gameId);
        button.setAttribute("aria-pressed", "false");
        button.innerHTML = `&#9734; Save`;
    } else {
        favoriteIds.push(gameId);
        button.setAttribute("aria-pressed", "true");
        button.innerHTML = `&#9733; Saved`;
    }

    saveFavorites(favoriteIds);
    updateFavoriteCount();
}

searchInput.addEventListener("input", showGames);
genreSelect.addEventListener("change", showGames);
sortSelect.addEventListener("change", showGames);
gameGrid.addEventListener("click", toggleFavorite);
controls.addEventListener("submit", (event) => event.preventDefault());

fillGenreOptions();
showGames();