// import numbers
const btns = document.querySelectorAll(".calculator__key");
// const display = document.querySelectorAll(".calculatos__display");
// console.log("btns =>", btns);

Array.from(btns).forEach((btn, index) => {
  console.log("btn =>", btn, "indice =>", index);

  const buttons = btn;

  buttons.addEventListener("click", () => attDisplay());
});

const attDisplay = (element, index) => {
  const display = document.querySelector(".calculatos__display");
  console.log(display);

  //   const displayAtualizado = (display.textContent = value);
  //   console.log("displayAtualizado =>", displayAtualizado);
};
