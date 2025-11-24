document.addEventListener("DOMContentLoaded", () => {
  const moods = [
    { name: "Happy", emoji: "😄", color: "mood-happy", particles: "nasa" },
    { name: "Sad", emoji: "😢", color: "mood-sad", particles: "snow" },
    {
      name: "Energetic",
      emoji: "⚡",
      color: "mood-energetic",
      particles: "fire",
    },
    { name: "Chill", emoji: "😎", color: "mood-chill", particles: "bubble" },
    { name: "Focused", emoji: "🎯", color: "mood-focused", particles: "lines" },
    {
      name: "Romantic",
      emoji: "❤️",
      color: "mood-romantic",
      particles: "heart",
    },
    { name: "Angry", emoji: "😡", color: "mood-angry", particles: "fire" },
    { name: "Dreamy", emoji: "✨", color: "mood-dreamy", particles: "stars" },
  ];

  const grid = document.getElementById("mood-grid");

  moods.forEach((mood, i) => {
    const card = document.createElement("div");
    card.className = "mood-card";
    card.innerHTML = `<div class="text-8xl mb-6">${mood.emoji}</div><h3 class="text-3xl font-bold">${mood.name}</h3>`;
    card.onclick = () => selectMood(mood);
    grid.appendChild(card);

    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, i * 120);
  });

  function selectMood(mood) {
    document.getElementById("landing").style.opacity = "0";
    document.getElementById("landing").style.transform = "translateY(-60px)";

    document.body.className = `transition-all ${mood.color}`;

    setTimeout(() => {
      document.getElementById("mood-display").classList.remove("hidden");
      document.getElementById("current-mood").innerHTML = `
        <span class="inline-block opacity-0 animate-fadeUp">${mood.emoji}</span>
        <span class="inline-block opacity-0 animate-fadeUp delay-300 ml-8">${mood.name}</span>
      `;
      particlesJS("particles-js", getParticlesConfig(mood.particles));
    }, 800);
  }

  window.resetMood = function () {
    document.getElementById("mood-display").style.opacity = "0";
    setTimeout(() => {
      document.body.className = "bg-black transition-all";
      document.getElementById("landing").style.opacity = "1";
      document.getElementById("landing").style.transform = "translateY(0)";
      document.getElementById("mood-display").classList.add("hidden");
      document.getElementById("mood-display").style.opacity = "";
      particlesJS("particles-js", getParticlesConfig("default"));
    }, 600);
  };

  function getParticlesConfig(type) {
    const presets = {
      default: {
        particles: {
          number: { value: 100 },
          color: { value: "#ffffff" },
          move: { speed: 2 },
        },
      },
      nasa: {
        particles: {
          color: { value: ["#ff006e", "#8338ec", "#3a86ff"] },
          shape: { type: "star" },
          move: { speed: 8 },
        },
      },
      snow: {
        particles: {
          color: { value: "#bde0fe" },
          move: { direction: "bottom", speed: 2 },
        },
      },
      bubble: { particles: { opacity: { value: 0.5 }, size: { value: 12 } } },
      heart: {
        particles: {
          shape: {
            type: "image",
            image: { src: "https://particles.js.org/images/heart.png" },
          },
          color: { value: "#ff006e" },
        },
      },
      fire: {
        particles: {
          color: { value: ["#ff4500", "#ffb700"] },
          move: { speed: 12, direction: "top" },
        },
      },
      lines: {
        particles: {
          line_linked: { enable: true, color: "#00ff00", opacity: 0.6 },
        },
      },
      stars: {
        particles: {
          shape: { type: "star" },
          color: { value: "#ffffff" },
          move: { speed: 3 },
        },
      },
    };
    return {
      particles: {
        number: { value: 100 },
        opacity: { value: 0.6 },
        size: { value: 4 },
        move: { enable: true },
      },
      interactivity: { events: { onhover: { enable: true, mode: "repulse" } } },
      ...(presets[type] || presets.default),
    };
  }

  particlesJS("particles-js", getParticlesConfig("default"));
});

card.innerHTML = `
  <div class="text-8xl mb-4">${mood.emoji}</div>
  <h3 class="tracking-wider">${mood.name}</h3>
`;
