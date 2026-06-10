const form = document.querySelector(".login-form");
const emailSelector = form.querySelector('[type="email"]');
const passwordSelector = form.querySelector('[type="password"]');

form.addEventListener("submit", actionsOnSubmit);

function actionsOnSubmit(event) {
  event.preventDefault();

  const email = emailSelector.value.trim();
  const password = passwordSelector.value.trim();

  if (email === "" || password === "") {
    return alert("All form fields must be filled in");
  }

  const dataObj = { email, password };
  console.log(dataObj);
  form.reset();
}
