const screens = [...document.querySelectorAll(".screen")];
const heartsLayer = document.getElementById("hearts-layer");
const petalsLayer = document.getElementById("petals-layer");
const confettiLayer = document.getElementById("confetti-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showScreen(id) {
  const current = document.querySelector(".screen.active");
  const next = document.getElementById(id);
  if (!next || next === current) return;

  if (current) {
    current.classList.add("transitioning-out");
    window.setTimeout(() => {
      current.classList.remove("active", "transitioning-out");
      next.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (id === "letter") startLetterTyping();
    }, reducedMotion ? 0 : 420);
  } else {
    next.classList.add("active");
  }
}

function createHeart() {
  if (reducedMotion) return;
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > .25 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 24}px`;
  heart.style.setProperty("--duration", `${7 + Math.random() * 7}s`);
  heart.style.setProperty("--drift", `${-60 + Math.random() * 120}px`);
  heartsLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function createPetal() {
  if (reducedMotion) return;
  const petal = document.createElement("span");
  petal.className = "rose-petal";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.setProperty("--duration", `${7 + Math.random() * 8}s`);
  petal.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
  petalsLayer.appendChild(petal);
  petal.addEventListener("animationend", () => petal.remove());
}

function burstConfetti(count = 100) {
  if (reducedMotion) return;
  const colors = ["#b5163b", "#e76d82", "#ffd1d8", "#c99a62", "#fff5ea"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${20 + Math.random() * 60}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--duration", `${2.6 + Math.random() * 2}s`);
    piece.style.setProperty("--drift", `${-180 + Math.random() * 360}px`);
    piece.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    piece.style.animationDelay = `${Math.random() * .35}s`;
    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

// Gentle ambient effects keep the experience alive without blocking interaction.
setInterval(createHeart, 650);
setInterval(createPetal, 900);

document.getElementById("open-surprise").addEventListener("click", () => {
  burstConfetti(75);
  showScreen("celebration");
});

document.getElementById("make-wish").addEventListener("click", (event) => {
  const message = document.getElementById("wish-message");
  message.textContent = "Close your eyes... and let every wish find you. 💖";
  event.currentTarget.querySelector("span").textContent = "Your Wish Is Coming True";
  burstConfetti(150);
});

document.getElementById("to-letter").addEventListener("click", () => showScreen("letter"));
document.getElementById("to-memories").addEventListener("click", () => showScreen("memories"));
document.getElementById("to-secret").addEventListener("click", () => showScreen("secret"));

const birthdayLetter = `Happy Birthday, My Angry Bird (Kukkapilla)! ❤️

You may be silent and not express much, but I know there's a lot hidden behind that quiet smile.

You are my favourite person, my cute little troublemaker, and someone who makes my life more beautiful.

I don't need you to change. Keep being the way you are.

I wish you endless happiness, beautiful memories and all the love in this world.

I am lucky to have you in my life.

Keep smiling, keep annoying me, and keep being my adorable Angry Bird.

With lots of love,
Nani ❤️`;

let letterStarted = false;

function startLetterTyping() {
  if (letterStarted) return;
  letterStarted = true;
  const target = document.getElementById("letter-copy");
  target.classList.add("typing");
  if (reducedMotion) {
    target.textContent = birthdayLetter;
    target.classList.remove("typing");
    return;
  }
  let index = 0;
  const timer = window.setInterval(() => {
    target.textContent = birthdayLetter.slice(0, index);
    index++;
    if (index > birthdayLetter.length) {
      window.clearInterval(timer);
      target.classList.remove("typing");
    }
  }, 24);
}

document.getElementById("open-envelope").addEventListener("click", (event) => {
  const envelope = event.currentTarget;
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  envelope.setAttribute("aria-expanded", "true");
  window.setTimeout(() => {
    document.getElementById("secret-message").classList.add("visible");
    burstConfetti(90);
  }, 900);
});

// Optional local music: add assets/music/birthday-music.mp3 to use this control.
const music = document.getElementById("birthday-music");
const musicControl = document.getElementById("music-control");
musicControl.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicControl.classList.add("playing");
      musicControl.setAttribute("aria-pressed", "true");
      musicControl.setAttribute("aria-label", "Pause background music");
    } catch (error) {
      musicControl.querySelector(".music-label").textContent = "No music";
      musicControl.title = "Add birthday-music.mp3 in assets/music";
    }
  } else {
    music.pause();
    musicControl.classList.remove("playing");
    musicControl.setAttribute("aria-pressed", "false");
    musicControl.setAttribute("aria-label", "Play background music");
  }
});
