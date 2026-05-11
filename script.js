const canvas = document.querySelector("#stars");
const ctx = canvas.getContext("2d");
const openLetter = document.querySelector("#openLetter");
const closeLetter = document.querySelector("#closeLetter");
const letterDialog = document.querySelector("#letterDialog");
const sendSignal = document.querySelector("#sendSignal");
const acceptButton = document.querySelector("#acceptButton");
const scrollStory = document.querySelector("#scrollStory");
const story = document.querySelector("#story");
const signalPage = document.querySelector("#signalPage");
const signalHome = document.querySelector("#signalHome");
const musicToggle = document.querySelector("#musicToggle");
const toast = document.querySelector("#toast");

let stars = [];
let muted = false;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  stars = Array.from({ length: Math.min(130, Math.floor(window.innerWidth / 8)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.6 + 0.25,
    a: Math.random() * 0.65 + 0.2,
    s: Math.random() * 0.25 + 0.08,
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.y += muted ? star.s * 0.18 : star.s;
    if (star.y > window.innerHeight + 4) {
      star.y = -4;
      star.x = Math.random() * window.innerWidth;
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 249, 239, ${star.a})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

function createHeart(x, y) {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.background = Math.random() > 0.5 ? "#d88d84" : "#f0c982";
  document.body.appendChild(heart);
  window.setTimeout(() => heart.remove(), 1200);
}

function heartBurst(originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
  for (let i = 0; i < 18; i += 1) {
    window.setTimeout(() => {
      const x = originX + (Math.random() - 0.5) * 180;
      const y = originY + (Math.random() - 0.5) * 80;
      createHeart(x, y);
    }, i * 34);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1900);
}

openLetter.addEventListener("click", () => {
  letterDialog.showModal();
  heartBurst(window.innerWidth / 2, window.innerHeight * 0.62);
});

closeLetter.addEventListener("click", () => {
  letterDialog.close();
});

letterDialog.addEventListener("click", (event) => {
  if (event.target === letterDialog) {
    letterDialog.close();
  }
});

sendSignal.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  heartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  showToast("心动信号已送达给王钦");
  signalPage.scrollIntoView({ behavior: "smooth", block: "start" });
});

acceptButton.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  heartBurst(rect.left + rect.width / 2, rect.top);
  letterDialog.close();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("已回到主页面");
});

scrollStory.addEventListener("click", () => {
  story.scrollIntoView({ behavior: "smooth", block: "start" });
});

signalHome.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

musicToggle.addEventListener("click", () => {
  muted = !muted;
  musicToggle.classList.toggle("is-muted", muted);
  showToast(muted ? "氛围已放轻" : "氛围已点亮");
});

window.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button") || event.target.closest("dialog")) {
    return;
  }
  createHeart(event.clientX, event.clientY);
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawStars();
