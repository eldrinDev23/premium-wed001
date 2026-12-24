/**
 * Minimal & Professional Wedding Confetti Cannon
 * Inspired directly by https://faizalandfazi-1.vercel.app/
 *
 * Launches an elegant, graceful stream of gold and cream particles from the
 * middle edges with realistic 3D tumbling, wind wobble, and soft gravity.
 */
export function triggerPartyPopper() {
  // Check if a cannon canvas is already running
  if (document.getElementById("wedding-confetti-canvas")) {
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.id = "wedding-confetti-canvas";
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "99999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const handleResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", handleResize, { passive: true });

  // Minimal, luxurious Kerala wedding palette (Champagne Gold, Ivory, Cream, Deep Emerald)
  const colors = [
    "rgba(212, 175, 55, 0.95)",  // Royal Gold (#D4AF37)
    "rgba(229, 199, 107, 0.95)", // Champagne Light Gold (#E5C76B)
    "rgba(243, 237, 228, 0.95)", // Alabaster Cream (#F3EDE4)
    "rgba(251, 249, 245, 0.95)", // Soft Ivory (#FBF9F5)
    "rgba(20, 85, 63, 0.85)",    // Muted Emerald (#14553F)
    "rgba(184, 148, 30, 0.9)",   // Deep Gold (#B8941E)
  ];

  const particles = [];
  const isMobile = width < 768;
  const duration = 2800; // 2.8s graceful shooting duration
  const endTime = Date.now() + duration;

  function spawnCannonParticle(side) {
    const isLeft = side === "left";
    // Launch from middle-left and middle-right edges of the screen
    const x = isLeft ? -10 : width + 10;
    const y = height * 0.52;

    // Angle of launch (Left: shoots up & right, Right: shoots up & left)
    const spread = (52 * Math.PI) / 180;
    const baseAngle = isLeft ? (-60 * Math.PI) / 180 : (-120 * Math.PI) / 180;
    const angle = baseAngle + (Math.random() * spread - spread / 2);

    // Starting velocity
    const speed = isMobile ? Math.random() * 5 + 11 : Math.random() * 10 + 16;

    const shapeRand = Math.random();
    let shape = "rect";
    if (isMobile) {
      if (shapeRand > 0.65) shape = "circle";
    } else {
      if (shapeRand > 0.72) shape = "circle";
      else if (shapeRand > 0.5) shape = "triangle";
    }

    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: Math.random() * 4.5 + 2.5,
      w: Math.random() * 7 + 5,
      h: Math.random() * 5 + 3.5,
      shape,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: Math.random() * 0.08 - 0.04,
      tiltAngle: Math.random() * Math.PI,
      tiltAngleSpeed: Math.random() * 0.05 + 0.02,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      gravity: isMobile ? 0.16 : 0.22,
      drag: isMobile ? 0.98 : 0.975,
    };
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Stream particles during duration
    if (Date.now() < endTime) {
      const spawnChance = isMobile ? 0.65 : 0.95;
      if (Math.random() < spawnChance) {
        particles.push(spawnCannonParticle("left"));
        particles.push(spawnCannonParticle("right"));
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      // Physics update
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;

      p.wobble += p.wobbleSpeed;
      const wind = p.vy > 0 ? Math.sin(p.wobble) * 0.35 : 0;
      p.x += p.vx + wind;
      p.y += p.vy;

      p.rotation += p.rotationSpeed;
      p.tiltAngle += p.tiltAngleSpeed;

      // Draw particle
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, Math.sin(p.tiltAngle));
      ctx.fillStyle = p.color;

      if (p.shape === "rect") {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.shape === "triangle") {
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.lineTo(p.r, p.r);
        ctx.lineTo(-p.r, p.r);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.restore();

      // Remove off-screen particles
      if (p.y > height + 30 || p.x < -30 || p.x > width + 30) {
        particles.splice(i, 1);
      }
    }

    if (particles.length > 0 || Date.now() < endTime) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, width, height);
      window.removeEventListener("resize", handleResize);
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    }
  }

  requestAnimationFrame(draw);
}

export default triggerPartyPopper;
