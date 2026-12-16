"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, MoveHorizontal } from "lucide-react";

const { sin, cos, PI } = Math;
// Project a tube around a trefoil by drawing its circular cross sections.
function draw(ctx: CanvasRenderingContext2D, angle: number) {
  const size = ctx.canvas.width;
  ctx.setTransform(size / 8, 0, 0, -size / 8, size / 2, size * 0.47);
  ctx.clearRect(-4, -5, 8, 10);
  function point(t: number) {
    const x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -1.25 * sin(3 * t);
    const a = 0.44 * sin(angle),
      b = 0.34 + 0.24 * cos(angle);
    const u = x * cos(a) - z * sin(a),
      v = x * sin(a) + z * cos(a);
    return [u, y * cos(b) - v * sin(b), v * cos(b) + y * sin(b)];
  }
  const light = document.documentElement.dataset.theme === "light";
  ctx.lineWidth = 0.012;
  for (let i = 0; i < 340; i++) {
    const t = (i * 2 * PI) / 340;
    const [x, y, z] = point(t),
      [u, v, w] = point(t + 0.001);
    const ratio = Math.abs(w - z) / Math.hypot(u - x, v - y, w - z);
    ctx.strokeStyle = light ? "#db3b00" : z > 1 ? "#ff9149" : "#ff580e";
    ctx.globalAlpha = 0.56 + z * 0.17;
    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      0.84,
      0.84 * ratio,
      Math.atan2(v - y, u - x) + PI / 2,
      0,
      2 * PI,
    );
    ctx.stroke();
  }
}
export function StackArt() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angle = useRef(1);
  const [playing, setPlaying] = useState<boolean | null>(null);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      visible = false;
    function render() {
      draw(ctx, angle.current);
    }
    function tick(now: number) {
      if (now - last >= 32) {
        angle.current += Math.min(now - last, 50) * 0.00045;
        last = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      render();
      if (visible && (playing ?? !motion.matches))
        frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    const theme = new MutationObserver(render);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, [playing]);
  return (
    <figure>
      <canvas
        width="1200"
        height="1200"
        ref={canvas}
        aria-label="Orange wireframe trefoil"
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            angle.current += e.movementX * 0.018;
            draw(e.currentTarget.getContext("2d")!, angle.current);
          }
        }}
      />
      <figcaption>
        <MoveHorizontal size={15} /> Drag to rotate
        <button
          data-playing={playing ?? "auto"}
          aria-label="Toggle animation"
          onClick={() =>
            setPlaying(
              !(
                playing ??
                !matchMedia("(prefers-reduced-motion: reduce)").matches
              ),
            )
          }
        >
          <Pause size={14} />
          <Play size={14} />
        </button>
      </figcaption>
    </figure>
  );
}
