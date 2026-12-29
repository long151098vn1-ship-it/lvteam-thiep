// Chuyển động 3D cho mọi mẫu thiệp (29/12/2026). Chỉ thêm chuyển động, không đụng nội dung; thiếu file này thiệp vẫn chạy như cũ.
(() => {
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)], kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const may = q("#may"), bia = q(".bia"), mo = q("#mo"), daMo = () => may.classList.contains("hien");
  const hien = e => e && e.getClientRects().length > 0, P = 900;

  // 1. Mặt thiệp: nền và chữ nằm ở hai lớp sâu khác nhau, nghiêng theo tay, theo máy, hoặc tự đung đưa nhẹ
  const cs = getComputedStyle(bia); let nen = null; const G = {vao: 0};
  if (cs.backgroundImage !== "none") {
    nen = document.createElement("div"); nen.setAttribute("aria-hidden", "true");
    Object.assign(nen.style, {position: "absolute", inset: "0", zIndex: "-1", opacity: "1", transition: "none", backgroundImage: cs.backgroundImage, backgroundSize: cs.backgroundSize, backgroundPosition: cs.backgroundPosition, backgroundRepeat: cs.backgroundRepeat});
    bia.append(nen); bia.style.background = "var(--giay)";
  } else nen = bia.querySelector(":scope>img.to");
  Object.assign(bia.style, {isolation: "isolate", overflow: "hidden"});
  const chu = bia.querySelector(":scope>.chu"), le = chu ? [] : [...bia.children].filter(e => e !== nen);
  let dx = 0, dy = 0, x = 0, y = 0, cham = -9;
  addEventListener("pointermove", e => { dx = kep((e.clientX / innerWidth - .5) * 2, -1, 1); dy = kep((e.clientY / innerHeight - .5) * 2, -1, 1); cham = gsap.ticker.time; }, {passive: true});
  let goc0 = null; addEventListener("deviceorientation", e => { if (e.gamma == null) return; goc0 ??= e.beta; goc0 += (e.beta - goc0) * .02; dx = kep(e.gamma / 22, -1, 1); dy = kep((e.beta - goc0) / 22, -1, 1); cham = gsap.ticker.time; }, {passive: true});
  gsap.ticker.add(t => {
    const H = bia.offsetHeight, p = kep(scrollY / H); if (p >= 1) return;
    const tu = t - cham > 2.5; x += ((tu ? Math.sin(t * .7) * .75 : dx) - x) * .06; y += ((tu ? Math.cos(t * .55) * .6 : dy) - y) * .06;
    const v = 1 - G.vao;
    if (nen) nen.style.transform = `perspective(${P}px) translate3d(${-x * 5}px,${p * H * .2 - y * 5}px,0) rotateX(${-y * 2.2 + v * 9}deg) rotateY(${x * 3.2}deg) scale(${1.07 + p * .14 + v * .3})`;
    if (chu) { chu.style.transform = `perspective(${P}px) translate3d(${x * 9}px,${p * H * .3 + y * 7}px,${30 - p * 160 - v * 260}px) rotateX(${-y * 4 + p * 48}deg) rotateY(${x * 6}deg)`; chu.style.opacity = 1 - kep(p * 1.35 - .15); }
    else for (const e of le) e.style.translate = `${x * 9}px ${p * H * .28 + y * 7}px`;
  });

  // 2. Cánh hoa giấy bay ra lúc mở thiệp, sau đó rơi nhẹ ở mặt thiệp và cuối thiệp (không che chỗ đọc)
  const cv = document.createElement("canvas"), c = cv.getContext("2d"); cv.setAttribute("aria-hidden", "true");
  Object.assign(cv.style, {position: "fixed", top: "0", left: "50%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: "21"}); document.body.append(cv);
  let W = 0, H = 0; const co = () => { const d = Math.min(devicePixelRatio, 2); W = Math.min(innerWidth, 480); H = innerHeight; cv.width = W * d; cv.height = H * d; cv.style.width = W + "px"; cv.style.height = H + "px"; c.setTransform(d, 0, 0, d, 0, 0); }; co(); addEventListener("resize", co);
  let hat = 7; const rd = () => (hat = hat * 16807 % 2147483647) / 2147483647;   // số ngẫu nhiên cố định để video quay ra giống nhau
  const ro = getComputedStyle(document.documentElement), mau = ["--vien", "--dong", "--nhat"].map(m => { c.fillStyle = "#d9b49a"; c.fillStyle = ro.getPropertyValue(m).trim() || "#d9b49a"; const h = c.fillStyle; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }).map((m, i) => m.map((v, j) => { const w = v + (255 - v) * [.3, .5, .55][i], am = [246, 208, 196][j]; return w + (am - w) * [.35, .3, .75][i]; }));   // pha chút hồng ấm để không bị xám
  let hoa = [], mucHoa = 0, truoc = 0;
  const no = () => { for (let i = 0; i < 34; i++) { const a = rd() * 6.28, l = .25 + rd() * .9; hoa.push({x: 0, y: 0, z: 700 + rd() * 200, vx: Math.cos(a) * l * 260, vy: Math.sin(a) * l * 340 - 90, vz: -(260 + rd() * 260), a: rd() * 6, b: rd() * 6, c: rd() * 6, va: 1 + rd() * 3, vb: 1 + rd() * 2.4, s: 13 + rd() * 13, m: mau[i % 3], song: 1}); } };
  const roi = k => ({x: (rd() < .5 ? -1 : 1) * W * (.34 + rd() * .5), y: k ? (rd() - .5) * H * 1.4 : -H * .85, z: 380 + rd() * 560, vx: 7 - rd() * 14, vy: 26 + rd() * 30, vz: 0, a: rd() * 6, b: rd() * 6, c: rd() * 6, va: .5 + rd() * 1.1, vb: .4 + rd() * .9, s: 11 + rd() * 9, m: mau[Math.floor(rd() * 3)], song: 1, lau: 1});
  const chan = q("footer");
  const ve = t => {
    const dt = Math.min(.05, t - truoc); truoc = t; if (!hoa.length && !daMo()) return;
    const o = daMo() && (scrollY < innerHeight * .55 || (chan && chan.getBoundingClientRect().top < innerHeight * .7)); mucHoa += ((o ? 1 : 0) - mucHoa) * .05;
    if (o && !hoa.some(h => h.lau)) for (let i = 0; i < 13; i++) hoa.push(roi(1));
    if (mucHoa < .01 && !hoa.some(h => !h.lau)) { if (hoa.length) { hoa = []; c.clearRect(0, 0, W, H); } return; }
    c.clearRect(0, 0, W, H); hoa.sort((a, b) => b.z - a.z);
    hoa = hoa.map(h => { h.x += (h.vx + Math.sin(t * .9 + h.c) * 16) * dt; h.y += h.vy * dt; h.z += h.vz * dt; h.a += h.va * dt; h.b += h.vb * dt; if (!h.lau) { h.vy += 120 * dt; h.vx *= .992; h.song -= dt * .3; }
      const k = 600 / Math.max(60, h.z), X = W / 2 + h.x * k, Y = H / 2 + h.y * k; if (h.lau && Y > H + 60) return roi(0); if (!h.lau && (h.song <= 0 || h.z < 80 || Y > H + 120)) return null;
      const r = h.s * k, sang = .86 + .16 * Math.abs(Math.cos(h.a) * Math.cos(h.b)), rg = (m, s) => `rgb(${m.map(v => Math.round(Math.min(255, v * s))).join()})`;
      c.save(); c.globalAlpha = (h.lau ? mucHoa * kep(1.35 - h.z / 1100, .3, .8) : kep(h.song * 2.2) * .95); c.translate(X, Y); c.rotate(h.c + h.a * .3); c.scale(Math.cos(h.a) || .02, Math.cos(h.b) * .9 || .02);
      const g = c.createLinearGradient(0, -r, 0, r); g.addColorStop(0, rg(h.m, sang * 1.16)); g.addColorStop(1, rg(h.m, sang * .86)); c.fillStyle = g;
      c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 1.05, r * .35, -r * .8, -r * .9, -r * .12, -r * .82); c.quadraticCurveTo(0, -r * .62, r * .12, -r * .82); c.bezierCurveTo(r * .8, -r * .9, r * 1.05, r * .35, 0, r); c.fill(); c.restore(); return h; }).filter(Boolean);
  };
  gsap.ticker.add(ve);
  let da = false; const moThiep = () => { if (da) return; da = true; const nhip = (mo.dataset.nhip || "1100,1500,900").split(",").reduce((a, b) => a + +b, 0) / 1000; gsap.to(G, {vao: 1, duration: nhip + 1.3, ease: "power3.out"}); gsap.delayedCall(Math.min(.55, nhip * .3), no); };
  if (mo.classList.contains("b1")) { da = true; G.vao = 1; } else q("#sap").addEventListener("click", moThiep);

  // 3. Từng phần dựng lên khi cuộn tới
  const vao = (e, tu, them = {}) => { if (!hien(e) || (daMo() && e.getBoundingClientRect().top < innerHeight)) return;
    const {kich = e, start = "top 90%", ...con} = them; gsap.from(e, {transformPerspective: P, opacity: 0, duration: 1.15, ease: "power3.out", ...tu, ...con, clearProps: "transform,transformOrigin,opacity", scrollTrigger: {trigger: kich, start, once: true}}); };
  const keo = (e, tu, start, end, muot = .5) => { if (hien(e)) gsap.from(e, {transformPerspective: P, ease: "none", ...tu, scrollTrigger: {trigger: e, start, end, scrub: muot}}); };
  qa(".may h2").forEach(e => { if (!e.closest(".dia")) vao(e, {rotationX: -80, y: 36, transformOrigin: "50% 0%"}); });
  qa(".may .ngo,.may .ngoen,#noiTen,#noiDc,.tk,footer .ten").forEach(e => vao(e, {rotationX: -55, y: 30, transformOrigin: "50% 0%"}));
  qa(".may .ho").forEach(h => { const p = [...h.children]; if (p.length === 2) { vao(p[0], {rotationY: 82, transformOrigin: "100% 50%", duration: 1.4}, {kich: h, start: "top 85%"}); vao(p[1], {rotationY: -82, transformOrigin: "0% 50%", duration: 1.4}, {kich: h, start: "top 85%"}); } else p.forEach(e => vao(e, {rotationX: -55, y: 30}, {kich: h})); });
  qa(".may .dia").forEach(e => vao(e, {rotationY: -110, scale: .8, duration: 1.6}, {start: "top 82%"}));
  qa(".may .so").forEach(s => { if (!s.closest(".dia")) [...s.children].forEach((e, i) => vao(e, {rotationX: -95, transformOrigin: "50% 0%"}, {kich: s, delay: i * .12})); });
  vao(q("#oval"), {rotationY: 85, scale: .85, duration: 1.4}, {start: "top 85%"});
  qa("#sLich li").forEach(e => vao(e, {rotationX: -85, y: 24, transformOrigin: "50% 0%"}, {start: "top 92%"}));
  qa(".mau i").forEach((e, i) => vao(e, {rotationY: 180, scale: 0}, {kich: e.parentNode, delay: i * .09}));
  qa(".may .the,.may .vom").forEach(e => keo(e, {rotationX: 34, y: 70, scale: .9, transformOrigin: "50% 100%"}, "top 100%", "top 52%"));
  qa("#xn>*,.goi>p,.goi li").forEach(e => vao(e, {rotationX: -60, y: 26, transformOrigin: "50% 0%"}, {start: "top 95%"}));
  qa(".may img.dai,.may img.hoa,.may img.sen").forEach(e => keo(e, {rotationX: 62, transformOrigin: "50% 100%"}, "top 100%", "bottom 100%+=6", .4));   // dải hoa bật dậy như sách nổi

  // 4. Album: hai ảnh mở ra như trang sách, ảnh ngang lật từ trên xuống. Chờ ảnh tải xong vì lưới còn tự xếp lại
  const A = qa(".luoi img"); Promise.all(A.map(i => i.complete ? 0 : new Promise(r => { i.addEventListener("load", r); i.addEventListener("error", r); }))).then(() => setTimeout(() => {
    qa(".luoi button").forEach(b => { const rong = b.offsetWidth > b.parentNode.offsetWidth * .7, trai = b.offsetLeft - b.parentNode.offsetLeft < b.parentNode.offsetWidth * .3;
      keo(b, rong ? {rotationX: -52, scale: .92, transformOrigin: "50% 0%"} : {rotationY: trai ? 62 : -62, scale: .92, transformOrigin: (trai ? "100%" : "0%") + " 50%"}, "top 104%", "top 58%");
      gsap.fromTo(b.firstChild, {scale: 1.09, yPercent: -3.5}, {yPercent: 3.5, ease: "none", scrollTrigger: {trigger: b, start: "top bottom", end: "bottom top", scrub: true}}); });
    ScrollTrigger.refresh(); }, 60));
  const to = q("#to"); new MutationObserver(() => { if (to.open) gsap.fromTo(to.firstElementChild, {rotationY: -75, scale: .7, opacity: 0, transformPerspective: 1200}, {rotationY: 0, scale: 1, opacity: 1, duration: .75, ease: "power3.out"}); }).observe(to, {attributes: true, attributeFilter: ["open"]});

  // 5. Số đếm ngược lật như lịch để bàn
  qa(".may .so b").forEach(b => { let cu = b.textContent; new MutationObserver(() => { if (b.textContent === cu) return; cu = b.textContent; const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; gsap.fromTo(b, {rotationX: -88, transformPerspective: 260, transformOrigin: "50% 50%"}, {rotationX: 0, duration: .5, ease: "back.out(1.7)", overwrite: true}); }).observe(b, {childList: true, characterData: true, subtree: true}); });

  let cho; new ResizeObserver(() => { clearTimeout(cho); cho = setTimeout(() => ScrollTrigger.refresh(), 200); }).observe(may);
})();
