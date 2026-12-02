const detailStatus = document.getElementById("detail-status");
const detailContainer = document.getElementById("menu-item-detail");

function renderMenuItem(item) {
  const image = createMenuImage(item.image, item.name);
  const copy = document.createElement("div");
  copy.className = "detail-copy";

  const title = document.createElement("h1");
  title.textContent = item.name;

  const ingredientsTitle = document.createElement("h2");
  ingredientsTitle.textContent = "Ingrediente";

  const ingredients = document.createElement("p");
  ingredients.textContent = item.ingredients;

  copy.append(title, ingredientsTitle, ingredients);
  detailContainer.replaceChildren(image, copy);
}

async function initializeDetail() {
  const id = new URLSearchParams(window.location.search).get("id");

  try {
    const item = await MenuService.getMenuItem(id);
    renderMenuItem(item);
    detailStatus.hidden = true;
    document.title = `${item.name} - Detalii preparat`;
  } catch (error) {
    detailStatus.textContent = error.message;
    detailStatus.classList.add("error");
  }
}

initializeDetail();
