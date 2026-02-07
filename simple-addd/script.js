const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ---------------- STARS ----------------
let stars = [];
for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    speed: Math.random() * 2 + 1,
    size: Math.random() * 2 + 1
  });
}

// ---------------- ROSE ----------------
function drawRose() {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2 - 60;

  // Petals (filled red)
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(cx - 30, cy, 40, 0, Math.PI * 2);
  ctx.arc(cx + 30, cy, 40, 0, Math.PI * 2);
  ctx.arc(cx, cy - 30, 45, 0, Math.PI * 2);
  ctx.fill();

  // Center
  ctx.fillStyle = "darkred";
  ctx.beginPath();
  ctx.arc(cx, cy + 10, 35, 0, Math.PI * 2);
  ctx.fill();

  // Stem (green, filled)
  ctx.fillStyle = "green";
  ctx.fillRect(cx - 6, cy + 50, 12, 180);

  // Leaf
  ctx.beginPath();
  ctx.ellipse(cx + 25, cy + 120, 30, 12, Math.PI / 6, 0, Math.PI * 2);
  ctx.fill();
}

// ---------------- STAR RAIN ----------------
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Stars
  ctx.fillStyle = "white";
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    s.y += s.speed;
    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
  });

  drawRose();
  requestAnimationFrame(animate);
}

animate();
