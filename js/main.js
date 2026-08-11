/* Sixth Element Software — animation orchestration
   GSAP + ScrollTrigger, Anime.js, Motion One, AOS, ScrollReveal,
   Locomotive Scroll, Three.js, Vanta.js, Lottie-web */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ---------- Preloader ---------- */
  window.addEventListener("load", () => {
    const pl = $("#preloader");
    setTimeout(() => pl && pl.classList.add("done"), 700);
    setTimeout(heroIntro, 800);
  });

  /* ---------- Locomotive Scroll (native smooth, ScrollTrigger friendly) ---------- */
  try {
    if (window.LocomotiveScroll && !reduce) {
      window.__loco = new LocomotiveScroll({
        el: document.querySelector("[data-scroll-container]"),
        smooth: false,
        smartphone: { smooth: false },
        tablet: { smooth: false },
      });
    }
  } catch (e) { console.warn("Locomotive skipped", e); }

  /* ---------- Vanta.js NET hero (Three.js powered) ---------- */
  try {
    if (window.VANTA && window.VANTA.NET && !reduce) {
      window.__vanta = VANTA.NET({
        el: "#vanta-hero", mouseControls: true, touchControls: true, gyroControls: false,
        minHeight: 200, minWidth: 200, scale: 1, scaleMobile: 1,
        color: 0x4f7cff, backgroundColor: 0x070b16,
        points: 11, maxDistance: 22, spacing: 17, showDots: true
      });
    }
  } catch (e) { console.warn("Vanta skipped", e); }

  /* ---------- Lottie-web hero animation ---------- */
  try {
    if (window.lottie) {
      lottie.loadAnimation({
        container: $("#lottieBox"),
        renderer: "svg", loop: true, autoplay: true,
        path: "https://assets10.lottiefiles.com/packages/lf20_w51pcehl.json"
      });
    }
  } catch (e) { console.warn("Lottie skipped", e); }

  /* ---------- Three.js wireframe object (About) ---------- */
  try {
    const host = $("#three-box");
    if (host && window.THREE && !reduce) {
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(55, host.clientWidth / host.clientHeight, 0.1, 100);
      cam.position.z = 3.1;
      const rnd = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      rnd.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      rnd.setSize(host.clientWidth, host.clientHeight);
      host.appendChild(rnd.domElement);

      const geo = new THREE.IcosahedronGeometry(1.25, 1);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x4f7cff, wireframe: true, transparent: true, opacity: 0.7 }));
      const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 0), new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.18 }));
      scene.add(mesh, glow);

      const pts = new THREE.Points(
        new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(
          Array.from({ length: 900 }, () => (Math.random() - 0.5) * 8), 3)),
        new THREE.PointsMaterial({ color: 0xa855f7, size: 0.022, transparent: true, opacity: 0.65 })
      );
      scene.add(pts);

      let mx = 0, my = 0;
      host.addEventListener("mousemove", (e) => {
        const r = host.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
        my = ((e.clientY - r.top) / r.height - 0.5) * 0.6;
      });
      (function loop() {
        requestAnimationFrame(loop);
        mesh.rotation.y += 0.004; mesh.rotation.x += 0.0016;
        glow.rotation.y -= 0.0025; pts.rotation.y += 0.0007;
        cam.position.x += (mx - cam.position.x) * 0.05;
        cam.position.y += (-my - cam.position.y) * 0.05;
        cam.lookAt(0, 0, 0);
        rnd.render(scene, cam);
      })();
      window.addEventListener("resize", () => {
        if (!host.clientWidth) return;
        cam.aspect = host.clientWidth / host.clientHeight; cam.updateProjectionMatrix();
        rnd.setSize(host.clientWidth, host.clientHeight);
      });
    }
  } catch (e) { console.warn("Three.js skipped", e); }

  /* ---------- AOS ---------- */
  if (window.AOS) AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out-cubic", disable: reduce });

  /* ---------- ScrollReveal (list items / info blocks) ---------- */
  try {
    if (window.ScrollReveal && !reduce) {
      const sr = ScrollReveal({ distance: "28px", duration: 750, easing: "cubic-bezier(.2,.7,.3,1)", reset: false });
      sr.reveal(".check-list li", { origin: "left", interval: 110 });
      sr.reveal(".info-item", { origin: "bottom", interval: 90 });
      sr.reveal(".site-footer .col-lg-2, .site-footer .col-lg-3", { origin: "bottom", interval: 100 });
    }
  } catch (e) { console.warn("ScrollReveal skipped", e); }

  /* ---------- GSAP hero intro + scroll animations ---------- */
  function heroIntro() {
    if (!window.gsap) return;
    if (reduce) { gsap.set(".hero-title,.hero-el", { opacity: 1, y: 0 }); return; }
    const words = $(".hero-title");
    if (words && !words.dataset.split) {
      words.dataset.split = "1";
      words.innerHTML = words.innerHTML.replace(/(^|>)([^<]+)(?=<|$)/g, (m, a, txt) =>
        a + txt.split(" ").map(w => w.trim() ? `<span class="w" style="display:inline-block">${w}</span>` : " ").join(" "));
    }
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".hero-title .w", { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.045, clearProps: "transform,opacity" })
      .fromTo(".hero-el", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, clearProps: "transform,opacity" }, "-=0.45");
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (!reduce) {
      $$(".reveal-card").forEach((el, i) => {
        gsap.fromTo(el, { y: 46, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: (i % 3) * 0.08, clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.to(".hero-art", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".three-box", { yPercent: -6, ease: "none", scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true } });
    }
  }

  /* ---------- Anime.js counters + form feedback ---------- */
  let counted = false;
  const statsEl = $("#stats");
  if (statsEl) {
    new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (!en.isIntersecting || counted) return;
        counted = true; obs.disconnect();
        $$(".count").forEach(el => {
          const target = +el.dataset.target;
          if (window.anime) {
            anime({ targets: { v: 0 }, v: target, round: 1, duration: 1800, easing: "easeOutExpo",
              update: a => { el.textContent = a.animations[0].currentValue; } });
          } else { el.textContent = target; }
        });
      });
    }, { threshold: 0.4 }).observe(statsEl);
  }

  /* ---------- Motion One micro-interactions ---------- */
  try {
    const M = window.Motion;
    if (M && M.animate && !reduce) {
      $$(".magnet, .svc-ico, .socials a").forEach(el => {
        el.addEventListener("mouseenter", () => M.animate(el, { scale: 1.06 }, { duration: 0.28, easing: [0.2, 0.7, 0.3, 1] }));
        el.addEventListener("mouseleave", () => M.animate(el, { scale: 1 }, { duration: 0.3 }));
      });
    }
  } catch (e) { console.warn("Motion One skipped", e); }

  /* ---------- Sticky nav + active link + smooth scroll ---------- */
  const nav = $("#siteNav");
  const links = $$(".site-nav .nav-link");
  const sections = links.map(l => $(l.getAttribute("href"))).filter(Boolean);
  const toTop = $("#toTop");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 600);
    const offset = nav.offsetHeight + 90;
    let current = sections[0];
    sections.forEach(s => { if (s.offsetTop - offset <= y) current = s; });
    if (y + window.innerHeight >= document.body.scrollHeight - 8) current = sections[sections.length - 1];
    links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current.id));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const t = $(id);
      if (!t) return;
      e.preventDefault();
      const top = t.getBoundingClientRect().top + window.scrollY - (nav.offsetHeight - 2);
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      const menu = $("#navMenu");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getInstance(menu)?.hide();
      }
    });
  });

  /* ---------- Contact form ---------- */
  const form = $("#contactForm");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const note = $("#formNote");
      const fields = ["#name", "#email", "#message"].map($);
      let ok = true;
      fields.forEach(f => {
        const bad = !f.value.trim() || (f.type === "email" && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(f.value));
        f.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) {
        note.style.color = "#ff8080";
        note.textContent = "Please complete the highlighted fields with valid details.";
        if (window.anime) anime({ targets: form, translateX: [0, -9, 9, -6, 6, 0], duration: 480, easing: "easeInOutSine" });
        return;
      }
      note.style.color = "";
      note.textContent = "Thank you — your message has been sent. We'll reply within one business day.";
      form.reset();
      if (window.anime) anime({ targets: note, opacity: [0, 1], translateY: [8, 0], duration: 500 });
    });
  }
})();
