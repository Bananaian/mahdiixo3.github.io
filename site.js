const menu = document.querySelector("nav button");
const links = document.querySelector("#links");
menu.hidden = false;
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () =>
  menu.setAttribute(
    "aria-expanded",
    String(menu.getAttribute("aria-expanded") !== "true"),
  ),
);
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("nav")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
function current() {
  for (const link of links.querySelectorAll("a")) {
    if (link.pathname === location.pathname && link.hash === (location.hash || "#home"))
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("hashchange", current);
current();

// Keep the OS cursor until a mouse event and the first rendered frame.
const motion = matchMedia(
  "(hover:hover) and (pointer:fine) and (min-width:761px) and (prefers-reduced-motion:no-preference) and (forced-colors:none)",
);
let disposePointer;
function syncPointer() {
  disposePointer?.();
  disposePointer =
    motion.matches && CSS.supports("translate", "1px") ? attachPointer() : null;
}
function attachPointer() {
  const root = document.documentElement;
  const controller = new AbortController();
  const opts = { signal: controller.signal, passive: true };
  const ring = document.createElement("div");
  const dot = document.createElement("div");
  ring.className = "pointer-ring";
  dot.className = "pointer-dot";
  ring.ariaHidden = dot.ariaHidden = "true";
  document.body.append(ring, dot);
  let x = 0,
    y = 0,
    tailX = 0,
    tailY = 0,
    frame = 0,
    lastTime = 0,
    target,
    active = false;
  let magnet,
    surface,
    magnetBox,
    surfaceBox,
    dirty = false;
  function clearMagnet() {
    magnet?.style.removeProperty("--mx");
    magnet?.style.removeProperty("--my");
    magnet = null;
  }
  function clearSurface() {
    surface?.classList.remove("reacting");
    surface = null;
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    active = false;
    root.classList.remove("pointer-on");
    clearMagnet();
    clearSurface();
  }
  function update() {
    const button = target.closest(".btn,.talk,.social a");
    const area = target.closest(".cards article,.stage");
    // Read rectangles on entry only, before modifying styles.
    if (button && button !== magnet) magnetBox = button.getBoundingClientRect();
    if (area && area !== surface) surfaceBox = area.getBoundingClientRect();
    if (button !== magnet) {
      clearMagnet();
      magnet = button;
    }
    if (area !== surface) {
      clearSurface();
      surface = area;
      if (area) {
        const left = x < surfaceBox.left + surfaceBox.width / 2;
        area.style.setProperty("--entry", left ? "-100%" : "100%");
        area.style.setProperty("--direction", left ? "1" : "-1");
        area.classList.add("reacting");
      }
    }
    if (button) {
      const r = magnetBox;
      button.style.setProperty(
        "--mx",
        ((x - r.left) / r.width - 0.5) * 8 + "px",
      );
      button.style.setProperty(
        "--my",
        ((y - r.top) / r.height - 0.5) * 6 + "px",
      );
    }
    if (area) {
      const r = surfaceBox;
      const dx = x - r.left,
        dy = y - r.top;
      area.style.setProperty("--x", dx + "px");
      area.style.setProperty("--y", dy + "px");
      if (area.tagName === "ARTICLE") {
        area.style.setProperty("--rx", (0.5 - dy / r.height) * 2.4 + "deg");
        area.style.setProperty("--ry", (dx / r.width - 0.5) * 2.4 + "deg");
      }
    }
    const link = target.closest("a,button");
    const native =
      !link &&
      target.closest(
        "p,h1,h2,h3,li,dd,dt,small,.category,.private,input,textarea,[contenteditable]",
      );
    if (native) {
      root.classList.remove("pointer-on");
      active = false;
      return;
    }
    const mode = button
      ? "button"
      : link?.closest(".cards")
        ? "view"
        : link
          ? "link"
          : target.closest("img")
            ? "image"
            : "idle";
    if (ring.dataset.mode !== mode) ring.dataset.mode = mode;
    dot.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`;
    if (!active) {
      tailX = x;
      tailY = y;
    }
    active = true;
  }
  function draw(time) {
    frame = 0;
    if (dirty) {
      dirty = false;
      update();
    }
    if (!active) return;
    const amount = 1 - Math.exp(-Math.min(time - lastTime, 35) / 40);
    lastTime = time;
    tailX += (x - tailX) * amount;
    tailY += (y - tailY) * amount;
    ring.style.translate = `calc(${tailX}px - 50%) calc(${tailY}px - 50%)`;
    root.classList.add("pointer-on");
    if (Math.hypot(x - tailX, y - tailY) > 0.15)
      frame = requestAnimationFrame(draw);
  }
  document.addEventListener(
    "pointermove",
    (event) => {
      if (
        event.pointerType !== "mouse" ||
        event.buttons ||
        !event.target.closest
      )
        return reset();
      target = event.target;
      x = event.clientX;
      y = event.clientY;
      dirty = true;
      if (!frame) frame = requestAnimationFrame(draw);
    },
    opts,
  );
  for (const type of [
    "blur",
    "resize",
    "scroll",
    "keydown",
    "pointercancel",
    "dragstart",
  ])
    window.addEventListener(type, reset, opts);
  document.addEventListener(
    "pointerout",
    (e) => {
      if (!e.relatedTarget) reset();
    },
    opts,
  );
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "mouse") reset();
    },
    opts,
  );
  return () => {
    reset();
    controller.abort();
    dot.remove();
    ring.remove();
  };
}
motion.addEventListener("change", syncPointer);
syncPointer();
