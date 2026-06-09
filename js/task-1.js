const categories = document.querySelector("#categories");

const items = categories.querySelectorAll(".item");
console.log(`Number of categories: ${items.length}`);

items.forEach((item) => {
  const header = item.querySelector("h2");
  console.log(`Category: ${header.textContent}`);

  const list = item.querySelectorAll("li");
  console.log(`Elements: ${list.length}`);
});
