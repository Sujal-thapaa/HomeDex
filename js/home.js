// Images and messages for the hero slideshow
const heroImages = [
  "images/image9.jpg",
  "images/image10.jpg",
  "images/image11.jpg",
  "images/image12.jpg"
];

const heroMessages = [
  "Find housing options, assistance programs, and helpful tools all in one place.",
  "Compare apartments and homes that fit your budget.",
  "Learn about programs that can help pay your rent.",
  "Make an informed decision about where you live."
];

const hero = document.getElementById("hero");
const heroText = document.getElementById("heroText");
const heroDots = document.getElementById("heroDots");
let slideIndex = 0;

for (let i = 0; i < heroImages.length; i++) {
  const dot = document.createElement("button");
  dot.setAttribute("title", "Show slide " + (i + 1));
  dot.addEventListener("click", function () {
    showSlide(i);
  });
  heroDots.appendChild(dot);
}

// Show one slide and highlight its dot
function showSlide(index) {
  slideIndex = index;
  hero.style.backgroundImage = "url('" + heroImages[index] + "')";
  heroText.textContent = heroMessages[index];

  const dots = heroDots.children;
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  dots[index].classList.add("active");
}

function nextSlide() {
  let next = slideIndex + 1;
  if (next >= heroImages.length) {
    next = 0;
  }
  showSlide(next);
}

showSlide(0);
// Change the slide every 5 seconds
setInterval(nextSlide, 5000);

// Housing tips
const tips = [
  "Always read your lease carefully before signing.",
  "Try to keep rent at or below 30% of your monthly income.",
  "Visit a home in person (or by video) before paying any deposit.",
  "Never send money to a landlord you have not met or verified - it may be a scam.",
  "Take photos of the unit on move-in day to protect your security deposit.",
  "Ask if utilities like water, gas, or internet are included in the rent.",
  "Apply for housing assistance early - many waitlists are long.",
  "Check the neighborhood for bus routes, schools, and grocery stores."
];

const tipText = document.getElementById("tipText");
const tipBtn = document.getElementById("tipBtn");

// Show a different random tip
tipBtn.addEventListener("click", function () {
  let newTip = tipText.textContent;
  while (newTip === tipText.textContent) {
    newTip = tips[Math.floor(Math.random() * tips.length)];
  }
  tipText.textContent = newTip;
});
