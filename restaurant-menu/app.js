const MENU_SERVER_URL = "https://restaurant-menu-v1.firebaseio.com/.json";
const MENU_ITEM_SERVER_URL = "https://restaurant-menu-v1.firebaseio.com/menu/";

const MENU_ITEM_IMAGES = {
  burger: "./images/burger.jpg",
  gyros: "./images/chicken-gyros.png",
  quesadilla: "./images/chicken-quesadilla.jpg",
  tochitura: "./images/moldovan-stew.png",
};

const MENU_ITEM_CONTENT = [
  {
    matches: (name) => name.includes("kebab"),
    name: "Burger cu carne de curcan",
    ingredients:
      "Carne tocată de curcan, semințe de chimen prăjite, usturoi, oregano proaspăt, maghiran sau cimbru, lămâie, sare și piper.",
    image: MENU_ITEM_IMAGES.burger,
  },
  {
    matches: (name) => name.includes("gyros"),
    name: "Gyros din pui",
    ingredients:
      "Pulpă de pui, cartofi prăjiți, salată verde, roșii, ceapă, sos tzatziki și condimente.",
    image: MENU_ITEM_IMAGES.gyros,
  },
  {
    matches: (name) => /ques|quess/.test(name),
    name: "Quesadilla de pui",
    ingredients:
      "Foi de tortilla, piept de pui, ardei roșu, mozzarella, sos salsa și cartofi prăjiți.",
    image: MENU_ITEM_IMAGES.quesadilla,
  },
  {
    matches: (name) => name.includes("tochitur"),
    name: "Tochitură moldovenească",
    ingredients:
      "Carne de porc, bacon, cârnați, sos de roșii (pomodoro), telemea, condimente, mămăliguță și ou.",
    image: MENU_ITEM_IMAGES.tochitura,
  },
];

class MenuItem {
  constructor(id, data) {
    this.id = id;
    this.name = data.nume;
    this.image = data.imagine;
    this.ingredients = data.ingrediente;
  }

  static fromFirebase(id, data) {
    if (!data || typeof data !== "object") {
      throw new Error("Datele preparatului au un format invalid.");
    }

    const name = typeof data.nume === "string" ? data.nume.trim() : "";
    const image = typeof data.imagine === "string" ? data.imagine.trim() : "";
    const ingredients = typeof data.ingrediente === "string" ? data.ingrediente.trim() : "";

    if (!name || !ingredients) {
      throw new Error("Lipsesc informații esențiale despre preparat.");
    }

    const normalizedName = name.toLocaleLowerCase("ro");
    const content = MENU_ITEM_CONTENT.find((item) => item.matches(normalizedName));

    return new MenuItem(id, {
      nume: content?.name ?? name,
      imagine: content?.image ?? image,
      ingrediente: content?.ingredients ?? ingredients,
    });
  }
}

class MenuService {
  static async getMenu() {
    const response = await fetch(MENU_SERVER_URL);
    if (!response.ok) {
      throw new Error(`Nu am putut încărca meniul (HTTP ${response.status}).`);
    }

    const data = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Serverul nu a returnat un meniu valid.");
    }

    return Object.entries(data).map(([id, item]) => MenuItem.fromFirebase(id, item));
  }

  static async getMenuItem(id) {
    if (!id) {
      throw new Error("Nu a fost specificat preparatul.");
    }

    const itemResponse = await fetch(
      `${MENU_ITEM_SERVER_URL}${encodeURIComponent(id)}.json`,
    );
    if (!itemResponse.ok) {
      throw new Error(`Nu am putut încărca preparatul (HTTP ${itemResponse.status}).`);
    }

    const itemData = await itemResponse.json();
    if (itemData) {
      return MenuItem.fromFirebase(id, itemData);
    }

    // The supplied Firebase database currently stores items at the root, not /menu.
    const items = await MenuService.getMenu();
    const item = items.find((menuItem) => menuItem.id === id);
    if (!item) {
      throw new Error("Preparatul nu a fost găsit în meniu.");
    }

    return item;
  }
}

function createMenuImage(src, alt, className = "", loading = "lazy") {
  if (!src) {
    const placeholder = document.createElement("div");
    placeholder.className = `image-placeholder ${className}`.trim();
    placeholder.textContent = "Imagine indisponibilă";
    return placeholder;
  }

  const image = document.createElement("img");
  image.className = className;
  image.src = src;
  image.alt = alt;
  image.loading = loading;
  image.decoding = "async";
  image.fetchPriority = loading === "eager" ? "high" : "auto";
  image.addEventListener("error", () => {
    const placeholder = document.createElement("div");
    placeholder.className = `image-placeholder ${className}`.trim();
    placeholder.textContent = "Imagine indisponibilă";
    image.replaceWith(placeholder);
  }, { once: true });

  return image;
}
