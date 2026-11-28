const launcher = document.querySelector("#launcher");
const breach = document.querySelector("#breach");
const output = document.querySelector("#output");
const progress = document.querySelector("#progress");
const start = document.querySelector("#start");
const quit = document.querySelector("#quit");
const canvas = document.querySelector("#glitch");
const ctx = canvas.getContext("2d");

let running = false;
let escapeCount = 0;
let timers = [];

const lines = [
  "FUNTIME SECURITY SIMULATION",
  "Scanning imaginary devices...",
  "[OK] No real files found",
  "[OK] No network connection made",
  "[OK] No system settings touched",
  "Loading theatrical breach protocol...",
  "",
  "CONNECTION ESTABLISHED TO TRAKING SECURITY FIRM",
  "",
  "THE TRAKING SECURITY FIRM OWNS YOUR PC NOW"
];

function resizeCanvas() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function drawGlitch() {
  if (!running) return;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = 0; i < 20; i++) {
    const y = Math.random() * innerHeight;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,0,0,.18)" : "rgba(255,255,255,.10)";
    ctx.fillRect(Math.random() * innerWidth * 0.5 - 100, y, Math.random() * 400 + 80, Math.random() * 18 + 2);
  }
  requestAnimationFrame(drawGlitch);
}

function stopDemo() {
  running = false;
  timers.forEach(clearTimeout);
  timers = [];
  escapeCount = 0;
  output.textContent = "";
  progress.style.width = "0";
  breach.classList.add("hidden");
  launcher.classList.remove("hidden");
}

function beginDemo() {
  running = true;
  escapeCount = 0;
  launcher.classList.add("hidden");
  breach.classList.remove("hidden");
  resizeCanvas();
  drawGlitch();

  lines.forEach((line, index) => {
    timers.push(setTimeout(() => {
      output.textContent += (output.textContent ? "\n" : "") + line;
    }, 350 * (index + 1)));
  });
  for (let i = 0; i <= 100; i++) {
    timers.push(setTimeout(() => { progress.style.width = i + "%"; }, i * 28));
  }
}

start.addEventListener("click", beginDemo);
quit.addEventListener("click", stopDemo);
window.addEventListener("resize", resizeCanvas);
window.addEventListener("keydown", event => {
  if (!running) return;
  if (event.key === "Escape") {
    escapeCount++;
    if (escapeCount >= 5) stopDemo();
  }
});
