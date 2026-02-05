const typedText = document.getElementById("typed");
const cursor = document.getElementById("cursor");
const flower = document.getElementById("flower");

const messages = [
  "HELLO MAMA A..",
  "HAPPY BIRTHDAY..",
  "YOU ARE THE BEST MAMA IN THE WORLD..",
  "I WISH YOU ALL THE BEST..",
  "MAY ALL YOUR DREAMS COME TRUE..",
    "I HAVE SOMETHING FOR YOU"
];

let messageIndex = 0;
let charIndex = 0;
let typing = true;

function typeEffect() {
  if (typing) {
    if (charIndex < messages[messageIndex].length) {
      typedText.textContent += messages[messageIndex][charIndex];
      charIndex++;
      setTimeout(typeEffect, 180);
    } else {
      setTimeout(() => typing = false, 1200);
      setTimeout(typeEffect, 1200);
    }
  } else {
    if (charIndex > 0) {
      typedText.textContent =
        messages[messageIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(typeEffect, 100);
    } else {
      typing = true;
      messageIndex++;

      if (messageIndex < messages.length) {
        setTimeout(typeEffect, 600);
      } else {
        showFlower();
      }
    }
  }
}

function showFlower() {
  typedText.textContent = "";
  cursor.style.display = "none";
  flower.classList.add("show");
}

typeEffect();
