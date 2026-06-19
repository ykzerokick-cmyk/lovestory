const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


const loginBox = document.getElementById("loginBox");
const card = document.getElementById("card");
const namaUser = document.getElementById("namaUser");
const music = document.getElementById("music");
const vnText = document.getElementById("vnText");


const story = [
  "Hei kamu...",
  "Aku nggak tahu kenapa tapi sejak lihat kamu...",
  "Aku jadi sering kepikiran kamu mimpiin kamu 💭",
  "Hari-hariku jadi lebih berwarna ✨",
  "Setiap kamu tersenyum dunia jadi hangat 🌸",
  "Aku sebenarnya s 💖",
  "Dan aku ingin selalu ada di samping kamu 🫶",
  "Sekarang",
  "ini pilihannya ada di kamu..."
];

let i = 0;
let j = 0;
let typing = false;


function typeVN() {
  if (i >= story.length) {
    vnText.innerHTML = "love u ❤️";
    return;
  }

  let text = story[i];

  if (j < text.length) {

    vnText.innerHTML += text.charAt(j);
    j++;

   
    let speed = Math.random() * 90 + 130; 

    setTimeout(typeVN, speed);

  } else {

    setTimeout(() => {
      vnText.innerHTML = "";
      j = 0;
      i++;
      typeVN();
    }, 1800);
  }
}

function login() {
  const user = document.getElementById("username").value;

  if (!user) return alert("Isi nama dulu!");

  loginBox.style.display = "none";
  card.style.display = "flex";
  namaUser.innerText = user;
}


function startVN() {
  if (typing) return;
  typing = true;

  if (music) {
    music.volume = 0.6;
    music.play().catch(() => {});
  }

  typeVN();
  startEffects();
}


let particles = [];
let sparks = [];
let hearts = [];
let hue = 0;

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 10;
    this.vy = (Math.random() - 0.5) * 10;
    this.alpha = 1;
  }

  update() {
    this.vy += 0.05;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.015;
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = `hsl(${hue},100%,60%)`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

class Spark {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 4;
    this.vy = (Math.random() - 0.5) * 4;
    this.life = 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 0.02;
  }

  draw() {
    ctx.globalAlpha = this.life;
    ctx.fillStyle = "yellow";
    ctx.fillRect(this.x, this.y, 2, 2);
    ctx.globalAlpha = 1;
  }
}

/* ❤️ LOVE BESAR */
class Heart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 20;
    this.size = Math.random() * 40 + 25;
    this.speed = Math.random() * 5 + 5;
    this.alpha = 1;
  }

  update() {
    this.y -= this.speed;
    this.alpha -= 0.008;
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.font = `${this.size}px Arial`;
    ctx.fillText("💖", this.x, this.y);
    ctx.globalAlpha = 1;
  }
}

/* FIREWORK */
function createFirework(x, y) {
  for (let i = 0; i < 60; i++) {
    particles.push(new Particle(x, y));
    sparks.push(new Spark(x, y));
  }
}

/* LOOP */
function animate() {
  requestAnimationFrame(animate);

  hue += 2;

  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter(p => {
    p.update();
    p.draw();
    return p.alpha > 0;
  });

  sparks = sparks.filter(s => {
    s.update();
    s.draw();
    return s.life > 0;
  });

  hearts = hearts.filter(h => {
    h.update();
    h.draw();
    return h.alpha > 0;
  });
}

animate();

function startEffects() {
  setInterval(() => {
    createFirework(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.6
    );
  }, 300);

  setInterval(() => {
    hearts.push(new Heart());
  }, 400);
}

/* CLICK FIREWORK */
canvas.addEventListener("click", (e) => {
  createFirework(e.clientX, e.clientY);
});

/* RESIZE */
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});