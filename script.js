
// OPEN SURPRISE

const openButton = document.getElementById("openButton");
const surprise = document.getElementById("surprise");

openButton.addEventListener("click", function () {
  surprise.classList.remove("hidden");
  surprise.scrollIntoView({ behavior: "smooth" });
});

// MUSIC BUTTON

const musicButton = document.getElementById("musicButton");
const youtubePlayer = document.getElementById("youtubePlayer");

musicButton.addEventListener("click", function () {
  youtubePlayer.classList.toggle("hidden");

  if (youtubePlayer.classList.contains("hidden")) {
    musicButton.textContent = "Play song ♡";
  } else {
    musicButton.textContent = "Hide song ♡";
  }
});

// REASONS I LOVE YOU

const reasons = [
  "Your beautiful smile ♡",
  "The way you make me happy.",
  "Your adorable personality.",
  "The way you make every day better.",
  "Your beautiful eyes.",
  "How much you mean to me.",
  "Your laugh makes me happy.",
  "Because you're my favourite person.",
  "Every little thing about you.",
  "Simply because you're you. ❤️"
];

const reasonText = document.getElementById("reason");
const reasonButton = document.getElementById("reasonButton");

let previousReason = -1;

reasonButton.addEventListener("click", function () {
  let randomReason;

  do {
    randomReason = Math.floor(Math.random() * reasons.length);
  } while (randomReason === previousReason && reasons.length > 1);

  previousReason = randomReason;
  reasonText.textContent = reasons[randomReason];
});

// FLOATING HEARTS

const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");

  heart.classList.add("heart");
  heart.textContent = "♡";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(function () {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 500);

// PHOTO POPUP

function openPhoto(src) {
  const popup = document.getElementById("photoPopup");
  const popupImage = document.getElementById("popupImage");

  popupImage.src = src;
  popup.classList.add("show");

  document.body.style.overflow = "hidden";
}

function closePhoto() {
  const popup = document.getElementById("photoPopup");

  popup.classList.remove("show");
  document.body.style.overflow = "";
}

// CLOSE PHOTO WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePhoto();
  }
});
