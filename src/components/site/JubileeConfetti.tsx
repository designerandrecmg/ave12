import { useEffect, useRef, useState } from "react";

type ConfettiParticle = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  color: string;
};

function isJanuary26InSaoPaulo(): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return month === "1" && day === "26";
}

export function JubileeConfetti() {
  const [isActive, setIsActive] = useState(false);
  const hasCelebrated = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let activeTimeout: number | undefined;

    const checkCelebrationDate = () => {
      const previewRequested = new URLSearchParams(window.location.search).has("preview-confetti");
      if (hasCelebrated.current || (!previewRequested && !isJanuary26InSaoPaulo())) return;

      hasCelebrated.current = true;
      setIsActive(true);
      activeTimeout = window.setTimeout(() => setIsActive(false), previewRequested ? 30000 : 6500);
    };

    checkCelebrationDate();
    const dateCheck = window.setInterval(checkCelebrationDate, 15000);

    return () => {
      window.clearInterval(dateCheck);
      if (activeTimeout !== undefined) window.clearTimeout(activeTimeout);
    };
  }, []);

  useEffect(() => {
    if (!isActive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const previewRequested = new URLSearchParams(window.location.search).has("preview-confetti");
    const animationDuration = previewRequested ? 30000 : 6000;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const colors = ["#2db3df", "#f5c542", "#ffffff", "#ef476f", "#68b984"];
    const particles: ConfettiParticle[] = Array.from({ length: 180 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.15,
      velocityX: Math.random() * 4 - 2,
      velocityY: Math.random() * 3 + 2.5,
      rotation: Math.random() * Math.PI,
      rotationSpeed: Math.random() * 0.18 - 0.09,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const startedAt = performance.now();
    let animationFrame = 0;

    const draw = (now: number) => {
      const elapsed = now - startedAt;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const particle of particles) {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        particle.velocityY += 0.025;
        particle.rotation += particle.rotationSpeed;

        if (particle.y > window.innerHeight + particle.size) {
          particle.x = Math.random() * window.innerWidth;
          particle.y = -particle.size;
          particle.velocityY = Math.random() * 3 + 2.5;
        }

        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.globalAlpha = Math.max(0, 1 - elapsed / animationDuration);
        context.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
        context.restore();
      }

      if (elapsed < animationDuration) animationFrame = window.requestAnimationFrame(draw);
    };

    draw(startedAt);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100] size-full"
      aria-hidden="true"
    />
  );
}
