import React, { useEffect, useRef } from "react";

export default function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationId;
    let frame = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Stars
    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.6,
      size: Math.random() * 2,
      opacity: Math.random(),
      speed: Math.random() * 0.5 + 0.1,
    }));

    // Particles
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? "#00e5c3" : "#7b5cfa",
    }));

    function drawScene() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, "#010208");
      skyGrad.addColorStop(0.4, "#060810");
      skyGrad.addColorStop(0.7, "#0a0f1a");
      skyGrad.addColorStop(1, "#0d1117");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Stars
      stars.forEach((star) => {
        star.opacity += Math.sin(frame * 0.02 + star.speed) * 0.01;
        star.opacity = Math.max(0.1, Math.min(1, star.opacity));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
      });

      // Horizon glow
      const horizonY = H * 0.62;
      const horizonGrad = ctx.createRadialGradient(
        W / 2,
        horizonY,
        0,
        W / 2,
        horizonY,
        W * 0.6,
      );
      horizonGrad.addColorStop(0, "rgba(0, 229, 195, 0.15)");
      horizonGrad.addColorStop(0.5, "rgba(123, 92, 250, 0.08)");
      horizonGrad.addColorStop(1, "transparent");
      ctx.fillStyle = horizonGrad;
      ctx.fillRect(0, horizonY - 100, W, 200);

      // Road
      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      roadGrad.addColorStop(0, "#0d1117");
      roadGrad.addColorStop(0.3, "#111827");
      roadGrad.addColorStop(1, "#1a2030");
      ctx.fillStyle = roadGrad;

      ctx.beginPath();
      ctx.moveTo(W * 0.3, horizonY);
      ctx.lineTo(W * 0.7, horizonY);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Road surface shine
      const roadShine = ctx.createLinearGradient(0, horizonY, 0, H);
      roadShine.addColorStop(0, "rgba(0, 229, 195, 0.03)");
      roadShine.addColorStop(0.5, "rgba(0, 229, 195, 0.06)");
      roadShine.addColorStop(1, "rgba(0, 229, 195, 0.02)");
      ctx.fillStyle = roadShine;
      ctx.beginPath();
      ctx.moveTo(W * 0.3, horizonY);
      ctx.lineTo(W * 0.7, horizonY);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Road center lines
      const numLines = 8;
      for (let i = 0; i < numLines; i++) {
        const t =
          (i / numLines + ((frame * 0.008) % (1 / numLines)) * numLines) % 1;
        const x1 = W * 0.5 - t * (W * 0.2);
        const y1 = horizonY + t * (H - horizonY);
        const x2 = W * 0.5 + t * (W * 0.2);
        const lineWidth = t * 8;
        const alpha = t * 0.6;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y1);
        ctx.strokeStyle = `rgba(0, 229, 195, ${alpha})`;
        ctx.lineWidth = lineWidth * 0.3;
        ctx.stroke();
      }

      // Road edge lines
      ctx.beginPath();
      ctx.moveTo(W * 0.3, horizonY);
      ctx.lineTo(0, H);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(W * 0.7, horizonY);
      ctx.lineTo(W, H);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // City lights on horizon
      const cityColors = [
        "#00e5c3",
        "#7b5cfa",
        "#ff6b6b",
        "#ffd93d",
        "#ffffff",
      ];
      for (let i = 0; i < 60; i++) {
        const x = (i / 60) * W;
        const y = horizonY - Math.sin(i * 0.8) * 30 - 5;
        const h = Math.random() * 20 + 5;
        const color = cityColors[i % cityColors.length];
        ctx.fillStyle = color + "40";
        ctx.fillRect(x, y - h, 3, h);
        // Window lights
        ctx.fillStyle = color + "80";
        ctx.fillRect(x, y - h * 0.7, 3, 2);
        ctx.fillRect(x, y - h * 0.4, 3, 2);
      }

      // Car headlight beams
      const carX = W / 2;
      const carY = H * 0.78;

      // Left beam
      const leftBeam = ctx.createConicalGradient
        ? ctx.createLinearGradient(carX - 30, carY, carX - 150, horizonY)
        : ctx.createLinearGradient(carX - 30, carY, W * 0.2, horizonY);
      leftBeam.addColorStop(0, "rgba(255, 255, 240, 0.15)");
      leftBeam.addColorStop(1, "rgba(255, 255, 240, 0)");
      ctx.beginPath();
      ctx.moveTo(carX - 15, carY);
      ctx.lineTo(carX - 30, carY);
      ctx.lineTo(W * 0.1, horizonY);
      ctx.lineTo(W * 0.4, horizonY);
      ctx.closePath();
      ctx.fillStyle = leftBeam;
      ctx.fill();

      // Right beam
      const rightBeam = ctx.createLinearGradient(
        carX + 30,
        carY,
        W * 0.8,
        horizonY,
      );
      rightBeam.addColorStop(0, "rgba(255, 255, 240, 0.15)");
      rightBeam.addColorStop(1, "rgba(255, 255, 240, 0)");
      ctx.beginPath();
      ctx.moveTo(carX + 15, carY);
      ctx.lineTo(carX + 30, carY);
      ctx.lineTo(W * 0.9, horizonY);
      ctx.lineTo(W * 0.6, horizonY);
      ctx.closePath();
      ctx.fillStyle = rightBeam;
      ctx.fill();

      // Draw SUV Car
      drawCar(ctx, carX, carY, frame);

      // Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          p.color +
          Math.floor(p.opacity * 255)
            .toString(16)
            .padStart(2, "0");
        ctx.fill();
      });

      // Ground reflection
      const reflGrad = ctx.createLinearGradient(0, H * 0.85, 0, H);
      reflGrad.addColorStop(0, "rgba(0, 229, 195, 0.05)");
      reflGrad.addColorStop(1, "transparent");
      ctx.fillStyle = reflGrad;
      ctx.fillRect(W * 0.3, H * 0.85, W * 0.4, H * 0.15);

      frame++;
      animationId = requestAnimationFrame(drawScene);
    }

    function drawCar(ctx, x, y, frame) {
      const bounce = Math.sin(frame * 0.05) * 1.5;
      const cy = y + bounce;

      // Shadow
      const shadowGrad = ctx.createRadialGradient(
        x,
        cy + 35,
        0,
        x,
        cy + 35,
        80,
      );
      shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.6)");
      shadowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = shadowGrad;
      ctx.ellipse(x, cy + 38, 90, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Car body - main
      ctx.beginPath();
      ctx.roundRect(x - 80, cy - 15, 160, 35, 8);
      const bodyGrad = ctx.createLinearGradient(
        x - 80,
        cy - 15,
        x + 80,
        cy + 20,
      );
      bodyGrad.addColorStop(0, "#1a1f2e");
      bodyGrad.addColorStop(0.3, "#252b3d");
      bodyGrad.addColorStop(0.7, "#1e2436");
      bodyGrad.addColorStop(1, "#131722");
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 229, 195, 0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Car roof/cabin
      ctx.beginPath();
      ctx.roundRect(x - 55, cy - 42, 110, 30, [12, 12, 0, 0]);
      const roofGrad = ctx.createLinearGradient(
        x - 55,
        cy - 42,
        x + 55,
        cy - 12,
      );
      roofGrad.addColorStop(0, "#1e2436");
      roofGrad.addColorStop(0.5, "#2a3048");
      roofGrad.addColorStop(1, "#1a1f2e");
      ctx.fillStyle = roofGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 229, 195, 0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Windshield
      ctx.beginPath();
      ctx.roundRect(x - 40, cy - 40, 80, 26, 6);
      const windGrad = ctx.createLinearGradient(
        x - 40,
        cy - 40,
        x + 40,
        cy - 14,
      );
      windGrad.addColorStop(0, "rgba(0, 229, 195, 0.15)");
      windGrad.addColorStop(0.5, "rgba(100, 150, 255, 0.2)");
      windGrad.addColorStop(1, "rgba(0, 229, 195, 0.1)");
      ctx.fillStyle = windGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      ctx.lineWidth = 0.5;
      ctx.stroke();

      // Windshield reflection
      ctx.beginPath();
      ctx.moveTo(x - 35, cy - 38);
      ctx.lineTo(x - 10, cy - 38);
      ctx.lineTo(x - 15, cy - 16);
      ctx.lineTo(x - 38, cy - 16);
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.fill();

      // Hood
      ctx.beginPath();
      ctx.moveTo(x - 55, cy - 12);
      ctx.lineTo(x - 80, cy - 5);
      ctx.lineTo(x - 80, cy + 5);
      ctx.lineTo(x - 55, cy + 2);
      ctx.closePath();
      ctx.fillStyle = "#1e2436";
      ctx.fill();

      // Headlights
      const headlightGlow = ctx.createRadialGradient(
        x - 72,
        cy,
        0,
        x - 72,
        cy,
        15,
      );
      headlightGlow.addColorStop(0, "rgba(255, 255, 200, 0.9)");
      headlightGlow.addColorStop(0.3, "rgba(255, 255, 150, 0.6)");
      headlightGlow.addColorStop(1, "transparent");
      ctx.fillStyle = headlightGlow;
      ctx.beginPath();
      ctx.ellipse(x - 72, cy, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(x - 72, cy, 6, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 220, 0.95)";
      ctx.fill();

      // DRL strip
      ctx.beginPath();
      ctx.moveTo(x - 78, cy - 4);
      ctx.lineTo(x - 58, cy - 6);
      ctx.strokeStyle = "rgba(0, 229, 195, 0.8)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Taillights
      const tailGlow = ctx.createRadialGradient(x + 72, cy, 0, x + 72, cy, 12);
      tailGlow.addColorStop(0, "rgba(255, 50, 50, 0.9)");
      tailGlow.addColorStop(1, "transparent");
      ctx.fillStyle = tailGlow;
      ctx.beginPath();
      ctx.ellipse(x + 72, cy, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x + 58, cy - 4);
      ctx.lineTo(x + 78, cy - 2);
      ctx.strokeStyle = "rgba(255, 50, 50, 0.8)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Wheels
      [-55, 55].forEach((offset) => {
        const wx = x + offset;
        const wy = cy + 22;
        const rotation = frame * 0.08 * (offset < 0 ? 1 : -1);

        // Tire
        ctx.beginPath();
        ctx.arc(wx, wy, 18, 0, Math.PI * 2);
        ctx.fillStyle = "#0a0c12";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Rim
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(rotation);
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        const rimGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 12);
        rimGrad.addColorStop(0, "#3a4060");
        rimGrad.addColorStop(0.5, "#2a3050");
        rimGrad.addColorStop(1, "#1a2040");
        ctx.fillStyle = rimGrad;
        ctx.fill();

        // Spokes
        for (let s = 0; s < 5; s++) {
          const angle = (s / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(angle) * 3, Math.sin(angle) * 3);
          ctx.lineTo(Math.cos(angle) * 11, Math.sin(angle) * 11);
          ctx.strokeStyle = "rgba(0, 229, 195, 0.6)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Center cap
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#00e5c3";
        ctx.fill();

        ctx.restore();

        // Tire shine
        ctx.beginPath();
        ctx.arc(wx - 5, wy - 8, 5, 0, Math.PI);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Body trim line
      ctx.beginPath();
      ctx.moveTo(x - 78, cy + 2);
      ctx.lineTo(x + 78, cy + 2);
      ctx.strokeStyle = "rgba(0, 229, 195, 0.4)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Door handles
      [-20, 20].forEach((offset) => {
        ctx.beginPath();
        ctx.roundRect(x + offset - 8, cy - 5, 16, 4, 2);
        ctx.fillStyle = "rgba(0, 229, 195, 0.3)";
        ctx.fill();
      });

      // Logo on grille
      ctx.beginPath();
      ctx.arc(x - 76, cy - 2, 5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 229, 195, 0.8)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - 76, cy - 2, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#060810";
      ctx.fill();
    }

    drawScene();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
}
