function handleClick(message) {
  document.getElementById("output").innerText = message;
}

document.getElementById("btn1").addEventListener("click", function () {
  handleClick("Button 1 was clicked!");
});

document.getElementById("btn2").addEventListener("click", function () {
  handleClick("Button 2 was clicked!");
});

document.getElementById("btn3").addEventListener("click", function () {
  handleClick("Button 3 was clicked!");
});
