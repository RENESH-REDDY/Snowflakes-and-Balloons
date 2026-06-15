const greetings = [
  { text: "Hello World", lang: "English" },
  { text: "¡Hola Mundo!", lang: "Spanish" },
  { text: "Bonjour le Monde", lang: "French" },
  { text: "こんにちは世界", lang: "Japanese" },
  { text: "Hallo Welt", lang: "German" },
  { text: "नमस्ते दुनिया", lang: "Hindi" },
  { text: "Ciao Mondo", lang: "Italian" },
  { text: "Olá Mundo", lang: "Portuguese" },
  { text: "안녕하세요 세계", lang: "Korean" },
  { text: "你好世界", lang: "Chinese" }
];

let currentIndex = 0;
const greetingElement = document.getElementById("greeting");
const badgeElement = document.getElementById("badge");
const actionBtn = document.getElementById("action-btn");
const container = document.querySelector(".card");

function createParticle(x, y) {
  const particle = document.createElement("div");
  particle.className = "particle";
  document.body.appendChild(particle);

  // Random size between 6px and 12px
  const size = Math.random() * 8 + 6;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;

  // Random color from our theme palette
  const colors = ["#8b5cf6", "#3b82f6", "#ec4899", "#a5b4fc", "#c084fc"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  particle.style.background = color;
  particle.style.borderRadius = "50%;";
  particle.style.position = "absolute";
  particle.style.pointerEvents = "none";
  particle.style.zIndex = "100";
  particle.style.boxShadow = `0 0 10px ${color}`;

  // Initial position
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;

  // Random direction and velocity
  const angle = Math.random() * Math.PI * 2;
  const velocity = Math.random() * 8 + 4;
  const vx = Math.cos(angle) * velocity;
  const vy = Math.sin(angle) * velocity - 3; // bias upwards

  let posX = x;
  let posY = y;
  let opacity = 1;
  let gravity = 0.2;

  function animate() {
    posX += vx;
    posY += vy + gravity;
    gravity += 0.05;
    opacity -= 0.02;

    particle.style.left = `${posX}px`;
    particle.style.top = `${posY}px`;
    particle.style.opacity = opacity;

    if (opacity > 0) {
      requestAnimationFrame(animate);
    } else {
      particle.remove();
    }
  }

  requestAnimationFrame(animate);
}

function triggerConfetti(e) {
  // Use button center or cursor location if click event exists
  let x, y;
  if (e) {
    x = e.clientX;
    y = e.clientY;
  } else {
    const rect = actionBtn.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  // Create 25 particles
  for (let i = 0; i < 25; i++) {
    createParticle(x, y);
  }
}

actionBtn.addEventListener("click", (e) => {
  // Trigger particle effect
  triggerConfetti(e);

  // Add fade-out transition class
  greetingElement.classList.add("fade-out");

  // Disable button briefly to prevent spamming transitions
  actionBtn.disabled = true;

  setTimeout(() => {
    // Select next language
    currentIndex = (currentIndex + 1) % greetings.length;
    const nextGreeting = greetings[currentIndex];

    // Update contents
    greetingElement.innerText = nextGreeting.text;
    badgeElement.innerText = nextGreeting.lang;

    // Reset transition classes
    greetingElement.classList.remove("fade-out");
    
    // Enable button
    actionBtn.disabled = false;
  }, 250);
});

// Subtle 3D Card Hover Effect (Tilt)
container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const xc = rect.width / 2;
  const yc = rect.height / 2;
  
  const angleX = -(y - yc) / 20; // max 20 degrees
  const angleY = (x - xc) / 20;
  
  container.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
});

container.addEventListener("mouseleave", () => {
  container.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
});
