const menuContainer = document.getElementById("menu-list");
const menuStatus = document.getElementById("menu-status");

function renderMenu(items) {
  menuContainer.replaceChildren();

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const link = document.createElement("a");
    link.href = `./detail.html?id=${encodeURIComponent(item.id)}`;
    link.setAttribute("aria-label", `Vezi detalii: ${item.name}`);
    link.append(createMenuImage(item.image, item.name, "", index === 0 ? "eager" : "lazy"));

    const copy = document.createElement("div");
    copy.className = "menu-card-copy";

    const title = document.createElement("h2");
    title.textContent = item.name;

    const ingredients = document.createElement("p");
    ingredients.textContent = item.ingredients;

    const callToAction = document.createElement("div");
    callToAction.className = "menu-card-cta";
    const callToActionText = document.createElement("span");
    callToActionText.textContent = "Vezi detaliile";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    callToAction.append(callToActionText, arrow);

    copy.append(title, ingredients, callToAction);
    link.append(copy);
    card.append(link);
    menuContainer.append(card);
  });
}

async function initializeMenu() {
  try {
    const items = await MenuService.getMenu();
    if (items.length === 0) {
      menuStatus.textContent = "Momentan nu sunt preparate disponibile.";
      return;
    }

    menuStatus.hidden = true;
    renderMenu(items);
  } catch (error) {
    menuStatus.textContent = error.message;
    menuStatus.classList.add("error");
  }
}

initializeMenu();
