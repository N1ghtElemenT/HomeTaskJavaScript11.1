const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 200;
context.fillStyle = "green";
let x = 50;
setInterval(() => {
  clear();
  context.fillRect(x, 50, 50, 50);
  if (x >= canvas.width) {
    x = 0;
  } else {
    x += 5;
  }
}, 50);

context.beginPath();
//context.strokeStyle = "red";
context.fillStyle = "red";
context.moveTo(250, 0);
context.lineTo(300, 50);
context.lineTo(250, 50);
context.closePath();
context.fill();

context.beginPath();
context.strokeStyle = "purple";
context.arc(250, 100, 50, Math.PI / 2, Math.PI, false);
//намалюйте коло в верхній частині та зафарбуйте його жовтим кольором
context.stroke();

function clear() {
  context.clearRect(0, 0, canvas.width, canvas.height);
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Delete") {
    clear();
  }
});
canvas.addEventListener("mousedown", (event) => {
  //context.fillRect(event.clientX, event.clientY, 50, 50);
  context.rect(event.clientX, event.clientY, 50, 50);
  context.strokeStyle = "orange";
  context.lineWidth = 1;
  context.stroke();
});