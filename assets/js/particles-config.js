// tsParticles configuration - Circuit board tech aesthetic
function initParticles() {
  tsParticles.load("particles-bg", {
    particles: {
      number: { value: 50, density: { enable: true, area: 800 } },
      color: { value: "#37ca37" },
      opacity: { value: 0.12, random: { enable: true, minimumValue: 0.05 } },
      size: { value: 2, random: { enable: true, minimumValue: 1 } },
      links: {
        enable: true,
        distance: 150,
        color: "#37ca37",
        opacity: 0.06,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.4,
        direction: "none",
        random: true,
        straight: false,
        outModes: { default: "out" }
      }
    },
    interactivity: {
      events: {
        onHover: { enable: false },
        onClick: { enable: false }
      }
    },
    background: { color: "#000000" },
    detectRetina: true
  });
}
