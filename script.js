const API_KEY = "DEMO_KEY";
const content = document.getElementById("content");
const loading = document.getElementById("loading");
const app = document.getElementById("app");

let cooldown = 10;

// LOADING 10 DETIK
const timer = setInterval(() => {
  document.getElementById("countdown").innerText = `Cooldown: ${cooldown}s`;
  cooldown--;
  if (cooldown < 0) {
    clearInterval(timer);
    loading.style.display = "none";
    app.classList.remove("hidden");
    loadNASA();
  }
}, 1000);

// LOAD BANYAK DATA NASA
async function loadNASA(count = 10) {
  const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=${count}`;
  const res = await fetch(url);
  const data = await res.json();

  data.forEach(item => {
    if (item.media_type !== "image") return;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.url}" alt="NASA Image">
      <h3>${item.title}</h3>
      <small>${item.date}</small>
      <p>${item.explanation.substring(0,120)}...</p>
      <button onclick="toggleInfo(this)">Perlihatkan semua informasi</button>
      <div class="full hidden">
        <p>${item.explanation}</p>
      </div>
    `;

    content.appendChild(card);
  });
}

// TOGGLE INFO
function toggleInfo(btn) {
  const full = btn.nextElementSibling;
  full.classList.toggle("hidden");
  btn.innerText = full.classList.contains("hidden")
    ? "Perlihatkan semua informasi"
    : "Sembunyikan informasi";
}

// LOAD MORE
function loadMoreNASA() {
  loadNASA(10);
}

// REFRESH
function reloadNASA() {
  content.innerHTML = "";
  loadNASA(10);
}