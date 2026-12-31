const box = document.getElementById("box");
const min = document.getElementById("min");
const max = document.getElementById("max");
const play = document.getElementById("play");

let exp;
let var1;
let var2;

newGame = () => {
  var1 = Math.round(Math.random() * 12);
  var2 = Math.round(Math.random() * (30 - var1 + 1)) + var1;

  min.textContent = var1;
  max.textContent = var2;

  exp = Math.floor(Math.random() * (var2 - var1 + 1)) + var1;

  box.textContent = "?";
}

newGame();

play.addEventListener("click", open = () => {
  newGame();
});

box.addEventListener("click", open = () => {
  box.classList.toggle("flip");

  setTimeout(() => {
    box.textContent = exp;
  }, 1000);
})