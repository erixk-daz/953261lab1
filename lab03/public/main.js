// 953261 Lab 3 — the page. This file runs in the BROWSER only (open http://localhost:3000).
// type="module" in index.html means: it can import, and it runs after the HTML is ready.
// Open DevTools (F12): Console shows your errors, Network shows every fetch.
import { getPageData, getWeather } from "/src/api.js";
import { menuList, filterMenu } from "/src/render.js";

// Find the elements once. querySelector returns null if nothing matches: check the id in index.html.
const shopName = document.querySelector("#shop-name");
const shopInfo = document.querySelector("#shop-info");
const status = document.querySelector("#status");
const list = document.querySelector("#menu");
const buttons = document.querySelectorAll(".filters button");
const weather = document.querySelector("#weather");

let menu = []; // filled after the fetch, used again by every click

// Given: draw the cards for one category
function showMenu(category) {
  list.innerHTML = menuList(filterMenu(menu, category));
}

async function start() {
  // TODO 1
  status.textContent = "Loading menu…";
  status.classList.remove("error");

  try {
    // TODO 2
    const data = await getPageData();
    shopName.textContent = data.shop.name;
    shopInfo.textContent =
      `Nimman, Chiang Mai · open 08:00–18:00 · ${data.shop.message}`;
    menu = data.menu;
    showMenu("all");
    status.textContent = "";
  } catch (err) {
    // TODO 3
    status.textContent =
      `Sorry, the menu could not be loaded (${err.message}). Please try again later.`;
    status.classList.add("error");
  }
}

// TODO 4
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    showMenu(button.dataset.category);
  });
});

// TODO 5
async function showWeather() {
  try {
    const w = await getWeather();
    const hhmm = w.time.slice(11, 16);
    weather.textContent =
      `Chiang Mai now: ${w.temperature} °C · humidity ${w.humidity}% · updated ${hhmm}`;
  } catch (err) {
    weather.textContent = "Weather is not available right now.";
  }
}
showWeather();


start();
