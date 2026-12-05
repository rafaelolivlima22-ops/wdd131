// Home page: game of the moment and favorites summary
const featuredGame = document.querySelector("#featured-game");
const pickButton = document.querySelector("#pick-game");
const favoritesSummary = document.querySelector("#favorites-summary");

let currentGameId = 0;

function showGame(game) {
    currentGameId = game.id;

    featuredGame.innerHTML = `
        <h3>${game.title}</h3>
        <p class="meta">${game.genre} | ${game.platform} | Rated ${game.rating}</p>
        <p>${game.description}</p>`;
}

function pickRandomGame() {
    // Only choose from the games that are not on screen right now
    const otherGames = games.filter((game) => game.id !== currentGameId);
    const randomIndex = Math.floor(Math.random() * otherGames.length);

    showGame(otherGames[randomIndex]);
}

function showFavoritesSummary() {
    const favoriteIds = getFavorites();
    const favoriteGames = games.filter((game) => favoriteIds.includes(game.id));

    if (favoriteGames.length === 0) {
        favoritesSummary.innerHTML = `You have not saved any favorites yet. Visit the <a href="gamelist.html">Games page</a> and press the save button on a game you like.`;
    } else {
        const titles = favoriteGames.map((game) => game.title).join(", ");
        const gameWord = favoriteGames.length === 1 ? "game" : "games";

        favoritesSummary.textContent = `You have saved ${favoriteGames.length} ${gameWord}: ${titles}.`;
    }
}

pickButton.addEventListener("click", pickRandomGame);

pickRandomGame();
showFavoritesSummary();