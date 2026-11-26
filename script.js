const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const colorInput = document.getElementById("color");

// Fond blanc réel (sinon l'image téléchargée aurait un fond transparent)
ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.lineWidth = 4;
ctx.lineCap = "round";
ctx.lineJoin = "round";

let drawing = false;

// Convertit la position du pointeur à l'écran en position dans le canevas
function getPosition(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function startDrawing(event) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  drawing = true;
  canvas.setPointerCapture(event.pointerId);

  const { x, y } = getPosition(event);
  ctx.strokeStyle = colorInput.value;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y); // un simple clic dessine un point
  ctx.stroke();
}

function draw(event) {
  if (!drawing) return;
  const { x, y } = getPosition(event);
  ctx.lineTo(x, y);
  ctx.stroke();
}

function stopDrawing() {
  drawing = false;
}

canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

const clearButton = document.getElementById("clear");
const downloadButton = document.getElementById("download");

// Efface le dessin en repeignant le canevas en blanc
function clearCanvas() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Télécharge le dessin en PNG
function downloadDrawing() {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "doodle.png";
    link.click();
    URL.revokeObjectURL(url);
  }, "image/png");
}

clearButton.addEventListener("click", clearCanvas);
downloadButton.addEventListener("click", downloadDrawing);