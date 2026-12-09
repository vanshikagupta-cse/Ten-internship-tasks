const API = "https://rickandmortyapi.com/api/character/";
const input = document.getElementById("q");
const button = document.getElementById("go");
const errorEl = document.getElementById("error");
const statusEl = document.getElementById("status");
const results = document.getElementById("results");

// NEW TODAY: check the input and return an error message (empty string = OK)
function validate(value) {
  const v = value.trim();
  if (!v) return "Please enter a character name.";
  if (v.length < 2) return "Type at least 2 letters.";
  if (!/^[a-zA-Z\s.\-']+$/.test(v)) return "Use letters only. Numbers and symbols are not allowed.";
  return "";
}

function showError(message) {
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

function renderCards(characters) {
  results.innerHTML = "";
  characters.forEach((c) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = '<img alt=""><div class="body"><h3></h3><p></p></div>';
    card.querySelector("img").src = c.image;
    card.querySelector("img").alt = c.name;
    card.querySelector("h3").textContent = c.name;
    card.querySelector("p").textContent = `${c.status} · ${c.species}`;
    results.appendChild(card);
  });
}

async function searchCharacters() {
  const message = validate(input.value);
  showError(message);
  if (message) return;               // stop: do not call the API with bad input

  results.innerHTML = "";
  statusEl.textContent = "Loading...";
  button.disabled = true;

  try {
    const res = await fetch(API + "?name=" + encodeURIComponent(input.value.trim()));
    if (res.status === 404) throw new Error("No character found with that name.");
    if (!res.ok) throw new Error("Server error (" + res.status + "). Try again later.");
    const data = await res.json();
    renderCards(data.results);
    statusEl.textContent = "Found " + data.info.count + " character(s).";
  } catch (err) {
    statusEl.textContent = "";
    showError(err instanceof TypeError ? "Network problem. Check your internet." : err.message);
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", searchCharacters);
input.addEventListener("keydown", (e) => { if (e.key === "Enter") searchCharacters(); });
input.addEventListener("input", () => showError(""));
