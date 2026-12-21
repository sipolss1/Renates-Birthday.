

const openButton = document.getElementById("openButton");
const surprise = document.getElementById("surprise");

openButton.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  surprise.scrollIntoView({ behavior: "smooth" });
});

const musicButton = document.getElementById("musicButton");
const youtubePlayer = document.getElementById("youtubePlayer");

musicButton.addEventListener("click", () => {
  youtubePlayer.classList.toggle("hidden");

  musicButton.textContent = youtubePlayer.classList.contains("hidden")
    ? "Play song ♡"
    : "Hide player ♡";
});

const reasons = [
  "Your beautiful personality ♡",
  "The way you make me happy",
  "Your adorable smile",
  "Every moment I spend with you",
  "The way you make ordinary days special",
  "Because you're my sweetheart",
  "Simply because you're you 💗"
];

document.getElementById("reasonButton").addEventListener("click", () => {
  const random = reasons[Math.floor(Math.random() * reasons.length)];
  document.getElementById("reason").textContent = random;
});

const hearts = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 500);
