const textInput = document.querySelector("#name-input");
const textOutput = document.querySelector("span#name-output");

textInput.addEventListener("input", (event) => {
  const inputValue = event.currentTarget.value;
  const trimmedInputValue = inputValue.trim();

  if (trimmedInputValue == "") {
    textOutput.textContent = "Anonymous";
  } else textOutput.textContent = trimmedInputValue;
});
