const fs = require("fs");
const { createCanvas } = require("canvas");

function drawIcon(size, filename) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, "#120826");
  bg.addColorStop(0.55, "#2b1055");
  bg.addColorStop(1, "#090611");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  const glow = ctx.createRadialGradient(
    size * 0.5,
    size * 0.45,
    size * 0.05,
    size * 0.5,
    size * 0.5,
    size * 0.45
  );
  glow.addColorStop(0, "rgba(0, 245, 255, 0.45)");
  glow.addColorStop(0.5, "rgba(184, 77, 255, 0.35)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "#d48cff";
  ctx.lineWidth = Math.max(6, size * 0.035);
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, size * 0.34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${Math.round(size * 0.24)}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("R", size * 0.5, size * 0.52);

  fs.writeFileSync(filename, canvas.toBuffer("image/png"));
}

drawIcon(192, "icon-192.png");
drawIcon(512, "icon-512.png");
console.log("Iconos icon-192.png y icon-512.png generados.");
