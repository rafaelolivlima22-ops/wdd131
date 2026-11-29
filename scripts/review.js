// Track number of completed reviews with localStorage
let reviewCount = Number(window.localStorage.getItem("reviewCount")) || 0;
reviewCount++;
window.localStorage.setItem("reviewCount", reviewCount);

document.querySelector("#reviewCount").textContent = reviewCount;
document.querySelector("#reviewLabel").textContent = reviewCount === 1 ? "review" : "reviews";

// Show a summary of the submitted data
const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#summary");

function addItem(term, value) {
  const dt = document.createElement("dt");
  dt.textContent = term;
  const dd = document.createElement("dd");
  dd.textContent = value;
  summary.append(dt, dd);
}

if (params.has("product")) {
  const product = products.find((p) => p.id === params.get("product"));
  addItem("Product", product ? product.name : params.get("product"));
  addItem("Rating", "★".repeat(Number(params.get("rating")) || 0));
  addItem("Date of installation", params.get("installDate"));
  const features = params.getAll("features");
  addItem("Useful features", features.length ? features.join(", ") : "None selected");
  addItem("Written review", params.get("writtenReview") || "—");
  addItem("Name", params.get("userName") || "Anonymous");
}

// Footer content
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;