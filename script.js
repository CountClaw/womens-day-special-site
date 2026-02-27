const nextFestival = new Date(new Date().getFullYear(), 2, 8, 0, 0, 0);
if (new Date() > nextFestival) nextFestival.setFullYear(nextFestival.getFullYear() + 1);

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

  $("todayTip").textContent = `今天是 ${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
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
  localStorage.setItem("wishes", JSON.stringify(wishes.slice(-60)));
  $("wish").value = "";
  paintWishes();
});
paintWishes();

const quickWishPool = [
  "愿你被世界温柔以待，也有改变世界的勇气。",
  "愿你眼里有光，脚下有路，心中有爱。",
  "祝所有女性节日快乐，平安喜乐，自由生长。"
];
const quickWrap = $("quickWishes");
quickWishPool.forEach((t) => {
  const b = document.createElement("button");
  b.className = "ghost";
  b.textContent = t.slice(0, 8) + "...";
  b.onclick = () => ($("wish").value = t);
  quickWrap.appendChild(b);
});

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

const likeKey = "wday_like_count";
let likes = Number(localStorage.getItem(likeKey) || 0);
$("likeCount").textContent = likes;
$("likeBtn").addEventListener("click", () => {
  likes += 1;
  localStorage.setItem(likeKey, String(likes));
  $("likeCount").textContent = likes;
});

$("blessBtn").addEventListener("click", () => {
  alert("妇女节快乐！愿你永远被爱与尊重包围。");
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

$("posterBtn").addEventListener("click", () => {
  const c = $("posterCanvas");
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
  grad.addColorStop(0, "#ffe3f1");
  grad.addColorStop(1, "#fff8fc");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = "#d7347b";
  ctx.font = "bold 82px sans-serif";
  ctx.fillText("妇女节快乐", 90, 200);

  ctx.fillStyle = "#3a2d35";
  ctx.font = "52px sans-serif";
  const quote = $("quoteText").textContent.replaceAll("“","").replaceAll("”","");
  const lines = wrapText(ctx, quote, 900);
  lines.forEach((line, i) => ctx.fillText(line, 90, 420 + i * 78));

  ctx.font = "36px sans-serif";
  ctx.fillStyle = "#9e6b82";
  ctx.fillText(`来自：${$("name").value.trim() || "一位祝福者"}`, 90, 980);
  ctx.fillText(new Date().toLocaleDateString("zh-CN"), 90, 1040);

  ctx.fillStyle = "#ff4f9a";
  ctx.font = "bold 42px sans-serif";
  ctx.fillText("愿你自由而闪耀", 90, 1240);

  const a = document.createElement("a");
  a.href = c.toDataURL("image/png");
  a.download = "妇女节祝福海报.png";
  a.click();
});

function wrapText(ctx, text, maxWidth) {
  const words = text.split("");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line + w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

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
