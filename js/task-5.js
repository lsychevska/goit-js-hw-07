function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const btn = document.querySelector(".change-color");
const form = document.querySelector(".widget");

btn.addEventListener("click", () => {
  form.style.backgroundColor = getRandomHexColor();
});
