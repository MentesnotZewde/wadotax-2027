// Small circle-only simulation. GSAP owns the ticker and DOM transforms;
// gravity, collision response and a shaped floor replace the old marquee.
export function createFooterPhysics({ gsap, stage, bubbles, desktop, onSettle }) {
  const width = stage.clientWidth,
    height = stage.clientHeight;
  const radius = bubbles[0].offsetWidth / 2;
  const legalHeight = stage.parentElement.querySelector("[data-footer-bottom]").offsetHeight;
  const shelf = height - legalHeight;
  const ledge = width * (desktop ? 0.69 : 0.68);
  const corner = desktop ? 48 : 24;
  const pocket = height + radius * 0.5;
  const floor = [
    [0, shelf],
    [ledge, shelf],
  ];
  for (let i = 1; i <= 12; i++) {
    const t = i / 12,
      u = 1 - t;
    floor.push([
      u * u * u * ledge +
        3 * u * u * t * (ledge + corner) +
        3 * u * t * t * (ledge + corner) +
        t * t * t * (ledge + corner),
      u * u * u * shelf +
        3 * u * u * t * shelf +
        3 * u * t * t * (shelf + corner) +
        t * t * t * (shelf + corner),
    ]);
  }
  floor.push([ledge + corner, pocket], [width, height - (desktop ? 140 : 118)]);
  const outline = stage.querySelector("[data-footer-floor]");
  outline.setAttribute("viewBox", `0 0 ${width} ${height}`);
  const line = outline.querySelector("path");
  line.setAttribute(
    "d",
    `M0 ${shelf} H${ledge} C${ledge + corner} ${shelf} ${ledge + corner} ${shelf + corner} ${ledge + corner} ${shelf + corner} V${pocket} L${width} ${height - (desktop ? 140 : 118)}`,
  );
  const fractions = desktop
    ? bubbles.map((_, i) => Math.min(width - radius, radius + i * radius * 2) / width)
    : [0.14, 0.5, 0.86, 0.32, 0.68, 0.86];
  const bodies = bubbles.map((element, i) => ({
    element,
    x: Math.max(radius, Math.min(width - radius, fractions[i] * width)),
    y: -radius * 1.5,
    vx: (i % 2 ? 1 : -1) * 24,
    vy: 0,
    angle: ((i % 3) - 1) * 0.22,
    spin: (i % 2 ? 1 : -1) * 0.8,
    delay: i * 0.16,
    setX: gsap.quickSetter(element, "x", "px"),
    setY: gsap.quickSetter(element, "y", "px"),
    setAngle: gsap.quickSetter(element.firstElementChild, "rotation", "deg"),
  }));
  let started = false,
    paused = true,
    settled = false,
    clock = 0,
    quiet = 0,
    running = false,
    drag = null;
  gsap.set(bubbles, { position: "absolute", left: 0, top: 0, x: 0, y: 0, opacity: 0 });
  gsap.set(
    bubbles.map((e) => e.firstElementChild),
    { rotation: 0 },
  );
  const draw = () =>
    bodies.forEach((b) => {
      b.setX(b.x - radius);
      b.setY(b.y - radius);
      b.setAngle((b.angle * 180) / Math.PI);
    });
  const stop = () => {
    if (running) {
      gsap.ticker.remove(tick);
      running = false;
    }
  };
  const wake = () => {
    if (started && !paused && !settled && !running) {
      running = true;
      gsap.ticker.add(tick);
    }
  };
  const boundary = (b) => {
    if (b.x < radius) {
      b.x = radius;
      b.vx = Math.abs(b.vx) * 0.55;
    }
    if (b.x > width - radius) {
      b.x = width - radius;
      b.vx = -Math.abs(b.vx) * 0.55;
    }
    for (let i = 1; i < floor.length; i++) {
      const [ax, ay] = floor[i - 1],
        [bx, by] = floor[i],
        dx = bx - ax,
        dy = by - ay;
      const t = Math.max(0, Math.min(1, ((b.x - ax) * dx + (b.y - ay) * dy) / (dx * dx + dy * dy)));
      const px = ax + t * dx,
        py = ay + t * dy,
        nx = b.x - px,
        ny = b.y - py,
        dist = Math.hypot(nx, ny);
      if (dist >= radius || dist < 0.001) continue;
      const ux = nx / dist,
        uy = ny / dist;
      // Contact the upper face of the floor, never its decorative underside.
      if (ux * dy - uy * dx < 0) continue;
      b.x += ux * (radius - dist);
      b.y += uy * (radius - dist);
      const speed = b.vx * ux + b.vy * uy;
      if (speed < 0) {
        const bounce = Math.abs(speed) > 65 ? 0.58 : 0;
        b.vx -= (1 + bounce) * speed * ux;
        b.vy -= (1 + bounce) * speed * uy;
        b.vx *= 0.93;
        b.spin = (b.vx / radius) * 0.7;
      }
    }
  };
  function step(dt) {
    clock += dt;
    for (const b of bodies) {
      if (clock < b.delay) continue;
      if (drag?.body === b) continue;
      b.vy += 1550 * dt;
      b.vx *= Math.exp(-0.6 * dt);
      b.spin *= Math.exp(-0.75 * dt);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.spin * dt;
    }
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        if (clock < a.delay) continue;
        if (drag?.body !== a) boundary(a);
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          if (clock < b.delay) continue;
          const dx = b.x - a.x,
            dy = b.y - a.y,
            d = Math.hypot(dx, dy);
          if (d >= radius * 2 || d < 0.001) continue;
          const nx = dx / d,
            ny = dy / d,
            overlap = radius * 2 - d;
          const massA = drag?.body === a ? 0 : 1,
            massB = drag?.body === b ? 0 : 1,
            total = massA + massB;
          if (!total) continue;
          a.x -= (nx * overlap * massA) / total;
          a.y -= (ny * overlap * massA) / total;
          b.x += (nx * overlap * massB) / total;
          b.y += (ny * overlap * massB) / total;
          const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (speed < 0) {
            const impulse = (-(1 + 0.55) * speed) / total;
            a.vx -= impulse * nx * massA;
            a.vy -= impulse * ny * massA;
            b.vx += impulse * nx * massB;
            b.vy += impulse * ny * massB;
            a.spin *= 0.95;
            b.spin *= 0.95;
          }
        }
      }
    }
    bodies.forEach((b) => {
      if (drag?.body !== b && clock >= b.delay) boundary(b);
    });
    if (clock > 2.5 && !drag) {
      const energy = bodies.reduce((sum, b) => sum + Math.hypot(b.vx, b.vy), 0) / bodies.length;
      quiet = energy < 35 ? quiet + dt : 0;
      if (quiet > 1.2 || clock > 12) {
        settled = true;
        stop();
        onSettle();
      }
    }
  }
  function tick(_time, delta) {
    const duration = Math.min(delta / 1000, 0.04),
      steps = Math.ceil(duration / (1 / 120));
    for (let i = 0; i < steps; i++) step(duration / steps);
    draw();
  }
  const reset = () => {
    clock = 0;
    quiet = 0;
    settled = false;
    bodies.forEach((b, i) => {
      b.x = Math.max(radius, Math.min(width - radius, fractions[i] * width));
      b.y = -radius * 1.5;
      b.vx = (i % 2 ? 1 : -1) * 24;
      b.vy = 0;
      b.angle = ((i % 3) - 1) * 0.22;
      b.spin = (i % 2 ? 1 : -1) * 0.8;
    });
    gsap.set(bubbles, { opacity: 1 });
    draw();
  };
  const pointerDown = (e) => {
    if (e.pointerType === "touch" || e.button !== 0 || paused) return;
    const element = e.target.closest("[data-footer-bubble]"),
      body = bodies.find((b) => b.element === element);
    if (!body) return;
    const rect = stage.getBoundingClientRect();
    drag = {
      body,
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
    element.setPointerCapture(e.pointerId);
    body.x = e.clientX - rect.left;
    body.y = e.clientY - rect.top;
    settled = false;
    quiet = 0;
    wake();
  };
  const pointerMove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const rect = stage.getBoundingClientRect(),
      b = drag.body;
    drag.moved ||= Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 6;
    b.vx = Math.max(-700, Math.min(700, (e.clientX - drag.lastX) * 35));
    b.vy = Math.max(-700, Math.min(700, (e.clientY - drag.lastY) * 35));
    b.x = Math.max(radius, Math.min(width - radius, e.clientX - rect.left));
    b.y = Math.min(height - radius, e.clientY - rect.top);
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    draw();
  };
  let suppressClick = false;
  const pointerUp = (e) => {
    if (drag?.id === e.pointerId) {
      suppressClick = drag.moved;
      drag = null;
      quiet = 0;
      clock = Math.min(clock, 5);
    }
  };
  const click = (e) => {
    if (suppressClick) {
      e.preventDefault();
      suppressClick = false;
    }
  };
  stage.addEventListener("pointerdown", pointerDown);
  stage.addEventListener("pointermove", pointerMove);
  stage.addEventListener("pointerup", pointerUp);
  stage.addEventListener("pointercancel", pointerUp);
  stage.addEventListener("click", click, true);
  draw();
  return {
    get settled() {
      return settled;
    },
    start() {
      if (!started) {
        started = true;
        reset();
      }
      wake();
    },
    replay() {
      started = true;
      reset();
      wake();
    },
    pause(value) {
      paused = value;
      if (value) stop();
      else wake();
    },
    focus(element) {
      const b = bodies.find((b) => b.element === element);
      if (!b) return;
      gsap.set(element, { opacity: 1 });
      b.x = Math.max(radius, Math.min(width - radius, b.x));
      b.y = Math.max(radius, Math.min(shelf - radius, b.y));
      draw();
    },
    destroy() {
      stop();
      for (const [event, handler] of [
        ["pointerdown", pointerDown],
        ["pointermove", pointerMove],
        ["pointerup", pointerUp],
        ["pointercancel", pointerUp],
      ])
        stage.removeEventListener(event, handler);
      stage.removeEventListener("click", click, true);
      line.removeAttribute("d");
      outline.removeAttribute("viewBox");
    },
  };
}
