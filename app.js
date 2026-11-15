/**
 * Hello World 演示脚本 —— 无任何依赖、无需构建。
 * 作用：切换问候语、显示本地时间、标记 JS 已成功执行。
 * index.html 用 <script defer> 引入，所以执行时 DOM 已就绪。
 */

// 每次点击循环到下一种语言
const GREETINGS = [
  { hello: "Hello, World!", note: "这个页面没有经过任何打包工具，浏览器拿到的就是仓库里的源码。" },
  { hello: "你好，世界！", note: "中文问候已切换成功，说明 JavaScript 正在正常工作。" },
  { hello: "こんにちは、世界！", note: "ブラウザ上で直接 JS が動いています。" },
  { hello: "Bonjour, le monde !", note: "Aucun bundler, aucun framework — juste trois fichiers." },
  { hello: "Hola, Mundo!", note: "Tres archivos estáticos servidos directamente por GitHub Pages." },
];

const STORAGE_KEY = "hello-greeting-index";

const greetingEl = document.getElementById("greeting");
const subtitleEl = document.getElementById("subtitle");
const switchBtn = document.getElementById("switchBtn");
const clockEl = document.getElementById("clock");
const jsChip = document.getElementById("jsChip");
const hostEl = document.getElementById("host");

// 读取上次的选择；隐私模式下 localStorage 可能抛错，做个兜底
function readIndex() {
  try {
    const saved = Number.parseInt(localStorage.getItem(STORAGE_KEY), 10);
    return Number.isInteger(saved) && saved >= 0 && saved < GREETINGS.length ? saved : 0;
  } catch {
    return 0;
  }
}

function writeIndex(index) {
  try {
    localStorage.setItem(STORAGE_KEY, String(index));
  } catch {
    // 存不了也无妨，本次会话内切换仍然有效
  }
}

function render(index) {
  const item = GREETINGS[index];
  greetingEl.textContent = item.hello;
  subtitleEl.textContent = item.note;
  document.title = `${item.hello} · GitHub Pages`;
}

let current = readIndex();
render(current);

switchBtn.addEventListener("click", () => {
  current = (current + 1) % GREETINGS.length;
  greetingEl.classList.add("is-switching");
  render(current);
  writeIndex(current);
  // 下一帧移除，触发一次轻微淡入
  requestAnimationFrame(() => requestAnimationFrame(() => {
    greetingEl.classList.remove("is-switching");
  }));
});

// 本地时钟：每秒刷新一次，直观证明脚本在跑
function tick() {
  clockEl.textContent = new Date().toLocaleTimeString("zh-CN", { hour12: false });
}
tick();
setInterval(tick, 1000);

// JS 执行到这里才亮起，可用来排查静态资源是否被正确加载
jsChip.classList.add("is-active");

// 页脚显示当前主机名：部署后应变成 txuc58.github.io
if (hostEl && location.protocol !== "file:") {
  hostEl.textContent = `· ${location.host}`;
}
