// Game data shared by the Home and Games pages
const games = [
    {
        id: 1,
        title: "Minecraft",
        genre: "Adventure",
        platform: "PC, Consoles, Mobile",
        rating: "E10+",
        year: 2011,
        description: "Build, explore and survive in a world made of blocks. You can play alone or team up with friends to create anything you can imagine."
    },
    {
        id: 2,
        title: "Mario Kart 8 Deluxe",
        genre: "Racing",
        platform: "Nintendo Switch",
        rating: "E",
        year: 2017,
        description: "Race colorful tracks, throw shells at your rivals and try to cross the finish line first. It is easy to learn and great with friends."
    },
    {
        id: 3,
        title: "Celeste",
        genre: "Adventure",
        platform: "PC, Consoles",
        rating: "E10+",
        year: 2018,
        description: "Guide Madeline up a tall mountain through tricky platforming challenges. The story is heartfelt and the music is unforgettable."
    },
    {
        id: 4,
        title: "Stardew Valley",
        genre: "Simulation",
        platform: "PC, Consoles, Mobile",
        rating: "E10+",
        year: 2016,
        description: "Leave the city behind and restore a farm. Grow crops, raise animals, make friends in town and explore caves at your own pace."
    },
    {
        id: 5,
        title: "Rocket League",
        genre: "Sports",
        platform: "PC, Consoles",
        rating: "E",
        year: 2015,
        description: "Soccer played with rocket-powered cars. Matches are fast, and teamwork makes every goal feel amazing."
    },
    {
        id: 6,
        title: "Hades",
        genre: "Role-playing",
        platform: "PC, Consoles",
        rating: "T",
        year: 2020,
        description: "Fight your way out of the underworld in quick, action-packed runs. Every escape attempt teaches you something new."
    },
    {
        id: 7,
        title: "Portal 2",
        genre: "Puzzle",
        platform: "PC, Consoles",
        rating: "E10+",
        year: 2011,
        description: "Solve clever puzzles using a gun that opens portals between two places. The humor and the co-op mode make it a favorite."
    },
    {
        id: 8,
        title: "Overcooked! 2",
        genre: "Simulation",
        platform: "PC, Consoles",
        rating: "E",
        year: 2018,
        description: "Run a chaotic kitchen with your friends. Chop, cook and serve before time runs out, and try not to start a fire."
    },
    {
        id: 9,
        title: "The Legend of Zelda: Breath of the Wild",
        genre: "Adventure",
        platform: "Nintendo Switch",
        rating: "E10+",
        year: 2017,
        description: "Explore a huge open world as Link. Climb anything, cook meals and decide for yourself where the adventure goes next."
    },
    {
        id: 10,
        title: "Splatoon 3",
        genre: "Action",
        platform: "Nintendo Switch",
        rating: "E10+",
        year: 2022,
        description: "Teams of squid kids battle by covering the map in ink. The matches are short, stylish and full of surprises."
    },
    {
        id: 11,
        title: "Hollow Knight",
        genre: "Action",
        platform: "PC, Consoles",
        rating: "E10+",
        year: 2017,
        description: "Wander through a haunted insect kingdom filled with secrets and tough bosses. It rewards patience and curiosity."
    },
    {
        id: 12,
        title: "Fortnite",
        genre: "Action",
        platform: "PC, Consoles, Mobile",
        rating: "T",
        year: 2017,
        description: "Land on an island with a squad, gather materials and be the last team standing. It is free to play and updated all the time."
    }
];

const FAVORITES_KEY = "pressStartFavorites";

// Reads the saved favorite ids from localStorage
function getFavorites() {
    const saved = localStorage.getItem(FAVORITES_KEY);

    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (error) {
            return [];
        }
    }

    return [];
}

// Saves the favorite ids to localStorage
function saveFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}