// =========================================================
// Animation setup (AOS, GSAP, Typed.js)
// =========================================================

window.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 80
  });

  const canvas = document.getElementById("heroParticles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.5
    }));

    const renderParticles = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x <= 0 || particle.x >= width) {
          particle.vx *= -1;
        }
        if (particle.y <= 0 || particle.y >= height) {
          particle.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 229, 255, 0.6)";
        ctx.fill();
      });

      requestAnimationFrame(renderParticles);
    };

    const resizeCanvas = () => {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
    };

    resizeCanvas();
    renderParticles();
    window.addEventListener("resize", resizeCanvas);
  }

  if (typeof Typed !== "undefined") {
    const typed = new Typed("#typedText", {
      strings: ["Website Development", "AI Solutions", "Automation", "Cloud Solutions", "Business Applications"],
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 1400,
      loop: true,
      showCursor: true
    });
  }

  if (typeof gsap !== "undefined") {
    gsap.from(".hero-title", { opacity: 0, y: 40, duration: 1.1, ease: "power3.out" });
    gsap.from(".hero-subtitle", { opacity: 0, y: 35, duration: 1, delay: 0.2, ease: "power3.out" });
    gsap.from(".hero__visual", { opacity: 0, scale: 0.92, duration: 1.1, delay: 0.2, ease: "power3.out" });

    gsap.utils.toArray(".service-card, .project-card, .testimonial-card, .timeline-item").forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 28,
        duration: 0.75,
        delay: 0.06 * index,
        ease: "power2.out"
      });
    });
  }
});
