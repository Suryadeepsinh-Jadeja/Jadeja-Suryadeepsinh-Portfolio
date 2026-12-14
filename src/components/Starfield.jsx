import { useEffect, useRef } from "react";

const STAR_COUNT = 220;
const SHOOTING_STAR_INTERVAL = [2000, 5000];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars = [];
    let shootingStars = [];
    let animationId;
    let shootingTimeout;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      stars = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: randomBetween(0.4, 1.6),
        baseAlpha: randomBetween(0.3, 1),
        twinkleSpeed: randomBetween(0.5, 2),
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: randomBetween(0, width * 0.7),
        y: randomBetween(0, height * 0.3),
        length: randomBetween(80, 160),
        speed: randomBetween(8, 14),
        angle: Math.PI / 5,
        life: 1,
      });
      shootingTimeout = setTimeout(
        spawnShootingStar,
        randomBetween(...SHOOTING_STAR_INTERVAL)
      );
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = reduceMotion
          ? star.baseAlpha
          : star.baseAlpha *
            (0.6 + 0.4 * Math.sin(time * 0.001 * star.twinkleSpeed + star.phase));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(205, 210, 230, ${Math.max(twinkle, 0)})`;
        ctx.fill();
      }

      shootingStars = shootingStars.filter((s) => s.life > 0);
      for (const s of shootingStars) {
        const dx = Math.cos(s.angle) * s.length;
        const dy = Math.sin(s.angle) * s.length;
        const gradient = ctx.createLinearGradient(s.x, s.y, s.x - dx, s.y - dy);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${s.life})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - dx, s.y - dy);
        ctx.stroke();

        if (!reduceMotion) {
          s.x += Math.cos(s.angle) * s.speed;
          s.y += Math.sin(s.angle) * s.speed;
          s.life -= 0.02;
        } else {
          s.life = 0;
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    animationId = requestAnimationFrame(draw);
    if (!reduceMotion) {
      shootingTimeout = setTimeout(spawnShootingStar, randomBetween(...SHOOTING_STAR_INTERVAL));
    }

    return () => {
      cancelAnimationFrame(animationId);
      clearTimeout(shootingTimeout);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 h-full w-full bg-space"
      aria-hidden="true"
    />
  );
}
