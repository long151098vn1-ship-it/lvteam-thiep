// Trang chọn mẫu: thiệp xếp thành vòng 3D, tới giữa thì hai cánh tự mở (29/12/2026). Thiếu file này trang vẫn chạy như cũ.
(() => {
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const kho = document.getElementById("kho"), kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), rong = matchMedia("(min-width:900px)"), P = 1100;
  // Hình bìa ngoài để làm hai cánh. LV01, LV04 không có hình bìa riêng thì chỉ nghiêng, không mở
  const biaNgoai = i => i === 3 ? "canh-cong" : i === 1 || i === 4 ? "" : `m${i}-mo`;
  const T = [...kho.children].map(a => { const i = +a.getAttribute("href").match(/\d+/)[0], anh = a.querySelector(".anh"), k = document.createElement("span"), ten = biaNgoai(i), cua = [];
    k.className = "khoi"; anh.before(k); k.append(anh); if (ten) for (const b of ["t", "p"]) { const s = document.createElement("span"); s.className = "cua " + b; k.append(s); cua.push(s); }
    return {a, k, ten, cua, tai: false, mo: 0, ry: 0, rx: 0, z: 0, y: 0, o: 1, hx: 0, hy: 0}; });
  const tai = t => { if (t.tai || !t.ten) return; t.tai = true; const im = new Image(); im.onload = () => t.cua.forEach(s => s.style.backgroundImage = `url(hinh/${t.ten}.webp)`); im.src = `hinh/${t.ten}.webp`; };
  const dat = t => { t.k.style.transform = `perspective(${P}px) translate3d(0,${t.y}px,${t.z}px) rotateX(${t.rx + t.hx}deg) rotateY(${t.ry + t.hy}deg)`; t.k.style.opacity = t.o; const g = t.mo * 112, m = kep((1 - t.mo) * 5); if (t.cua[0]) { t.cua[0].style.transform = `rotateY(${-g}deg)`; t.cua[1].style.transform = `rotateY(${g}deg)`; t.cua[0].style.opacity = t.cua[1].style.opacity = m; } };

  // Điện thoại: vuốt ngang, thẻ hai bên xoay vào trong, thẻ ở giữa mở cánh
  let gan = false; const G = {vao: 0};
  const vong = () => { if (rong.matches || !gan) return; const g = kho.scrollLeft + kho.clientWidth / 2;
    for (const t of T) { const d = (t.a.offsetLeft + t.a.offsetWidth / 2 - g) / t.a.offsetWidth, n = Math.abs(d); if (n < 3.5) tai(t); if (n > 2.6) continue; t.ry = kep(-d * 46, -58, 58); t.rx = 0; t.z = -Math.min(n, 2) * 150; t.y = 0; t.o = 1; t.mo = kep(1 - (n - .08) / .62) * G.vao; dat(t); } };
  gsap.ticker.add(vong);
  // Máy tính: từng hàng bật dậy rồi mở cánh, rê chuột thì nghiêng theo
  let lap = [];
  const xep = () => { lap.forEach(x => x.kill()); lap = []; gsap.killTweensOf(T); gsap.killTweensOf(G); gan = false; G.vao = 0;
    if (rong.matches) { T.forEach(t => Object.assign(t, {mo: 0, ry: -48, rx: 14, z: -160, y: 70, o: 0})); T.forEach(dat);
      lap.push(...ScrollTrigger.batch(T.map(t => t.a), {start: "top 125%", once: true, onEnter: b => b.forEach(a => tai(T.find(t => t.a === a)))}));
      lap.push(...ScrollTrigger.batch(T.map(t => t.a), {start: "top 86%", once: true, onEnter: b => { const ds = b.map(a => T.find(t => t.a === a)); ds.forEach((t, i) => { const ve = () => dat(t); gsap.to(t, {ry: 0, rx: 0, z: 0, y: 0, o: 1, duration: 1.3, delay: i * .13, ease: "power3.out", onUpdate: ve}); gsap.to(t, {mo: 1, duration: 1.9, delay: .75 + i * .16, ease: "power2.inOut", onUpdate: ve}); }); }}));
    } else lap.push(ScrollTrigger.create({trigger: kho, start: "top bottom", end: "bottom top", onToggle: s => { gan = s.isActive; }}), ScrollTrigger.create({trigger: kho, start: "top 62%", once: true, onEnter: () => gsap.to(G, {vao: 1, duration: 1.7, ease: "power2.inOut"})})); };
  xep(); rong.addEventListener("change", () => { xep(); ScrollTrigger.refresh(); });
  if (matchMedia("(hover:hover)").matches) T.forEach(t => { const di = (hx, hy) => gsap.to(t, {hx, hy, duration: .6, ease: "power2.out", overwrite: "auto", onUpdate: () => dat(t)});
    t.a.addEventListener("pointermove", e => { if (!rong.matches) return; const r = t.a.getBoundingClientRect(); di(-((e.clientY - r.top) / r.height - .5) * 14, ((e.clientX - r.left) / r.width - .5) * 24); }); t.a.addEventListener("pointerleave", () => di(0, 0)); });

  // Đầu trang: chữ LV TEAM lật vào từng chữ, cuộn thì tiến về phía người xem
  const logo = document.querySelector(".logo"), khung = logo.parentNode; logo.setAttribute("role", "img"); logo.setAttribute("aria-label", logo.textContent);
  logo.innerHTML = [...logo.textContent].map(c => c === " " ? "&nbsp;" : `<span aria-hidden="true" style="display:inline-block">${c}</span>`).join("");
  gsap.from(logo.querySelectorAll("span"), {rotationY: -95, z: -200, opacity: 0, transformPerspective: 700, duration: 1.5, stagger: .11, ease: "power3.out", delay: .25});
  gsap.from(".tag", {opacity: 0, rotationX: -80, transformPerspective: 600, duration: 1.2, delay: 1.1, ease: "power3.out"});
  gsap.to(khung, {scale: 1.55, opacity: 0, rotationX: 26, transformPerspective: P, ease: "none", scrollTrigger: {trigger: ".dau", start: "top top", end: "75% top", scrub: .3}});
  gsap.to(".dau video,.dau img", {yPercent: 14, scale: 1.12, ease: "none", scrollTrigger: {trigger: ".dau", start: "top top", end: "bottom top", scrub: true}});

  const vao = (e, tu, o = {}) => gsap.from(e, {transformPerspective: 900, opacity: 0, rotationX: -65, y: 34, transformOrigin: "50% 0%", duration: 1.15, ease: "power3.out", ...tu, clearProps: "transform,transformOrigin,opacity", scrollTrigger: {trigger: e, start: "top 92%", once: true}, ...o});
  document.querySelectorAll("header h1,header p,.nhac h2,.nhac>p,.cach,.cuoi>p").forEach(e => vao(e));
  document.querySelectorAll("#bai li").forEach((e, i) => vao(e, {rotationX: -85, duration: .95, delay: rong.matches ? i % 5 * .07 : 0}));
  gsap.fromTo(".cuoi img", {scale: 1.18, yPercent: -7}, {scale: 1.06, yPercent: 0, ease: "none", scrollTrigger: {trigger: ".cuoi", start: "top bottom", end: "bottom bottom", scrub: true}});
  addEventListener("load", () => ScrollTrigger.refresh());
})();
