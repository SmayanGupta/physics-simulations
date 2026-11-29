import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "katex/dist/katex.min.css";
import "./style.css";

import katex from "katex";
import { saturnSvg } from "./saturn";
import { scaleChartSvg, timelineHtml } from "./charts";

function renderMaths(): void {
  document.querySelectorAll<HTMLElement>(".tex").forEach((el) => {
    const tex = el.dataset.tex ?? "";
    katex.render(tex, el, {
      displayMode: el.classList.contains("tex--block"),
      throwOnError: false,
    });
  });
}

function drawStars(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Fixed seed so the stars don't jump around on every resize
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const draw = () => {
    const dpr = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    seed = 7;
    const count = Math.round((width * height) / 2600);
    for (let i = 0; i < count; i++) {
      const x = rand() * width;
      const y = rand() * height;
      const r = rand() < 0.92 ? rand() * 0.9 + 0.2 : rand() * 1.2 + 0.9;
      const green = rand() < 0.25;
      ctx.fillStyle = green ? `rgba(201, 213, 188, ${0.3 + rand() * 0.5})` : `rgba(246, 244, 238, ${0.25 + rand() * 0.55})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  draw();
  window.addEventListener("resize", draw);
}

function revealOnScroll(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  items.forEach((el) => observer.observe(el));
}

function highlightNav(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav__links a"));
  const nav = document.querySelector<HTMLElement>(".nav");
  const hero = document.querySelector<HTMLElement>(".hero");

  const update = () => {
    const y = window.scrollY + 120;
    if (nav && hero) nav.classList.toggle("nav--solid", window.scrollY > hero.offsetHeight - 80);
    let current = "";
    for (const link of links) {
      const target = document.querySelector<HTMLElement>(link.hash);
      if (target && target.offsetTop <= y) current = link.hash;
    }
    links.forEach((l) => l.classList.toggle("is-active", l.hash === current));
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function init(): void {
  const hero = document.getElementById("hero-saturn");
  if (hero) hero.innerHTML = saturnSvg();

  const chart = document.getElementById("scale-chart");
  if (chart) chart.innerHTML = scaleChartSvg();

  const timeline = document.getElementById("timeline");
  if (timeline) timeline.innerHTML = timelineHtml();

  const stars = document.getElementById("stars");
  if (stars instanceof HTMLCanvasElement) drawStars(stars);

  renderMaths();
  revealOnScroll();
  highlightNav();
}

init();
