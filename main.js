// const free = document.getElementById("free");
// const no9 = document.getElementById("no9");
// const no8 = document.getElementById("no8");
// const no7 = document.getElementById("no7");
// const times = document.getElementById("times");
// const no6 = document.getElementById("no6");
// const no5 = document.getElementById("no5");
// const no4 = document.getElementById("no4");
// const minus = document.getElementById("minus");
// const no3 = document.getElementById("no3");
// const no2 = document.getElementById("no2");
// const no1 = document.getElementById("no1");
// const plus = document.getElementById("plus");
// const dot = document.getElementById("dot");
// const no0 = document.getElementById("no0");
// const slash = document.getElementById("slash");
// const equal = document.getElementById("equal");

const display = document.querySelector(".free");
let exp = "";

document.querySelectorAll(".box").forEach(box => {
  box.onclick = () => {
    if (box.classList.contains("free")) return;
    if (box.classList.contains("equal")) {
      exp = eval(exp).toString();
      display.textContent = exp;
      return;
    } 

    if (box.classList.contains("clear")) {
      exp = "";
      display.textContent = "0";
      return;
    } 

    if (box.classList.contains("backspace")) {
      exp = exp.slice(0, -1);
      display.textContent = exp === "" ? "0" : exp;
      return;
    } 

    if (box.classList.contains("percentage")) {
      if (exp !== "") {
        exp = (eval(exp) / 100).toString();
        display.textContent = exp;
      }
      return;
    }  

    if (box.classList.contains("comma")) {
      exp += ".";
      display.textContent = "0";
      return;
    } 
    exp += box.textContent;
    display.textContent = exp;
  };
});