const heartsContainer = document.querySelector("#hearts");
const balloonsContainer = document.querySelector("#balloons");

const welcome = document.querySelector("#welcome");
const story = document.querySelector("#story");

const openBtn = document.querySelector("#openBtn");
const continueBtn = document.querySelector("#continueBtn");

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";
  heart.innerHTML = ["❤️", "💗", "💕", "💖", "💘"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 18 + Math.random() * 25 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 450);


// Create balloons
function createBalloons() {
  const balloonEmojis = ["🎈", "🎈", "🎈", "💗", "🎈", "💕"];

  for (let i = 0; i < 22; i++) {
    const balloon = document.createElement("div");

    balloon.className = "balloon";
    balloon.innerHTML =
      balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];

    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDelay = Math.random() * 2 + "s";

    balloonsContainer.appendChild(balloon);

    setTimeout(() => {
      balloon.remove();
    }, 7500);
  }
}


// Open My Heart
openBtn.addEventListener("click", () => {

  welcome.classList.remove("active");
  story.classList.add("active");

  createBalloons();

});


// Continue button
continueBtn.addEventListener("click", () => {

  alert(
    "Nourin ❤️\n\n" +
    "This is only the beginning...\n\n" +
    "There are still a few surprises waiting for you. 🌹"
  );

});

// Memories screen
const memories = document.querySelector("#memories");
const message = document.querySelector("#message");

const memoryContinue = document.querySelector("#memoryContinue");
const messageContinue = document.querySelector("#messageContinue");

// Continue from story → memories
continueBtn.addEventListener("click", () => {
  story.classList.remove("active");
  memories.classList.add("active");
});

// Memories → special message
memoryContinue.addEventListener("click", () => {
  memories.classList.remove("active");
  message.classList.add("active");
});

// Message button
messageContinue.addEventListener("click", () => {
  alert("Nourin ❤️\n\nAre you ready for the most important question?");
});
