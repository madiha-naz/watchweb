/* Alberto Watch Company: a small client-side SPA with demo product data. */
// Sample catalog data keeps the project self-contained; details are illustrative.
var products = [
  { id: "rolex-datejust", brand: "Rolex", model: "Datejust 36", category: "Luxury", year: "Modern classic", price: 8950, movement: "Swiss automatic", water: "100 m / 330 ft", material: "Oystersteel and white gold", description: "An enduring everyday icon, known for its balanced proportions, fluted bezel, and instantly familiar date window. This sample listing represents a modern 36 mm configuration.", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80", alt: "Classic steel wristwatch with a dark dial" },
  { id: "rolex-submariner", brand: "Rolex", model: "Submariner Date", category: "Luxury", year: "Modern classic", price: 13900, movement: "Swiss automatic", water: "300 m / 1,000 ft", material: "Oystersteel", description: "A purpose-built diver that became a design classic. Its robust case, clear dial, and rotating bezel make it equally at home in the water or on dry land.", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80", alt: "Luxury diver-style watch photographed close up" },
  { id: "rolex-oyster-vintage", brand: "Rolex", model: "Oyster Perpetual (Vintage)", category: "Vintage", year: "1980s example", price: 5800, movement: "Swiss automatic", water: "Varies by condition", material: "Stainless steel", description: "A pre-owned vintage example with the clean lines and understated dial that have made the Oyster Perpetual a lasting favourite. Vintage condition and service history should always be assessed in person.", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80", alt: "Vintage-inspired watch on a wrist in warm light" },
  { id: "rolex-explorer", brand: "Rolex", model: "Explorer 36", category: "Luxury", year: "Modern classic", price: 7900, movement: "Swiss automatic", water: "100 m / 330 ft", material: "Oystersteel", description: "A legible, no-nonsense companion with a celebrated history of exploration. The pared-back dial and sturdy construction make it a natural daily watch.", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80", alt: "Minimal steel watch against a dark background" },
  { id: "mk-lexington", brand: "Michael Kors", model: "Lexington Chronograph", category: "Luxury", year: "Contemporary", price: 325, movement: "Quartz chronograph", water: "50 m / 165 ft", material: "Gold-tone stainless steel", description: "A confident chronograph with a warm gold-tone finish and practical everyday timing functions. A polished choice for workdays and evenings.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", alt: "Gold-toned fashion watch with a bright dial" },
  { id: "mk-access", brand: "Michael Kors", model: "Access Gen 6", category: "Smart Watches", year: "Connected style", price: 350, movement: "Smartwatch with connected sensors", water: "Splash resistant", material: "Stainless steel case", description: "A connected watch with notifications and activity features in a familiar fashion-forward design. App compatibility and feature support can depend on your phone and software version.", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80", alt: "Modern smartwatch with a dark display" },
  { id: "citizen-promaster", brand: "Citizen", model: "Promaster Diver Eco-Drive", category: "Luxury", year: "Light-powered", price: 595, movement: "Eco-Drive solar quartz", water: "200 m / 660 ft", material: "Stainless steel", description: "A capable diver-style watch powered by light. Citizen Eco-Drive technology stores energy, so regular battery changes are not part of the routine.", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80", alt: "Sport diver watch with a brushed metal case" },
  { id: "citizen-corso", brand: "Citizen", model: "Corso Eco-Drive", category: "Luxury", year: "Everyday dress", price: 375, movement: "Eco-Drive solar quartz", water: "100 m / 330 ft", material: "Stainless steel", description: "A refined everyday watch with a clean dial and light-powered movement. A versatile companion that moves easily from the office to the weekend.", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80", alt: "Silver dress watch with a simple face" },
  { id: "citizen-vintage", brand: "Citizen", model: "Eco-Drive Heritage (Pre-owned)", category: "Vintage", year: "Pre-owned example", price: 245, movement: "Eco-Drive solar quartz", water: "Confirm by inspection", material: "Stainless steel", description: "A pre-owned heritage-style Citizen selected for its easy-wearing proportions and practical solar movement. Exact reference, condition, and service history vary by piece.", image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=80", alt: "Classic pre-owned style watch with a leather strap" },
  { id: "bulova-lunar", brand: "Bulova", model: "Lunar Pilot Chronograph", category: "Luxury", year: "Heritage chronograph", price: 695, movement: "High-precision quartz", water: "50 m / 165 ft", material: "Stainless steel", description: "A chronograph inspired by Bulova's space-age history. Its distinctive case and detailed dial celebrate practical precision with a little character.", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80", alt: "Detailed chronograph watch with a polished case" },
  { id: "bulova-super-seville", brand: "Bulova", model: "Super Seville (Vintage)", category: "Vintage", year: "1970s example", price: 1350, movement: "Automatic (reference dependent)", water: "Not guaranteed; inspect first", material: "Stainless steel", description: "A pre-owned vintage-inspired example with the unmistakable character of the era. A watchmaker should inspect vintage seals and movement condition before wear.", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80", alt: "Retro-inspired metal bracelet watch" },
  { id: "alberto-wall-clock", brand: "Alberto", model: "No. 8 Wall Clock", category: "Wall/Desk Clocks", year: "Alberto Objects", price: 185, movement: "Quiet quartz", water: "Indoor use", material: "Brushed brass and mineral glass", description: "A clean-faced wall clock for the spaces where you gather. Quiet quartz movement keeps the room peaceful while the warm metal finish adds a little glow.", image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80", alt: "Minimal round wall clock in a warm interior" },
  { id: "alberto-desk-clock", brand: "Alberto", model: "No. 2 Desk Clock", category: "Wall/Desk Clocks", year: "Alberto Objects", price: 125, movement: "Quiet quartz", water: "Indoor use", material: "Satin-finish steel", description: "A compact desk-side clock with a calm face and considered details. Made to make a bedside table, bookshelf, or work space feel a little more personal.", image: "https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=900&q=80", alt: "Desk clock styled on a shelf" }
];

var views = document.querySelectorAll(".view");
var productGrid = document.getElementById("product-grid");
var catalogCount = document.getElementById("catalog-count");
var activeCategory = "All";
var visitorKey = "albertoWatchVisitCount";
var stores = {
  flagship: { name: "Alberto Flagship", area: "NEW YORK, NY", address: "100 Example Avenue, New York, NY", hours: "Mon–Sat, 10am–6pm", services: "Watch retail · Repair intake · Appraisals" },
  brooklyn: { name: "Alberto Brooklyn", area: "BROOKLYN, NY", address: "25 Sample Street, Brooklyn, NY", hours: "Tue–Sat, 10am–6pm", services: "Watch retail · Repair intake" },
  westchester: { name: "Alberto Westchester", area: "WHITE PLAINS, NY", address: "8 Placeholder Road, White Plains, NY", hours: "Mon–Fri, 9am–5pm", services: "Appraisals · Repair intake · Watch retail" }
};

function hasClass(element, name) {
  return (" " + element.className + " ").indexOf(" " + name + " ") !== -1;
}

function addClass(element, name) {
  if (!hasClass(element, name)) element.className += (element.className ? " " : "") + name;
}

function removeClass(element, name) {
  element.className = (" " + element.className + " ").replace(" " + name + " ", " ").replace(/^\s+|\s+$/g, "");
}

function closest(element, selector) {
  while (element && element.nodeType === 1) {
    if (element.matches ? element.matches(selector) : element.msMatchesSelector ? element.msMatchesSelector(selector) : element.webkitMatchesSelector && element.webkitMatchesSelector(selector)) return element;
    element = element.parentNode;
  }
  return null;
}

function money(amount) {
  return "$" + amount.toLocaleString("en-US");
}

function visitCount() {
  var badge = document.getElementById("visitor-count");
  var count = 1;
  try {
    var stored = parseInt(window.localStorage.getItem(visitorKey), 10);
    if (!isNaN(stored) && stored > 0) count = stored + 1;
    window.localStorage.setItem(visitorKey, String(count));
  } catch (error) {
    badge.title = "Visit count could not be saved in this browser.";
    if (window.console && window.console.warn) window.console.warn("Visitor count storage is unavailable.", error);
  }
  badge.textContent = String(count);
}

function renderProducts() {
  // Keep the product cards and the price list working from the same catalog.
  var visible = [];
  var i;
  var card;
  var image;
  var copy;
  var category;
  var title;
  var price;
  var query = "";
  var search = document.getElementById("price-search");
  if (search) query = search.value.toLowerCase().replace(/^\s+|\s+$/g, "");

  for (i = 0; i < products.length; i += 1) {
    var searchable = (products[i].brand + " " + products[i].model + " " + products[i].category).toLowerCase();
    if ((activeCategory === "All" || products[i].category === activeCategory) && searchable.indexOf(query) !== -1) visible.push(products[i]);
  }

  productGrid.innerHTML = "";
  for (i = 0; i < visible.length; i += 1) {
    card = document.createElement("article");
    card.className = "product-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "View details for " + visible[i].brand + " " + visible[i].model);
    card.setAttribute("data-product-id", visible[i].id);

    image = document.createElement("img");
    image.src = visible[i].image;
    image.alt = visible[i].alt;
    image.loading = "lazy";

    copy = document.createElement("div");
    copy.className = "product-card-copy";
    category = document.createElement("span");
    category.textContent = visible[i].brand + " · " + visible[i].category;
    title = document.createElement("h2");
    title.textContent = visible[i].model;
    price = document.createElement("div");
    price.className = "product-card-price";
    price.innerHTML = "<span>Sample price</span><span>" + money(visible[i].price) + "</span>";
    copy.appendChild(category);
    copy.appendChild(title);
    copy.appendChild(price);
    card.appendChild(image);
    card.appendChild(copy);
    productGrid.appendChild(card);
  }
  catalogCount.textContent = visible.length + (visible.length === 1 ? " piece" : " pieces") + " in this collection";
}

function renderPriceList() {
  var query = document.getElementById("price-search").value.toLowerCase().replace(/^\s+|\s+$/g, "");
  var sort = document.getElementById("price-sort").value;
  var matching = [];
  var rows = document.getElementById("price-rows");
  var i;
  for (i = 0; i < products.length; i += 1) {
    var text = (products[i].model + " " + products[i].brand + " " + products[i].category).toLowerCase();
    if (text.indexOf(query) !== -1) matching.push(products[i]);
  }
  matching.sort(function (a, b) {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "name") return a.model.localeCompare(b.model);
    return products.indexOf(a) - products.indexOf(b);
  });
  rows.innerHTML = "";
  for (i = 0; i < matching.length; i += 1) {
    var row = document.createElement("tr");
    row.innerHTML = "<td>" + matching[i].model + "</td><td>" + matching[i].brand + "</td><td>" + matching[i].category + "</td><td>" + money(matching[i].price) + "</td><td><button class=\"table-detail\" type=\"button\" data-details=\"" + matching[i].id + "\">View details →</button></td>";
    rows.appendChild(row);
  }
  if (!matching.length) {
    var empty = document.createElement("tr");
    empty.innerHTML = "<td colspan=\"5\">No matching watches. Try another search.</td>";
    rows.appendChild(empty);
  }
}

function findProduct(id) {
  var i;
  for (i = 0; i < products.length; i += 1) if (products[i].id === id) return products[i];
  return null;
}

function openProduct(id) {
  var product = findProduct(id);
  if (!product) return;
  var modal = document.getElementById("product-modal");
  var content = document.getElementById("modal-content");
  content.innerHTML = "";

  var article = document.createElement("div");
  article.className = "modal-product";
  var image = document.createElement("img");
  image.src = product.image;
  image.alt = product.alt;
  var copy = document.createElement("div");
  copy.className = "modal-copy";
  var details = document.createElement("div");
  details.innerHTML = "<p class=\"eyebrow\"><span></span> " + product.category.toUpperCase() + " · " + product.year.toUpperCase() + "</p>" +
    "<h2 id=\"modal-title\">" + product.model + "</h2><p class=\"modal-brand\">" + product.brand + "</p>" +
    "<p>" + product.description + "</p>" +
    "<div class=\"spec-list\"><div><span>Movement</span><strong>" + product.movement + "</strong></div>" +
    "<div><span>Water resistance</span><strong>" + product.water + "</strong></div>" +
    "<div><span>Case material</span><strong>" + product.material + "</strong></div>" +
    "<div><span>Sample price</span><strong>" + money(product.price) + "</strong></div></div>" +
    "<p class=\"fine-print\">Illustrative product details only. Confirm the exact model and specifications with the store.</p>";
  copy.appendChild(details);
  article.appendChild(image);
  article.appendChild(copy);
  content.appendChild(article);
  addClass(modal, "is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  var closeButton = modal.querySelector(".modal-close");
  if (closeButton) closeButton.focus();
}

function closeProduct() {
  var modal = document.getElementById("product-modal");
  removeClass(modal, "is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function closeLightbox() {
  var lightbox = document.getElementById("lightbox");
  removeClass(lightbox, "is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateActiveNavigation(id) {
  var links = document.querySelectorAll(".main-nav a");
  var i;
  for (i = 0; i < links.length; i += 1) {
    if (links[i].getAttribute("href") === "#" + id) {
      addClass(links[i], "is-current");
      links[i].setAttribute("aria-current", "page");
    } else {
      removeClass(links[i], "is-current");
      links[i].removeAttribute("aria-current");
    }
  }
}

var routeTimer = null;
function showView(id, updateHash) {
  // Hash navigation makes each SPA view linkable and keeps browser back/forward useful.
  var target = document.getElementById(id);
  var current = null;
  var i;
  if (!target || !hasClass(target, "view")) target = document.getElementById("home");
  for (i = 0; i < views.length; i += 1) if (!views[i].hidden) current = views[i];
  if (routeTimer) window.clearTimeout(routeTimer);

  function activate() {
    for (var j = 0; j < views.length; j += 1) {
      views[j].hidden = views[j] !== target;
      removeClass(views[j], "is-active");
      removeClass(views[j], "is-leaving");
    }
    target.hidden = false;
    addClass(target, "is-active");
    window.scrollTo(0, 0);
    routeTimer = null;
  }

  if (current && current !== target) {
    removeClass(current, "is-active");
    addClass(current, "is-leaving");
    routeTimer = window.setTimeout(activate, 140);
  } else {
    activate();
  }
  updateActiveNavigation(target.id);
  if (updateHash && window.location.hash !== "#" + target.id) window.location.hash = target.id;

  var nav = document.getElementById("main-nav");
  var toggle = document.querySelector(".nav-toggle");
  removeClass(nav, "is-open");
  toggle.setAttribute("aria-expanded", "false");
}

function selectCategory(category) {
  activeCategory = category || "All";
  var buttons = document.querySelectorAll(".filter-button");
  var i;
  for (i = 0; i < buttons.length; i += 1) {
    var selected = buttons[i].getAttribute("data-filter") === activeCategory;
    if (selected) addClass(buttons[i], "is-selected");
    else removeClass(buttons[i], "is-selected");
    buttons[i].setAttribute("aria-pressed", selected ? "true" : "false");
  }
  renderProducts();
}

function setupForms() {
  var forms = document.querySelectorAll(".inquiry-form");
  var i;
  for (i = 0; i < forms.length; i += 1) {
    forms[i].addEventListener("submit", function (event) {
      event.preventDefault();
      var status = this.querySelector(".form-status");
      if (status) status.textContent = "Everything looks good. This demo does not send or store your information—please contact the store directly using the details shown.";
    });
    forms[i].addEventListener("input", function () {
      var status = this.querySelector(".form-status");
      if (status) status.textContent = "";
    });
  }
}

function updateClock() {
  var now = new Date();
  var clock = document.getElementById("live-clock");
  try {
    clock.textContent = now.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", second: "2-digit" });
  } catch (error) {
    clock.textContent = now.toString();
  }
}

function setupLocation() {
  var button = document.getElementById("location-button");
  var label = document.getElementById("location-text");
  button.addEventListener("click", function () {
    if (!navigator.geolocation) {
      label.textContent = "Location: Flagship Showroom (location unavailable)";
      return;
    }
    label.textContent = "Checking location…";
    try {
      navigator.geolocation.getCurrentPosition(function (position) {
        label.textContent = "Location: " + position.coords.latitude.toFixed(3) + ", " + position.coords.longitude.toFixed(3);
        button.title = "Coordinates are shown only in this browser.";
      }, function (error) {
        if (error.code === 1) label.textContent = "Location: Flagship Showroom (Location access declined)";
        else label.textContent = "Location: Flagship Showroom (location unavailable)";
      }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
    } catch (error) {
      label.textContent = "Location: Flagship Showroom (location unavailable)";
      if (window.console && window.console.warn) window.console.warn("Browser location request is unavailable.", error);
    }
  });
}

function setupStores() {
  var list = document.getElementById("store-list");
  list.addEventListener("click", function (event) {
    var button = closest(event.target, "[data-store]");
    if (!button) return;
    var store = stores[button.getAttribute("data-store")];
    if (!store) return;
    var buttons = list.querySelectorAll(".store-choice");
    var i;
    for (i = 0; i < buttons.length; i += 1) removeClass(buttons[i], "is-selected");
    addClass(button, "is-selected");
    for (i = 0; i < buttons.length; i += 1) buttons[i].setAttribute("aria-pressed", buttons[i] === button ? "true" : "false");
    document.getElementById("store-name").textContent = store.name;
    document.getElementById("store-area").textContent = store.area;
    document.getElementById("store-hours").textContent = store.address + " · " + store.hours;
    document.getElementById("store-services").textContent = store.services;
  });
}

function setupGallery() {
  var grid = document.getElementById("gallery-grid");
  grid.addEventListener("click", function (event) {
    var item = closest(event.target, ".gallery-item");
    if (!item) return;
    var image = document.getElementById("lightbox-image");
    image.src = item.getAttribute("data-image");
    image.alt = item.querySelector("img").alt;
    document.getElementById("lightbox-caption").textContent = item.getAttribute("data-caption");
    var lightbox = document.getElementById("lightbox");
    addClass(lightbox, "is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.querySelector(".lightbox-close").focus();
  });
}

document.addEventListener("click", function (event) {
  var target = event.target.nodeType === 3 ? event.target.parentNode : event.target;
  var link = closest(target, "a[href^='#']");
  var categoryLink = link && link.getAttribute("data-category-link");
  var viewId;

  if (link) {
    viewId = link.getAttribute("href").substring(1);
    if (document.getElementById(viewId) && hasClass(document.getElementById(viewId), "view")) {
      event.preventDefault();
      if (categoryLink) selectCategory(categoryLink);
      showView(viewId, true);
      return;
    }
  }

  var productCard = closest(target, ".product-card");
  if (productCard) openProduct(productCard.getAttribute("data-product-id"));

  var detailButton = closest(target, "[data-details]");
  if (detailButton) openProduct(detailButton.getAttribute("data-details"));

  if (closest(target, "[data-close-modal]")) closeProduct();
  if (closest(target, "[data-close-lightbox]")) closeLightbox();
  if (target.id === "lightbox") closeLightbox();

  var filterButton = closest(target, "[data-filter]");
  if (filterButton) selectCategory(filterButton.getAttribute("data-filter"));
});

document.getElementById("product-grid").addEventListener("keydown", function (event) {
  var card = closest(event.target, ".product-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProduct(card.getAttribute("data-product-id"));
  }
});

document.getElementById("price-search").addEventListener("input", renderPriceList);
document.getElementById("price-sort").addEventListener("change", renderPriceList);
document.getElementById("nav-toggle").addEventListener("click", function () {
  var nav = document.getElementById("main-nav");
  var expanded = this.getAttribute("aria-expanded") === "true";
  if (expanded) removeClass(nav, "is-open");
  else addClass(nav, "is-open");
  this.setAttribute("aria-expanded", expanded ? "false" : "true");
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProduct();
    closeLightbox();
  }
});
window.addEventListener("hashchange", function () {
  var id = window.location.hash.substring(1) || "home";
  showView(id, false);
});

var initialView = window.location.hash.substring(1) || "home";
showView(initialView, false);
visitCount();
renderProducts();
renderPriceList();
setupForms();
setupLocation();
setupStores();
setupGallery();
document.getElementById("current-year").textContent = String(new Date().getFullYear());
updateClock();
window.setInterval(updateClock, 1000);