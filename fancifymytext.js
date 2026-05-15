function makeBigger() {
  document.getElementById("textBox").style.fontSize = "24pt";
}

function fancifyText() {
  let textBox = document.getElementById("textBox");

  if (document.getElementById("fancy").checked) {
    textBox.style.fontWeight = "bold";
    textBox.style.color = "blue";
    textBox.style.textDecoration = "underline";
  } else if (document.getElementById("boring").checked) {
    textBox.style.fontWeight = "normal";
    textBox.style.color = "black";
    textBox.style.textDecoration = "none";
  }
}

function mooText() {
  let textBox = document.getElementById("textBox");

  let text = textBox.value.toUpperCase();

  let sentences = text.split(".");
  text = sentences.join("-Moo.");

  textBox.value = text;
}