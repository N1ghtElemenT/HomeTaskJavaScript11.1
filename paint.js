const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let isMouseDown = false;

let currentColor = "#000000";
let currentWidth = 3;

const colorPicker = document.getElementById("colorPicker");
const widthPicker = document.getElementById("widthPicker");

colorPicker.addEventListener("input", () => {
  currentColor = colorPicker.value;
});

widthPicker.addEventListener("input", () => {
  currentWidth = widthPicker.value;
});

function clear() {
  context.clearRect(0, 0, canvas.width, canvas.height);
}

document.addEventListener("mousedown", (ev) => {
  isMouseDown = true;
  context.beginPath();
  context.moveTo(ev.clientX, ev.clientY);
});

document.addEventListener("mouseup", () => {
  isMouseDown = false;
  context.closePath();
});

document.addEventListener("mousemove", (ev) => {
  if (isMouseDown) {
    context.strokeStyle = currentColor;
    context.lineWidth = currentWidth;
    context.lineTo(ev.clientX, ev.clientY);
    context.stroke();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Delete") {
    clear();
  }
});