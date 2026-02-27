const nextFestival = new Date(new Date().getFullYear(), 2, 8, 0, 0, 0);
if (new Date() > nextFestival) {
  nextFestival.setFullYear(nextFestival.getFullYear() + 1);
}

const $ = (id) => document.getElementById(id);

function renderCountdown() {
  const now = new Date();
  const diff = nextFestival - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  $("days").textContent = String(Math.max(0, days));
  $("hours").textContent = String(Math.max(0, hours)).padStart(2, "0");
  $("minutes").textContent = String(Math.max(0, minutes)).padStart(2, "0");
  $("seconds").textContent = String(Math.max(0, seconds)).padStart(2, "0");
}

setInterval(renderCountdown, 1000);
renderCountdown();

const wishes = JSON.parse(localStorage.getItem("wishes") || "[]");
const wishList = $("wishList");

function paintWishes() {
  wishList.innerHTML = wishes
    .slice()
    .reverse()
    .map((w) => `<li><strong>${w.name || "匿名"}</strong>：${w.text}</li>`)
    .join("");
}

$("wishForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("name").value.trim();
  const text = $("wish").value.trim();
  if (!text) return;

  wishes.push({ name, text, at: Date.now() });
  localStorage.setItem("wishes", JSON.stringify(wishes.slice(-50)));
  $("wish").value = "";
  paintWishes();
});
paintWishes();

const quotes = [
  "她不需要成为谁，她就是她自己，已经足够闪耀。",
  "愿你既有披荆斩棘的勇气，也有被温柔以待的幸运。",
  "真正的力量，是在热爱里持续生长。",
  "愿每个她都能拥有选择的自由，和被尊重的底气。",
  "做自己的光，不必借谁的火。"
];
let qi = 0;
$("nextQuote").addEventListener("click", () => {
  qi = (qi + 1) % quotes.length;
  $("quoteText").textContent = `“${quotes[qi]}”`;
});

$("blessBtn").addEventListener("click", () => {
  const msg = "妇女节快乐！愿你永远被爱与尊重包围。";
  alert(msg);
});

let audioCtx;
let playing = false;
$("musicBtn").addEventListener("click", () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (!playing) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 523.25;
    gain.gain.value = 0.015;
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    window.__festivalOsc = osc;
    playing = true;
    $("musicBtn").textContent = "停止氛围音";
  } else {
    window.__festivalOsc?.stop();
    playing = false;
    $("musicBtn").textContent = "播放节日氛围音";
  }
});

const petals = $("petals");
function spawnPetal() {
  const p = document.createElement("span");
  p.className = "petal";
  p.style.left = `${Math.random() * 100}vw`;
  p.style.animationDuration = `${6 + Math.random() * 8}s`;
  p.style.opacity = `${0.5 + Math.random() * 0.5}`;
  petals.appendChild(p);
  setTimeout(() => p.remove(), 14000);
}
setInterval(spawnPetal, 260);
