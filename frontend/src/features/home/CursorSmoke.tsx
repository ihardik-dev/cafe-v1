import { useEffect, useRef } from 'react';

type Puff = {
  x: number;
  y: number;
  size: number;
  drift: number;
  born: number;
  life: number;
  pale: boolean;
};

function makePuff(colour: string) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 96;
  const context = sprite.getContext('2d');
  if (!context) return sprite;
  const gradient = context.createRadialGradient(48, 48, 0, 48, 48, 48);
  gradient.addColorStop(0, `rgba(${colour}, 0.78)`);
  gradient.addColorStop(0.4, `rgba(${colour}, 0.44)`);
  gradient.addColorStop(1, `rgba(${colour}, 0)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 96, 96);
  return sprite;
}

export function CursorSmoke() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const home = canvas?.closest('main');
    if (!canvas || !home) return;
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let dispose: (() => void) | undefined;

    function update() {
      dispose?.();
      dispose = undefined;
      if (!enabled.matches || !canvas || !home) return;
      const context = canvas.getContext('2d');
      if (!context) return;
      const amber = makePuff('188, 114, 62');
      const cream = makePuff('235, 195, 144');
      let puffs: Puff[] = [];
      let frame: number | undefined;
      let previous: { x: number; y: number; time: number } | undefined;
      let size = { width: 0, height: 0 };

      const resize = () => {
        size = { width: canvas.clientWidth, height: canvas.clientHeight };
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(size.width * scale);
        canvas.height = Math.round(size.height * scale);
        context.setTransform(scale, 0, 0, scale, 0, 0);
        previous = undefined;
      };

      const draw = (now: number) => {
        frame = undefined;
        context.clearRect(0, 0, size.width, size.height);
        puffs = puffs.filter((puff) => now - puff.born < puff.life);
        for (const puff of puffs) {
          const age = Math.max(0, now - puff.born) / puff.life;
          const spread = puff.size * (1 + age * 1.65);
          const x = puff.x + puff.drift * age;
          const y = puff.y - age * 29;
          context.globalAlpha = (1 - age) ** 2 * (puff.pale ? 0.31 : 0.46);
          context.drawImage(puff.pale ? cream : amber, x - spread / 2, y - spread / 2, spread, spread);
        }
        if (puffs.length) frame = requestAnimationFrame(draw);
      };

      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        if (!(event.target instanceof Element) || event.target.closest(
          'a, button, input, select, textarea, img, h1, h2, h3, p, .kc-origin-stack, .kc-card',
        )) {
          previous = undefined;
          return;
        }
        const point = { x: event.clientX, y: event.clientY, time: performance.now() };
        const last = previous;
        const distance = last ? Math.hypot(point.x - last.x, point.y - last.y) : 0;
        if (last && distance < 6 && point.time - last.time < 30) return;
        const start = last && point.time - last.time < 100 ? last : point;
        const count = Math.min(7, Math.max(1, Math.ceil(distance / 12)));
        for (let index = 1; index <= count; index += 1) {
          const mix = index / count;
          puffs.push({
            x: start.x + (point.x - start.x) * mix + (Math.random() - 0.5) * 14,
            y: start.y + (point.y - start.y) * mix + (Math.random() - 0.5) * 14,
            size: 25 + Math.random() * 24,
            drift: (Math.random() - 0.5) * 45,
            born: point.time,
            life: 520 + Math.random() * 420,
            pale: Math.random() > 0.65,
          });
        }
        if (puffs.length > 120) puffs.splice(0, puffs.length - 120);
        previous = point;
        if (frame === undefined) frame = requestAnimationFrame(draw);
      };

      const leave = () => { previous = undefined; };
      const observer = new ResizeObserver(resize);
      resize();
      observer.observe(canvas);
      home.addEventListener('pointermove', move, { passive: true });
      home.addEventListener('pointerleave', leave);
      dispose = () => {
        observer.disconnect();
        home.removeEventListener('pointermove', move);
        home.removeEventListener('pointerleave', leave);
        if (frame !== undefined) cancelAnimationFrame(frame);
        context.clearRect(0, 0, size.width, size.height);
      };
    }

    update();
    enabled.addEventListener('change', update);
    return () => {
      enabled.removeEventListener('change', update);
      dispose?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="kc-cursor-smoke" aria-hidden="true" />;
}
