(() => {
  'use strict';
  const PER_SHEET = 8, COLS = 4, WINDOW = 4, MAX_IN_FLIGHT = 3;
  const assets = new URL('./assets/frames-v1/', document.currentScript.src);
  async function boot() {
    if (!window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    const nodes = [...document.querySelectorAll('[data-frame-sequence]')];
    if (!nodes.length) return;
    const manifest = await fetch(new URL('manifest.json', assets)).then(r => {
      if (!r.ok) throw Error('Frame manifest unavailable');
      return r.json();
    });
    const scenes = [];
    let pending = 0, raf = 0;
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    function draw(scene) {
      const { sheets, canvas, ctx, width, height, target } = scene;
      if (scene.drawn === target) return;
      const page = Math.floor(target / PER_SHEET);
      if (!sheets.has(page)) return; // Hold the most recent image until the requested sheet is ready.
      const slot = target % PER_SHEET;
      ctx.drawImage(sheets.get(page), (slot % COLS) * width, Math.floor(slot / COLS) * height, width, height, 0, 0, width, height);
      scene.drawn = target;
      canvas.hidden = false;
      canvas.dataset.frame = String(target);
    }
    function load(scene, page) {
      pending++;
      scene.loading.add(page);
      const img = new Image();
      img.decoding = 'async';
      img.src = new URL(`${scene.key}-${String(page).padStart(2, '0')}.webp`, assets);
      img.decode().then(() => {
        if (scene.near && Math.abs(page - Math.floor(scene.target / PER_SHEET)) <= WINDOW) scene.sheets.set(page, img);
      }).catch(() => scene.failed.add(page)).finally(() => {
        pending--;
        scene.loading.delete(page);
        schedule();
      });
    }
    function update() {
      raf = 0;
      const jobs = [];
      for (const scene of scenes) {
        if (!scene.near) { scene.sheets.clear(); continue; }
        draw(scene);
        const page = Math.floor(scene.target / PER_SHEET);
        for (const k of scene.sheets.keys()) if (Math.abs(k - page) > WINDOW) scene.sheets.delete(k);
        for (let k = Math.max(0, page - WINDOW); k <= Math.min(scene.last, page + WINDOW); k++) {
          if (scene.sheets.has(k) || scene.loading.has(k) || scene.failed.has(k)) continue;
          jobs.push({ scene, page:k, rank:(scene.visible ? 0 : 20) + Math.abs(k - page) * 2 + (Math.sign(k - page) === scene.direction ? 0 : 1) });
        }
      }
      jobs.sort((a,b) => a.rank-b.rank);
      while (pending < MAX_IN_FLIGHT && jobs.length) { const j = jobs.shift(); load(j.scene, j.page); }
    }
    const byElement = new Map();
    const observe = (margin, prop) => new IntersectionObserver(entries => {
      for (const entry of entries) byElement.get(entry.target)[prop] = entry.isIntersecting;
      schedule();
    }, {rootMargin: margin});
    const nearObserver = 'IntersectionObserver' in window ? observe('90% 0px', 'near') : null;
    const visibleObserver = nearObserver && observe('0px', 'visible');
    for (const el of nodes) {
      const key = el.dataset.frameSequence;
      if (!manifest[key]) continue;
      const {width,height,count} = manifest[key];
      const canvas = el.querySelector('canvas');
      const ctx = canvas.getContext('2d', {alpha:false});
      if (!ctx) continue;
      canvas.width = width;
      canvas.height = height;
      const scope = el.closest('article, section');
      const scene = {key, width, height, canvas, ctx, sheets:new Map(), loading:new Set(), failed:new Set(), target:0, drawn:-1, direction:1, last:Math.floor((count - 1) / PER_SHEET), near:!nearObserver || key === 'hero-kidney', visible:key === 'hero-kidney'};
      const setProgress = (self) => {
        const target = Math.round(self.progress * (count - 1));
        if (target !== scene.target) scene.direction = target > scene.target ? 1 : -1;
        scene.target = target;
        schedule();
      };
      scenes.push(scene);
      byElement.set(el, scene);
      nearObserver?.observe(el);
      visibleObserver?.observe(el);
      const st = ScrollTrigger.create({id:`frames-${key}`, trigger:scope, start:el.dataset.videoStart || 'top bottom', end:el.dataset.videoEnd || 'bottom top', onUpdate:setProgress, onRefresh:setProgress});
      setProgress(st);
    }
    schedule();
  }
  const start = () => boot().catch(() => {}); // Posters remain usable without frames, JS or network.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
