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
        if (field.input && field.out) field.out.textContent = String(field.input.value);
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
      scoreOut.textContent = String(score);
    }

    Object.values(fields).forEach((field) => {
      if (field.input) field.input.addEventListener("input", calculate);
    });

    if (reset) {
      reset.addEventListener("click", () => {
        form.reset();
        calculate();
      });
    }

    calculate();
  }

  /* ------------------------------------------------------------------
     Smooth scroll + GSAP motion
     ------------------------------------------------------------------ */
  let lenis = null;
  let revealHero = () => {};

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
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const hash = link.getAttribute("href");
        if (!hash || hash === "#") return;
        const target = document.querySelector(hash);
        if (!target) return;
        event.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.4 });
        } else {
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        }
      });
    });
  }

  function initHeaderAndProgress() {
    const header = $("[data-header]");
    const progress = $("[data-scroll-progress]");

    const update = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
      if (progress) {
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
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
        { yPercent: 110, autoAlpha: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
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
      window.gsap.fromTo(
        element,
        { y: 34, autoAlpha: 0, filter: "blur(7px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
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
    const copy = $$("[data-progress-copy]", scene);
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
    if (!hasGsap || reduceMotion) return;
    const tl = window.gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(".hero__media video, .hero__media img", { scale: 1.08 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0)
      .fromTo(
        ".hero__title .line > span",
        { yPercent: 116 },
        { yPercent: 0, duration: 1.08, stagger: 0.095 },
        0.12
      )
      .fromTo(
        [".hero__eyebrow", ".hero__lede", ".hero__actions", ".hero__footer"],
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 },
        0.55
      );
  }

  function initPreloader() {
    const preloader = $("[data-preloader]");
    if (!preloader) {
      revealHero();
      return;
    }

    if (!hasGsap || reduceMotion) {
      preloader.remove();
      document.body.classList.remove("is-loading");
      revealHero();
      return;
    }

    const bar = $("[data-preloader-bar]", preloader);
    const count = $(".preloader__count", preloader);
    const tick = { value: 0 };
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      preloader.remove();
      document.body.classList.remove("is-loading");
      revealHero();
    };

    const tl = window.gsap.timeline({ onComplete: finish });
    tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.12, ease: "power2.inOut" }, 0)
      .to(
        tick,
        {
          value: 100,
          duration: 1.12,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count) count.textContent = String(Math.round(tick.value)).padStart(2, "0");
          },
        },
        0
      )
      .to(preloader, { yPercent: -100, duration: 0.82, ease: "power4.inOut" }, "+=0.12");

    // Never leave the page covered if a font/image stalls or an animation is interrupted.
    window.setTimeout(finish, 4200);
  }

  function initVideoPlayback() {
    const videos = $$("video[data-scroll-video]");
    if (!videos.length) return;

    videos.forEach((video) => {
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
    });

    if (reduceMotion) {
      videos.forEach((video) => {
        video.removeAttribute("autoplay");
        video.pause();
        try {
          video.currentTime = 0;
        } catch (error) {
          /* keep the poster visible */
        }
      });
      return;
    }

    const isDesktop = window.matchMedia("(min-width: 801px)").matches;

    videos.forEach((video) => {
      const wantsScrub = video.dataset.scrollVideo === "scrub";
      if (wantsScrub && hasGsap && isDesktop) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        video.pause();
        let raf = 0;
        const setTime = (progress) => {
          const duration = video.duration;
          if (!Number.isFinite(duration) || duration <= 0) return;
          const target = Math.max(0, Math.min(1, progress)) * Math.max(0, duration - 0.06);
          if (Math.abs(video.currentTime - target) < 0.015) return;
          if (raf) window.cancelAnimationFrame(raf);
          raf = window.requestAnimationFrame(() => {
            raf = 0;
            if (!video.paused) video.pause();
            video.currentTime = target;
          });
        };
        const scope = video.closest("[data-video-scope]") || video.closest("article, section") || video;
        window.ScrollTrigger.create({
          trigger: scope,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => setTime(self.progress),
          invalidateOnRefresh: true,
        });
        video.addEventListener(
          "loadedmetadata",
          () => {
            video.pause();
            setTime(0);
          },
          { once: true }
        );
        return;
      }

      const play = () => {
        const promise = video.play();
        if (promise && typeof promise.catch === "function") promise.catch(() => {});
      };
      if (video.readyState >= 2) play();
      else video.addEventListener("loadeddata", play, { once: true });

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) play();
              else video.pause();
            });
          },
          { rootMargin: "25% 0px" }
        );
        io.observe(video);
      }
    });
  }

  function initMotion() {
    initVideoPlayback();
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
    document.body.classList.add("is-loading");
    initRiskMap();
    initHeaderAndProgress();
    initAnchorLinks();

    revealHero = initHeroMotion;
    if (!hasGsap || reduceMotion) {
      // Nothing to animate: show content immediately and make anchors native.
      document.body.classList.remove("is-loading");
      initMotion();
      initPreloader();
      return;
    }

    initMotion();
    initPreloader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
