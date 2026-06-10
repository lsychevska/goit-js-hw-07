function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const btn = document.querySelector(".change-color");
const colorName = document.querySelector("span.color");
const form = document.body;

btn.addEventListener("click", () => {
  const color = getRandomHexColor();
  colorName.textContent = color;
  form.style.backgroundColor = color;
});
