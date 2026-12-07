// Sample homes (array of objects)
const listings = [
  {
    id: 1, name: "Maple Court Apartments", area: "Downtown", type: "Apartment",
    price: 850, beds: 1, baths: 1, pets: true,
    img: "images/image11.jpg",
    features: ["Near bus line", "Laundry on site"],
    desc: "Bright one-bedroom apartment within walking distance of shops, the library, and the main bus station. Water and trash included."
  },
  {
    id: 2, name: "Riverside Family Homes", area: "Riverside", type: "House",
    price: 1350, beds: 3, baths: 2, pets: true,
    img: "images/image2.jpg",
    features: ["Fenced yard", "Near schools"],
    desc: "Three-bedroom house with a fenced backyard, close to two elementary schools and a public park. Accepts housing vouchers."
  },
  {
    id: 3, name: "Oak Street Studios", area: "Midtown", type: "Apartment",
    price: 625, beds: 0, baths: 1, pets: false,
    img: "images/image13.jpg",
    features: ["Utilities included", "Furnished"],
    desc: "Affordable furnished studio, great for students or single workers. All utilities and Wi-Fi are included in the rent."
  },
  {
    id: 4, name: "Sunrise Senior Living", area: "Northside", type: "Senior Housing",
    price: 700, beds: 1, baths: 1, pets: true,
    img: "images/image14.jpg",
    features: ["Ages 62+", "Elevator", "Community room"],
    desc: "Income-based apartments for seniors 62 and older. Includes an elevator, grab bars, and weekly community activities."
  },
  {
    id: 5, name: "Cedar Shared House", area: "University", type: "Shared Room",
    price: 450, beds: 0, baths: 1, pets: false,
    img: "images/image15.jpg",
    features: ["Shared kitchen", "Near campus"],
    desc: "Private bedroom in a shared house with four roommates. Shared kitchen and living room, 5 minutes from campus."
  },
  {
    id: 6, name: "Willow Park Townhomes", area: "Eastside", type: "House",
    price: 1150, beds: 2, baths: 1.5, pets: true,
    img: "images/image9.jpg",
    features: ["Parking", "Washer/dryer"],
    desc: "Two-bedroom townhome with private parking and an in-unit washer and dryer. Quiet street next to a playground."
  },
  {
    id: 7, name: "Lincoln Heights Apartments", area: "Downtown", type: "Apartment",
    price: 980, beds: 2, baths: 1, pets: false,
    img: "images/image16.jpg",
    features: ["Income-restricted", "Gym"],
    desc: "Income-restricted two-bedroom units for households earning under 60% of area median income. Small fitness room on site."
  },
  {
    id: 8, name: "Pine Grove Cottage", area: "Southside", type: "House",
    price: 1050, beds: 2, baths: 1, pets: true,
    img: "images/image12.jpg",
    features: ["Garden", "Porch"],
    desc: "Cozy two-bedroom cottage with a small garden and front porch. Landlord accepts Section 8 vouchers."
  },
  {
    id: 9, name: "Harbor View Lofts", area: "Riverside", type: "Apartment",
    price: 1250, beds: 2, baths: 2, pets: true,
    img: "images/image17.jpg",
    features: ["River view", "Updated kitchen"],
    desc: "Modern two-bed, two-bath loft with an updated kitchen and river views. Pets welcome with a small deposit."
  },
  {
    id: 10, name: "Elm Street Rooms", area: "Midtown", type: "Shared Room",
    price: 500, beds: 0, baths: 1, pets: false,
    img: "images/image18.jpg",
    features: ["All bills paid", "Month-to-month"],
    desc: "Furnished private room with all bills paid and a flexible month-to-month lease. Good for new arrivals to the city."
  },
  {
    id: 11, name: "Golden Years Residences", area: "Westside", type: "Senior Housing",
    price: 780, beds: 1, baths: 1, pets: false,
    img: "images/image19.jpg",
    features: ["Ages 55+", "Meal program", "Shuttle"],
    desc: "Senior apartments with an optional meal program and free shuttle to doctor appointments and grocery stores."
  },
  {
    id: 12, name: "Brookside Family Duplex", area: "Northside", type: "House",
    price: 1500, beds: 4, baths: 2, pets: true,
    img: "images/image20.jpg",
    features: ["Large yard", "Garage"],
    desc: "Spacious four-bedroom duplex unit for large families, with a garage and big backyard. Close to the community center."
  }
];

const grid = document.getElementById("listingGrid");
const searchInput = document.getElementById("search");
const priceInput = document.getElementById("maxPrice");
const priceLabel = document.getElementById("priceLabel");
const bedSelect = document.getElementById("bedrooms");
const typeSelect = document.getElementById("type");
const sortSelect = document.getElementById("sort");
const petsCheck = document.getElementById("petsOnly");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

function bedText(beds) {
  if (beds === 0) {
    return "Studio/Room";
  }
  return beds + " bed";
}

// Build the HTML for one home card
function createCard(home) {
  let petText = "<span class='no'>No</span>";
  if (home.pets) {
    petText = "<span class='yes'>Yes</span>";
  }

  let featureHTML = "";
  for (let i = 0; i < home.features.length; i++) {
    featureHTML += "<li>" + home.features[i] + "</li>";
  }

  let html = "<article class='listing'>";

  html += "<div class='listing-photo'>";
  html += "<img src='" + home.img + "' alt='Photo of " + home.name + "'>";
  html += "<span class='price-tag'>$" + home.price + " / month</span>";
  html += "<span class='type-tag'>" + home.type + "</span>";
  html += "</div>";

  html += "<div class='listing-info'>";
  html += "<h2>" + home.name + "</h2>";

  html += "<table class='listing-table'>";
  html += "<tr><th>Area</th><td>" + home.area + "</td></tr>";
  html += "<tr><th>Bedrooms</th><td>" + bedText(home.beds) + "</td></tr>";
  html += "<tr><th>Bathrooms</th><td>" + home.baths + "</td></tr>";
  html += "<tr><th>Pets</th><td>" + petText + "</td></tr>";
  html += "</table>";

  html += "<ul class='features'>" + featureHTML + "</ul>";
  html += "<button class='plain-btn small' id='btn" + home.id + "' onclick='toggleDetails(" + home.id + ")'>Show Details</button>";

  html += "<p class='listing-desc' id='desc" + home.id + "'>" + home.desc +
          "<br><strong>Income needed (3x rent):</strong> $" + (home.price * 3) + " per month</p>";
  html += "</div>";
  html += "</article>";
  return html;
}

// Check if a home matches the filters
function matchesFilters(home) {
  const searchText = searchInput.value.toLowerCase().trim();
  const maxPrice = parseInt(priceInput.value);
  const beds = bedSelect.value;
  const type = typeSelect.value;

  const name = home.name.toLowerCase();
  const area = home.area.toLowerCase();
  if (name.indexOf(searchText) === -1 && area.indexOf(searchText) === -1) {
    return false;
  }

  if (home.price > maxPrice) {
    return false;
  }

  if (beds === "3") {
    if (home.beds < 3) {
      return false;
    }
  } else if (beds !== "any") {
    if (home.beds !== parseInt(beds)) {
      return false;
    }
  }

  if (type !== "any" && home.type !== type) {
    return false;
  }

  if (petsCheck.checked && !home.pets) {
    return false;
  }

  return true;
}

// Filter, sort and show the homes
function showListings() {
  priceLabel.textContent = "$" + priceInput.value;

  const results = [];
  for (let i = 0; i < listings.length; i++) {
    if (matchesFilters(listings[i])) {
      results.push(listings[i]);
    }
  }

  if (sortSelect.value === "low") {
    results.sort(function (a, b) { return a.price - b.price; });
  } else if (sortSelect.value === "high") {
    results.sort(function (a, b) { return b.price - a.price; });
  } else {
    results.sort(function (a, b) { return b.beds - a.beds; });
  }

  let html = "";
  for (let i = 0; i < results.length; i++) {
    html += createCard(results[i]);
  }
  grid.innerHTML = html;

  resultCount.textContent = "Showing " + results.length + " of " + listings.length + " homes";

  if (results.length === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}

searchInput.addEventListener("input", showListings);
priceInput.addEventListener("input", showListings);
bedSelect.addEventListener("change", showListings);
typeSelect.addEventListener("change", showListings);
sortSelect.addEventListener("change", showListings);
petsCheck.addEventListener("change", showListings);

const filterForm = document.getElementById("filterForm");

filterForm.addEventListener("reset", function () {
  setTimeout(showListings, 10);
});

filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
});

// Show or hide a home's details
function toggleDetails(id) {
  const desc = document.getElementById("desc" + id);
  const button = document.getElementById("btn" + id);

  if (desc.style.display === "block") {
    desc.style.display = "none";
    button.textContent = "Show Details";
  } else {
    desc.style.display = "block";
    button.textContent = "Hide Details";
  }
}

showListings();
