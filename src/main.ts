const one = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
  Array.from(document.querySelectorAll<T>(selector));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const header = one("header");
const menu = one(".menu");
function toggleMenu(open: boolean) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggleMenu(!header.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target as Node)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget as Node)) toggleMenu(false);
});
matchMedia("(min-width: 861px)").onchange = () => toggleMenu(false);
function scrollState() {
  const scrolled = scrollY > 30;
  const showContact =
    scrollY > one(".hero").offsetHeight * 0.7 &&
    one(".closing").getBoundingClientRect().top > innerHeight - 160;
  header.classList.toggle("scrolled", scrolled);
  one(".float").classList.toggle("show", showContact);
}
addEventListener("scroll", scrollState, { passive: true });
addEventListener("resize", scrollState);
scrollState();
const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
  },
  { rootMargin: "0px 0px -4% 0px" },
);
for (const el of all(".reveal")) reveal.observe(el);

function carousel() {
  const hero = one(".hero");
  const art = one(".art");
  const panels = all(".panel");
  const buttons = all("[aria-current]");
  const pause = one(".pause");
  const frames = [
    one(".frame"),
    ...all<HTMLTemplateElement>(".art template").map(
      (t) => t.content.firstElementChild as HTMLElement,
    ),
  ];
  const duration = 7000;
  let current = 0,
    remaining = duration,
    started = 0,
    timer = 0;
  let preload = 0;
  let paused = reduced.matches,
    visible = false,
    pending = 0;
  function mount(i: number) {
    const node = frames[i]!;
    if (!node.isConnected) art.append(node);
    return node.querySelector("img")!;
  }
  function stop() {
    clearTimeout(preload);
    if (timer) {
      clearTimeout(timer);
      timer = 0;
      remaining = Math.max(0, remaining - (performance.now() - started));
    }
    hero.classList.remove("playing");
  }
  function sync() {
    pause.setAttribute("aria-label", paused ? "Reproduzir carrossel" : "Pausar carrossel");
    pause.classList.toggle("stopped", paused);
    if (!visible || document.hidden || paused) {
      stop();
      return;
    }
    if (timer) return;
    hero.classList.add("playing");
    started = performance.now();
    preload = window.setTimeout(
      () => mount((current + 1) % panels.length),
      Math.max(0, remaining - 1300),
    );
    timer = window.setTimeout(() => change(current + 1, true), remaining);
  }
  async function change(position: number, automatic = false) {
    const next = (position + panels.length) % panels.length;
    const request = ++pending;
    const img = mount(next);
    if (!img.complete) await img.decode().catch(() => {});
    if (pending !== request) return;
    stop();
    remaining = duration;
    if (!automatic || (!paused && visible && !document.hidden)) {
      current = next;
      panels.forEach((panel, i) => {
        panel.setAttribute("aria-hidden", String(i !== current));
        frames[i]!.setAttribute("aria-hidden", String(i !== current));
        buttons[i]!.setAttribute("aria-current", String(i === current));
      });
      one(".index").textContent = "0" + (next + 1);
      one(".headlines").setAttribute("aria-live", automatic ? "off" : "polite");
    }
    sync();
  }
  buttons.forEach((button, i) => (button.onclick = () => change(i)));
  one(".arrows button").onclick = () => change(current - 1);
  one(".arrows button:last-child").onclick = () => change(current + 1);
  pause.onclick = () => {
    paused = !paused;
    sync();
  };
  reduced.onchange = () => {
    paused = reduced.matches;
    sync();
  };
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(
    ([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    },
    { threshold: 0.1 },
  ).observe(hero);
  let x = 0,
    y = 0;
  hero.addEventListener(
    "touchstart",
    (e) => {
      x = e.touches[0]!.clientX;
      y = e.touches[0]!.clientY;
    },
    { passive: true },
  );
  hero.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0]!.clientX - x,
        dy = e.changedTouches[0]!.clientY - y;
      if (Math.abs(dx) > 55 && Math.abs(dy) < Math.abs(dx) * 0.6)
        change(current + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
}
carousel();

const slider = one<HTMLInputElement>(".screen input");
function split() {
  one(".screen").style.setProperty("--split", slider.value + "%");
  slider.setAttribute("aria-valuetext", slider.value + "% da foto sem marcações");
}
slider.oninput = split;
split();
const cases = all(".chooser button");
const samples = all(".sample");
const notes = all(".notes p");
cases.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      cases.forEach((b, j) => {
        b.setAttribute("aria-pressed", String(i === j));
        samples[j]!.hidden = notes[j]!.hidden = i !== j;
      });
      slider.value = "32";
      split();
    }),
);
const captions = [
  "Imagem de referência",
  "Limites dos lotes",
  "Lote para revisão",
  "Conferência municipal",
];
all<HTMLDetailsElement>(".steps details").forEach((step, i) => {
  step.ontoggle = () => {
    if (!step.open) return;
    one("figure").dataset["step"] = String(i);
    one("figcaption span").textContent = captions[i]!;
  };
});

// A short buffer avoids downloading illustrations several screens below the fold.
const photos = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const template = entry.target.querySelector("template");
      if (template) template.replaceWith(template.content);
      photos.unobserve(entry.target);
    }
  },
  { rootMargin: "90px 0px" },
);
for (const block of all(".sample, figure, .closing")) photos.observe(block);
