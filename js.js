// import numbers
const btns = document.querySelectorAll(".calculator__key");
const display = document.querySelector(".calculator__display");

console.log("btns =>", btns);

Array.from(btns).forEach((btn, index) => {
  // console.log("btn =>", btn, "indice =>", index);

  const buttons = btn;

  // console.log("buttons =>", buttons);

  buttons.addEventListener("click", () => validateAction(buttons));
});

// função que valida qual dataset está sendo clicado.
const validateAction = (event) => {
  console.log("validateAction =>", event);

  if (event.dataset.digit) {
    attDisplay(event.dataset.digit);
  } else if (event.dataset.operator) {
    attDisplay(event.ariaLabel);
  } else if (event.dataset.action === "clear") {
    display.textContent = 0;
  }
};

//função responsável por atualizar o valor no display.
const attDisplay = (event) => {
  const displayValueInt = Number(display.value);

  if (displayValueInt === 0) {
    display.textContent = "";
  }

  console.log("attDisplay => ", event);

  let oldValue = display.value;

  const currentValue = event;
  const displayUpdate = (display.textContent = oldValue += currentValue);

  console.log("displayAtualizado =>", currentValue);
};
