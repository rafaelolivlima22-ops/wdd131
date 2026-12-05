// Runs on every page: fills in the footer dates
const yearSpan = document.querySelector("#year");
const lastModified = document.querySelector("#last-modified");

function showFooterDates() {
    const currentYear = new Date().getFullYear();

    yearSpan.textContent = `${currentYear}`;
    lastModified.textContent = `Last modified: ${document.lastModified}`;
}

showFooterDates();