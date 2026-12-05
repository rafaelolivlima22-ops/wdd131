// Suggestions page: form handling and saved suggestions
const SUGGESTIONS_KEY = "pressStartSuggestions";

const form = document.querySelector("#suggest-form");
const reasonField = document.querySelector("#reason");
const reasonCounter = document.querySelector("#reason-counter");
const formMessage = document.querySelector("#form-message");
const suggestionList = document.querySelector("#suggestion-list");
const clearButton = document.querySelector("#clear-suggestions");

function getSuggestions() {
    const saved = localStorage.getItem(SUGGESTIONS_KEY);

    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (error) {
            return [];
        }
    }

    return [];
}

// Makes user text safe before it is placed inside the page
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
}

function updateCounter() {
    const remaining = reasonField.maxLength - reasonField.value.length;

    reasonCounter.textContent = `${remaining} characters left`;
}

function renderSuggestions() {
    const suggestions = getSuggestions();

    if (suggestions.length === 0) {
        suggestionList.innerHTML = `<li>No suggestions yet. Be the first to send one!</li>`;
        clearButton.hidden = true;
        return;
    }

    clearButton.hidden = false;

    // Newest suggestion appears first
    suggestionList.innerHTML = suggestions
        .map((item) => `
            <li>
                <h3>${escapeHtml(item.title)}</h3>
                <p class="meta">${escapeHtml(item.genre)} | ${escapeHtml(item.platforms.join(", "))} | ${escapeHtml(item.mode)}</p>
                <p>${escapeHtml(item.reason)}</p>
                <p class="meta">Suggested by ${escapeHtml(item.name)} on ${item.date}</p>
            </li>`)
        .reverse()
        .join("");
}

function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(form);
    const platforms = data.getAll("platform");

    if (platforms.length === 0) {
        showMessage("Please choose at least one platform.", "error");
        return;
    }

    const suggestion = {
        name: data.get("name").trim(),
        email: data.get("email").trim(),
        title: data.get("title").trim(),
        genre: data.get("genre"),
        platforms: platforms,
        mode: data.get("mode"),
        reason: data.get("reason").trim(),
        date: new Date().toLocaleDateString()
    };

    const suggestions = getSuggestions();
    suggestions.push(suggestion);
    localStorage.setItem(SUGGESTIONS_KEY, JSON.stringify(suggestions));

    form.reset();
    updateCounter();
    renderSuggestions();
    showMessage(`Thanks, ${suggestion.name}! "${suggestion.title}" was added to your saved suggestions.`, "success");
}

function clearSuggestions() {
    localStorage.removeItem(SUGGESTIONS_KEY);
    renderSuggestions();
    showMessage(`All suggestions were cleared.`, "success");
}

form.addEventListener("submit", handleSubmit);
reasonField.addEventListener("input", updateCounter);
clearButton.addEventListener("click", clearSuggestions);

renderSuggestions();