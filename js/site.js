/* =====================================================
   PERSONAL DETAILS — edit these and they update everywhere
   on the page (header, intro, footer, links).
   ===================================================== */
const SITE = {
  name:     "Engr. Anthony C. Mendoza, PECE",
  phone:    "+63 (969) 477-0503",
  email:    "acmendoza1975@gmail.com",
  website:  "acmpece.com",
  address:  "Landmark Subdivision, Barangay Parian, Calamba City, Laguna",
  city:     "Calamba City, Laguna",
  facebook: "",   // paste your Facebook page URL here (icon is hidden while empty)
  linkedin: ""    // paste your LinkedIn URL here (icon is hidden while empty)
};

/* =====================================================
   ICONS — line icons drawn in SVG. Use in HTML as
   <i class="ic" data-icon="name"></i>
   ===================================================== */
const ICONS = {
  fire:      '<path d="M12 2.8c.6 2.9 2.6 4.6 4.2 6.4 1.4 1.6 2.3 3.2 2.3 5.3a6.5 6.5 0 0 1-13 0c0-2.2 1-3.9 2.3-5.1.2 1.7 1 2.9 2.3 3.3-.6-3.6.2-6.8 1.9-9.9z"/><path d="M12 21a2.6 2.6 0 0 1-2.6-2.6c0-1.6 1.3-2.4 2.6-4 1.3 1.6 2.6 2.4 2.6 4A2.6 2.6 0 0 1 12 21z"/>',
  cctv:      '<path d="M3.2 6.3 16.6 3.4a1 1 0 0 1 1.2.8l1 4.6a1 1 0 0 1-.8 1.2L4.6 12.9a1 1 0 0 1-1.2-.8l-1-4.6a1 1 0 0 1 .8-1.2z"/><path d="m18.6 7.6 2.4-.5.6 2.9-2.5.5"/><path d="M8 11.9 8.9 16H4"/><path d="M4 13.8v4.4"/><circle cx="6.3" cy="8.4" r=".9"/>',
  solar:     '<path d="M5.5 11h13l2.2 8H3.3z"/><path d="M4.4 15h15.2"/><path d="m10 11-.5 8M14 11l.5 8"/><path d="M9 8.2a3 3 0 0 1 6 0"/><path d="M12 2.8v1.6M6.9 4.9l1.1 1.1M17.1 4.9 16 6M4.5 8.6h1.6M17.9 8.6h1.6"/>',
  network:   '<rect x="9.5" y="2.8" width="5" height="4.4" rx="1"/><rect x="2.8" y="16.8" width="5" height="4.4" rx="1"/><rect x="16.2" y="16.8" width="5" height="4.4" rx="1"/><path d="M12 7.2V12M5.3 16.8V14a2 2 0 0 1 2-2h9.4a2 2 0 0 1 2 2v2.8M12 12v4.8"/>',
  permit:    '<path d="M14 2.8H7a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.8z"/><path d="M14 2.8v5h5"/><path d="m9 14.5 2.2 2.2 4-4.2"/>',
  phone:     '<path d="M5.2 3.5h3.1l1.6 4.1-2.1 1.3a11.5 11.5 0 0 0 7.3 7.3l1.3-2.1 4.1 1.6v3.1a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2z"/>',
  pabx:      '<rect x="3" y="9" width="18" height="11.5" rx="2"/><path d="M7 9V6.2c0-1.8 2.2-3.2 5-3.2s5 1.4 5 3.2V9"/><rect x="6.5" y="12.2" width="5" height="5" rx=".8"/><path d="M14.5 12.8h3M14.5 15h3M14.5 17.2h3"/>',
  translate: '<path d="M3.5 5.5h9M8 3.2v2.3"/><path d="M10.8 5.5c-.9 3.9-3.4 6.9-6.8 8.5"/><path d="M6.2 9.2c1.2 2 3 3.6 5.2 4.6"/><path d="m12.5 20.8 4-9.6 4 9.6M13.9 17.5h5.2"/>',
  shield:    '<path d="M12 2.8 19.5 5.6v5.8c0 4.6-3.1 8.3-7.5 9.8-4.4-1.5-7.5-5.2-7.5-9.8V5.6z"/><path d="m8.7 12 2.3 2.3 4.4-4.5"/>',
  bolt:      '<path d="M13.2 2.8 4.8 13.4h6.4L10.6 21.2 19 10.6h-6.4z"/>',
  tag:       '<path d="M3 12.2V4a1 1 0 0 1 1-1h8.2l8.6 8.6a1.4 1.4 0 0 1 0 2l-7.2 7.2a1.4 1.4 0 0 1-2 0z"/><circle cx="7.6" cy="7.6" r="1.4"/>',
  tools:     '<path d="M14.6 6.4a4.2 4.2 0 0 0-5.5 5.4l-5.8 5.8a1.9 1.9 0 0 0 2.7 2.7l5.8-5.8a4.2 4.2 0 0 0 5.4-5.5l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  mail:      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.6 6.6 8.4 6 8.4-6"/>',
  pin:       '<path d="M12 21.2s-6.8-6-6.8-11.4a6.8 6.8 0 0 1 13.6 0c0 5.4-6.8 11.4-6.8 11.4z"/><circle cx="12" cy="9.6" r="2.4"/>',
  globe:     '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z"/>',
  menu:      '<path d="M4 7h16M4 12h16M4 17h10"/>',
  arrowUp:   '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  facebook:  '<path fill="currentColor" stroke="none" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/>',
  linkedin:  '<path fill="currentColor" stroke="none" d="M4.5 9h3.2v11H4.5zM6.1 3.8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM9.7 9h3.1v1.5c.4-.8 1.5-1.8 3.2-1.8 3.4 0 4 2.2 4 5.1V20h-3.2v-5.4c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H9.7z"/>'
};
document.querySelectorAll("[data-icon]").forEach(el => {
  const p = ICONS[el.dataset.icon];
  if (p) el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
});

/* ---------- fill placeholders ---------- */
const LINKS = {
  phoneLink:   () => "tel:" + SITE.phone.replace(/[^\d+]/g, ""),
  emailLink:   () => "mailto:" + SITE.email,
  websiteLink: () => "https://" + SITE.website,
  mapLink:     () => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.address)
};
document.querySelectorAll("[data-site]").forEach(el => {
  const key = el.dataset.site;
  if (LINKS[key]) el.href = LINKS[key]();
  else if (el.tagName === "A") {
    if (SITE[key]) el.href = SITE[key];
    else el.hidden = true;
  }
  else el.textContent = SITE[key] || "";
});
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- dark mode slider ---------- */
(function () {
  const root = document.documentElement;
  const switches = document.querySelectorAll(".theme-switch");
  const sync = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    switches.forEach(s => s.setAttribute("aria-checked", dark ? "true" : "false"));
  };
  if (!root.getAttribute("data-theme")) root.setAttribute("data-theme", "light");
  sync();
  switches.forEach(s => s.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("acm-theme", next); } catch (e) {}
    sync();
    clearTimeout(root._themeT);
    root._themeT = setTimeout(() => root.classList.remove("theme-anim"), 500);
  }));
  // follow the OS setting only while the visitor hasn't chosen
  const mq = window.matchMedia && matchMedia("(prefers-color-scheme: dark)");
  if (mq && mq.addEventListener) mq.addEventListener("change", e => {
    let saved = null;
    try { saved = localStorage.getItem("acm-theme"); } catch (err) {}
    if (!saved) { root.setAttribute("data-theme", e.matches ? "dark" : "light"); sync(); }
  });
})();

/* ---------- mobile menu ---------- */
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".has-sub > a").forEach(a => {
  a.addEventListener("click", e => {
    if (window.innerWidth <= 991) {
      e.preventDefault();
      a.parentElement.classList.toggle("expanded");
    }
  });
});

/* ---------- sticky header + back-to-top ---------- */
const header = document.querySelector(".site-header");
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("sticky", y > 120);
  toTop.classList.toggle("show", y > 500);
}, { passive: true });

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- atom: 2 protons (red, +) and 2 electrons (blue, -) on two crossing orbits ----------
   Each orbit is a long, narrow ellipse; the two cross in an X over the seal. Orbits and particles
   are drawn in two layers, one BEHIND the seal (far half) and one IN FRONT (near half), so they
   weave over and under the seal. */
(function () {
  const ORBITS = [
    { rot: 33,  rx: 58, ry: 10, dur: 8 },
    { rot: -50, rx: 58, ry: 10, dur: 10.5 }
  ];
  const PARTS = [
    { kind: "p", o: ORBITS[0], phase: 0 },
    { kind: "e", o: ORBITS[0], phase: Math.PI },
    { kind: "e", o: ORBITS[1], phase: Math.PI / 2 },
    { kind: "p", o: ORBITS[1], phase: -Math.PI / 2 }
  ];
  const nearArc = o => `M${o.rx},0 A${o.rx},${o.ry} 0 0,1 ${-o.rx},0`;   // lower half = towards the viewer
  const farArc  = o => `M${-o.rx},0 A${o.rx},${o.ry} 0 0,1 ${o.rx},0`;   // upper half = behind the seal
  const SIZE = 0.75;   // particle size (1 = original)
  const particle = kind => {
    const p = kind === "p";
    const sign = p ? "M-1.3,0H1.3M0,-1.3V1.3" : "M-1.3,0H1.3";
    // SIZE scales the whole particle (sphere, glow, highlight and sign) together
    return `<g class="atom-p" opacity="0"><g transform="scale(${SIZE})">
      <circle r="6" fill="${p ? "rgba(235,70,60,.2)" : "rgba(70,150,235,.22)"}"/>
      <circle r="3.3" fill="url(#${p ? "atP" : "atE"})" stroke="${p ? "rgba(90,10,10,.6)" : "rgba(10,40,90,.6)"}" stroke-width=".2"/>
      <ellipse cx="-1.15" cy="-1.4" rx="1.05" ry=".6" fill="rgba(255,255,255,.55)" transform="rotate(-30 -1.15 -1.4)"/>
      <path d="${sign}" stroke="#fff" stroke-width=".6" stroke-linecap="round"/>
    </g></g>`;
  };
  const DEFS = `<defs>
      <radialGradient id="atP" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffd2c8"/><stop offset=".3" stop-color="#f0574a"/><stop offset=".7" stop-color="#b3221a"/><stop offset="1" stop-color="#4f0907"/></radialGradient>
      <radialGradient id="atE" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#d6ecff"/><stop offset=".3" stop-color="#4fa3f0"/><stop offset=".7" stop-color="#1d5fb8"/><stop offset="1" stop-color="#0a2652"/></radialGradient>
    </defs>`;
  let defsDone = false;
  const layer = front => {
    const defs = defsDone ? "" : (defsDone = true, DEFS);   // gradients defined once per page
    // each orbit is shifted by -ry in its own frame so its FRONT half passes through the seal's centre
    // (that way the two orbits visibly cross in the middle of the logo)
    const lines = ORBITS.map(o => `<g transform="rotate(${o.rot}) translate(0 ${-o.ry})">
      <path d="${front ? nearArc(o) : farArc(o)}" fill="none" stroke="rgba(201,162,74,${front ? .75 : .45})" stroke-width="${front ? .45 : .35}" ${front ? "" : 'stroke-dasharray="1.4 1.2"'} stroke-linecap="round"/>
    </g>`).join("");
    const parts = PARTS.map(p => particle(p.kind)).join("");
    return `<svg class="atom atom-${front ? "front" : "back"}" viewBox="-75 -75 150 150" aria-hidden="true">${defs}${lines}${parts}</svg>`;
  };
  const atoms = [];
  document.querySelectorAll(".seal-orbit").forEach((so, n) => {
    const core = so.querySelector(".seal-core");
    if (!core) return;
    core.insertAdjacentHTML("beforebegin", layer(false));
    core.insertAdjacentHTML("afterend", layer(true));
    // restart the seal's float so it runs in lock-step with the orbit layers' float
    core.style.animation = "none"; void core.offsetWidth; core.style.animation = "";
    const back = so.querySelectorAll(".atom-back .atom-p"), front = so.querySelectorAll(".atom-front .atom-p");
    const a = { so, back, front, visible: true };
    atoms.push(a);
    if ("IntersectionObserver" in window) new IntersectionObserver(e => { a.visible = e[0].isIntersecting; }).observe(so);
  });
  if (!atoms.length) return;
  const place = (a, t) => {
    PARTS.forEach((p, i) => {
      const th = (t / p.o.dur) * Math.PI * 2 + p.phase;
      const lx = p.o.rx * Math.cos(th), ly = p.o.ry * Math.sin(th) - p.o.ry;   // same -ry shift as the orbit lines
      const r = p.o.rot * Math.PI / 180;
      const x = lx * Math.cos(r) - ly * Math.sin(r), y = lx * Math.sin(r) + ly * Math.cos(r);
      const near = Math.sin(th) > 0;                // lower half of the tilted orbit = towards the viewer
      const s = (1 + .22 * Math.sin(th)).toFixed(3);
      const tf = `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s})`;
      a.front[i].setAttribute("transform", tf); a.front[i].setAttribute("opacity", near ? 1 : 0);
      a.back[i].setAttribute("transform", tf);  a.back[i].setAttribute("opacity", near ? 0 : .85);    });
  };
  if (REDUCED) { atoms.forEach(a => place(a, 1.2)); return; }
  const tick = now => {
    const t = now / 1000;
    atoms.forEach(a => { if (a.visible) place(a, t); });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

/* ---------- profile photo: fall back to the animated seal if profile.jpg is missing ---------- */
document.querySelectorAll(".profile-img").forEach(img => {
  const fail = () => img.closest(".photo-or-seal")?.classList.add("no-photo");
  if (img.complete && img.naturalWidth === 0) fail();
  else img.addEventListener("error", fail);
});

/* ---------- reveal on scroll, staggered among siblings ---------- */
document.querySelectorAll(".reveal").forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
  const i = sibs.indexOf(el);
  if (i > 0) {
    el.style.transitionDelay = Math.min(i * 90, 540) + "ms";
    el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
  }
});
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- scroll progress bar ---------- */
const bar = document.createElement("div");
bar.className = "scroll-progress";
document.body.prepend(bar);
const setBar = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
window.addEventListener("scroll", setBar, { passive: true });
setBar();

/* ---------- typing effect ---------- */
document.querySelectorAll(".typer-word").forEach(el => {
  const words = el.dataset.words.split("|");
  if (REDUCED) return;
  let w = 0, c = words[0].length, deleting = true;
  const tick = () => {
    const word = words[w];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let wait = deleting ? 45 : 85;
    if (!deleting && c === word.length) { deleting = true; wait = 1800; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; wait = 300; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2200);
});

/* ---------- seamless loops: services ribbon + license logos ---------- */
document.querySelectorAll(".ticker-track").forEach(t => { t.innerHTML += t.innerHTML; });
document.querySelectorAll(".logos.marquee").forEach(box => {
  const track = document.createElement("div");
  track.className = "logos-track";
  [...box.children].forEach(img => track.appendChild(img));
  [...track.children].forEach(img => { const c = img.cloneNode(); c.alt = ""; track.appendChild(c); });
  box.appendChild(track);
});

/* ---------- spotlight that follows the mouse on cards ---------- */
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".svc-card, .step, .c-card, .hl, .svc-detail, .exp-card").forEach(card => {
    card.classList.add("spot");
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
}

/* ---------- particle network in the dark banners ---------- */
document.querySelectorAll(".hero, .breadcrumb").forEach(host => {
  host.classList.add("fx-host");
  const cv = document.createElement("canvas");
  cv.className = "fx-canvas";
  host.prepend(cv);
  const ctx = cv.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const mouse = { x: -999, y: -999 };
  let w, h, pts = [], visible = true;

  const resize = () => {
    w = host.clientWidth; h = host.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(80, (w * h) / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      r: Math.random() * 1.8 + .6, gold: Math.random() < .55
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(201,162,74,${(1 - d / 130) * .25})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 170) {
        ctx.strokeStyle = `rgba(246,227,173,${(1 - dm / 170) * .55})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = a.gold ? "rgba(201,162,74,.85)" : "rgba(120,180,200,.75)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
  };
  const loop = () => { if (visible) draw(); requestAnimationFrame(loop); };

  resize();
  new ResizeObserver(resize).observe(host);
  host.addEventListener("pointermove", e => {
    const r = host.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  host.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  if (REDUCED) { draw(); return; }
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(host);
  loop();
});

/* ---------- contact form: sends through Web3Forms ----------
   Messages go to the inbox registered for this key at web3forms.com,
   NOT to SITE.email. The key is public by design. */
const FORM_KEY = "82b24b93-e088-4265-8ed8-1280360d5baf";
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const status = form.querySelector(".form-status");
    if (!form.checkValidity()) {
      status.textContent = "Please fill in the required fields, including a valid email.";
      status.className = "form-status error";
      form.reportValidity();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const subject = `Appointment request: ${d.service} – ${d.name}`;
    const btn = form.querySelector("button[type=submit]");
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Sending…";
    status.textContent = "";
    status.className = "form-status";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ access_key: FORM_KEY, from_name: "ACM Consultancy website", subject, ...d })
      });
      const out = await res.json();
      if (!res.ok || !out.success) throw new Error(out.message || "HTTP " + res.status);
      form.reset();
      status.textContent = "Message sent. Thank you! We'll get back to you soon.";
      status.className = "form-status ok";
    } catch (err) {
      console.error("Contact form:", err);
      status.textContent = `Sorry, your message wasn't sent. Please try again, email us at ${SITE.email} or call ${SITE.phone}.`;
      status.className = "form-status error";
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}