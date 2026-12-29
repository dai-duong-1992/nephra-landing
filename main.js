(() => {
  "use strict";

  const doc = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ------------------------------------------------------------------
     Interactive risk map — educational only, not a clinical calculator
     ------------------------------------------------------------------ */
  function initRiskMap() {
    const form = $("#riskForm");
    if (!form) return;

    const fields = {
      age: { input: $("#age"), out: $("#ageOut") },
      egfr: { input: $("#egfr"), out: $("#egfrOut") },
      acr: { input: $("#acr"), out: $("#acrOut") },
      sbp: { input: $("#sbp"), out: $("#sbpOut") },
    };
    const result = $("#riskResult");
    const label = $("#riskLabel");
    const message = $("#riskMessage");
    const scoreOut = $("#riskScore");
    const reset = $("#riskReset");
    const status = $("#riskStatus");
    const number = new Intl.NumberFormat("vi-VN");
    if (!result || !label || !message || !scoreOut) return;

    const messages = {
      low: "Ít yếu tố ưu tiên. Duy trì nhịp sống hiện tại và tầm soát định kỳ nếu bạn có bệnh nền.",
      medium: "Có vài yếu tố nên theo dõi. Hãy hỏi bác sĩ về eGFR, ACR và huyết áp của bạn.",
      high: "Nhiều yếu tố cần ưu tiên. Nên trao đổi với bác sĩ sớm, đặc biệt nếu bạn đã có bệnh thận hoặc tiểu đường.",
    };
    const labels = { low: "Thấp", medium: "Trung bình", high: "Cao" };

    function readValue(key) {
      const input = fields[key].input;
      return input ? Number(input.value) : 0;
    }

    function calculate() {
      const age = readValue("age");
      const egfr = readValue("egfr");
      const acr = readValue("acr");
      const sbp = readValue("sbp");

      Object.keys(fields).forEach((key) => {
        const field = fields[key];
        if (field.input && field.out) field.out.textContent = number.format(Number(field.input.value));
      });

      const ageScore = age < 65 ? 0 : age < 75 ? 1 : 2;
      const egfrScore = egfr >= 90 ? 0 : egfr >= 60 ? 1 : egfr >= 45 ? 2 : egfr >= 30 ? 3 : 4;
      const acrScore = acr < 3 ? 0 : acr < 30 ? 1 : acr < 300 ? 2 : 3;
      const sbpScore = sbp < 120 ? 0 : sbp < 140 ? 1 : sbp < 160 ? 2 : 3;

      const score = Math.min(10, ageScore + egfrScore + acrScore + sbpScore);
      const level = score <= 2 ? "low" : score <= 5 ? "medium" : "high";

      result.dataset.level = level;
      result.style.setProperty("--progress", String(score / 10));
      label.textContent = labels[level];
      message.textContent = messages[level];
      scoreOut.textContent = number.format(score);
    }

    function announce() {
      if (status) status.textContent = `Ví dụ: mức ưu tiên ${label.textContent.toLowerCase()}, ${scoreOut.textContent} trên 10.`;
    }

    form.addEventListener("submit", (event) => event.preventDefault());
    Object.values(fields).forEach(({ input }) => {
      input.addEventListener("input", calculate);
      input.addEventListener("change", announce);
    });

    if (reset) {
      reset.addEventListener("click", () => {
        form.reset();
        calculate();
        announce();
      });
    }

    calculate();
    form.hidden = result.hidden = reset.parentElement.hidden = false;
  }

  /* ------------------------------------------------------------------
     Smooth scroll + GSAP motion
     ------------------------------------------------------------------ */
  let lenis = null;

  function initSmoothScroll() {
    if (!hasGsap || reduceMotion || typeof window.Lenis === "undefined") return;
    lenis = new window.Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      duration: 1.15,
      smoothTouch: false,
    });
    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  }

  function initAnchorLinks() {
    // Keep native hash navigation, history, focus and modified clicks.
    window.addEventListener("hashchange", () => lenis?.resize());
  }

  function initHeaderAndProgress() {
    const header = $("[data-header]");
    const progress = $("[data-scroll-progress]");

    let frame = 0;
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = doc.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle("is-scrolled", y > 36);
      if (progress) {
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
  }

  function splitWords(element) {
    if (element.dataset.splitReady === "true") return;
    const text = element.textContent || "";
    const parts = text.split(/(\s+)/);
    element.textContent = "";
    element.setAttribute("aria-label", text.trim());

    parts.forEach((part) => {
      if (!part.trim()) {
        element.appendChild(document.createTextNode(part));
        return;
      }
      const mask = document.createElement("span");
      const word = document.createElement("span");
      mask.className = "split-word-mask";
      word.className = "split-word";
      word.textContent = part;
      mask.setAttribute("aria-hidden", "true");
      mask.appendChild(word);
      element.appendChild(mask);
    });
    element.dataset.splitReady = "true";
  }

  function initSplitReveals() {
    if (!hasGsap || reduceMotion) return;
    $$("[data-split-reveal]").forEach((element) => {
      splitWords(element);
      const words = $$(".split-word", element);
      if (!words.length) return;
      window.gsap.fromTo(
        words,
        { yPercent: 110, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.85,
          ease: "power4.out",
          stagger: 0.025,
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        }
      );
    });
  }

  function initSectionReveals() {
    if (!hasGsap || reduceMotion) return;
    $$("[data-reveal-item]").forEach((element) => {
      if (element.matches("a, button") || element.querySelector("a, button, input")) return;
      window.gsap.fromTo(
        element,
        { y: 34, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          ease: "power4.out",
          scrollTrigger: { trigger: element, start: "top 87%", once: true },
        }
      );
    });
  }

  function initStickyCards() {
    if (!hasGsap || reduceMotion || !window.matchMedia("(min-width: 801px)").matches) return;
    $$("[data-sticky-stack]").forEach((stack) => {
      const cards = $$("[data-stack-card]", stack);
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        window.gsap.to(card, {
          scale: 0.92 + index * 0.015,
          autoAlpha: 0.72,
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top 78%",
            end: "top 24%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    });
  }

  function initParallax() {
    if (!hasGsap || reduceMotion || !window.matchMedia("(min-width: 801px)").matches) return;
    $$("[data-parallax-layer]").forEach((layer) => {
      const speed = Number(layer.dataset.speed || -0.16);
      const section = layer.closest("[data-parallax-section]") || layer;
      window.gsap.to(layer, {
        y: () => window.innerHeight * speed,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
  }

  function initQuietScene() {
    if (!hasGsap || reduceMotion || !window.matchMedia("(min-width: 801px)").matches) return;
    const scene = $("[data-progress-scene]");
    if (!scene) return;
    const media = $("[data-progress-media]", scene);
    const copy = $$("[data-progress-copy]:not(a)", scene);
    if (!media) return;

    window.gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
      },
    })
      .fromTo(media, { scale: 1.08 }, { scale: 1, ease: "none" }, 0)
      .fromTo(copy, { autoAlpha: 0, y: 38 }, { autoAlpha: 1, y: 0, stagger: 0.14, ease: "none" }, 0.15);
  }

  function initFooterReveal() {
    if (!hasGsap || reduceMotion) return;
    const footer = $("[data-footer-parallax]");
    if (!footer) return;
    window.gsap.fromTo(
      footer,
      { yPercent: -7, autoAlpha: 0.86 },
      {
        yPercent: 0,
        autoAlpha: 1,
        ease: "none",
        scrollTrigger: { trigger: footer, start: "top bottom", end: "top 48%", scrub: 1 },
      }
    );
  }

  function initHeroMotion() {
    if (!hasGsap || reduceMotion || window.location.hash) return;
    window.gsap.fromTo(".hero__title .line > span",
      { yPercent: 12, opacity: 0.72 },
      { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.07, ease: "power3.out" });
  }

  function initMotion() {
    if (!hasGsap || reduceMotion) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    initSmoothScroll();
    initSplitReveals();
    initSectionReveals();
    initStickyCards();
    initParallax();
    initQuietScene();
    initFooterReveal();

    window.addEventListener("load", () => window.ScrollTrigger.refresh());
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => window.ScrollTrigger.refresh());
    }
  }

  function boot() {
    initRiskMap();
    initHeaderAndProgress();
    initAnchorLinks();
    initMotion();
    initHeroMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
