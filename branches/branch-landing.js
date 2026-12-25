const INSTAGRAM_URL = "https://www.instagram.com/sladkiy_miruz/";
const TELEGRAM_URL = "https://t.me/ILVIRAMAX";
const ONLINE_SHOP_URL = "https://t.me/SladkiyMirUz_bot?startapp=promo";

async function renderBranchPage() {
  const branchId = document.body.dataset.branch;
  const configResponse = await fetch("../branches.json?v=branch-locations-2026-12-25");
  if (!configResponse.ok) throw new Error("Не удалось загрузить данные филиала");
  const config = await configResponse.json();
  const branch = config.branches[branchId];
  if (!branch) throw new Error("Филиал не найден");

  document.title = `${branch.name} — Сладкий Мир`;
  document.querySelector("[data-branch-name]").textContent = branch.name;
  document.querySelector("[data-instagram]").href = INSTAGRAM_URL;
  document.querySelector("[data-telegram]").href = TELEGRAM_URL;
  document.querySelector("[data-online-shop]").href = ONLINE_SHOP_URL;
  const location = document.querySelector("[data-location]");
  location.textContent = branch.address || "Адрес филиала и точка на карте появятся здесь.";

  const mapButton = document.querySelector("[data-map]");
  const mapUrl = branch.mapUrl || (branch.address
    ? `https://yandex.uz/maps/?text=${encodeURIComponent(`${branch.address}, Ташкент, Узбекистан`)}`
    : "");
  if (mapUrl) {
    mapButton.href = mapUrl;
    mapButton.removeAttribute("aria-disabled");
    mapButton.removeAttribute("tabindex");
  } else {
    mapButton.removeAttribute("href");
    mapButton.setAttribute("aria-disabled", "true");
    mapButton.setAttribute("tabindex", "-1");
  }
}

renderBranchPage().catch((error) => {
  document.querySelector("[data-branch-name]").textContent = "Сладкий Мир";
  console.error(error);
});