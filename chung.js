// Phần chạy chung cho mọi mẫu thiệp
const T = window.THIEP, $ = s => document.querySelector(s), tao = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
document.body.insertAdjacentHTML("beforeend", '<button id="nhac" hidden aria-label="Bật hoặc tắt nhạc">♪</button><dialog id="to"><img alt="Ảnh cưới"></dialog>');
if (new URLSearchParams(location.search).has("xem")) { document.body.insertAdjacentHTML("beforeend", '<a id="ve" href="index.html#chon">‹ Mẫu khác</a>');
  // Xem mẫu: mỗi lần mở một mẫu là sang bài kế tiếp trong 10 bài, hết thì quay vòng. Thiệp thật không vào đây nên giữ đúng bài khách chọn
  let bai = 0; try { bai = Number(localStorage.getItem("baiXem") ?? Math.floor(Math.random() * 10)) || 0; localStorage.setItem("baiXem", (bai + 1) % 10); } catch { bai = Math.floor(Math.random() * 10); }
  if (window.THIEP && THIEP.nhac) THIEP.nhac = "N" + String(bai % 10 + 1).padStart(2, "0"); }
// Các khối giống nhau ở mọi mẫu: trang mẫu chỉ cần đặt <div data-khoi="..."></div>
const en = t => `<small class="en" lang="en">${t}</small>`;
const KHOI = {
  ho: `<p class="ngo" data-t="loiNgo"></p><p class="en ngoen" lang="en" data-t="loiNgoEn"></p><div class="ho"><p><b>Nhà gái${en("Bride's family")}</b><span data-t="nhaGai"></span><a class="nhadc" data-nha="diaChiGai" target="_blank" rel="noopener"></a></p><p><b>Nhà trai${en("Groom's family")}</b><span data-t="nhaTrai"></span><a class="nhadc" data-nha="diaChiTrai" target="_blank" rel="noopener"></a></p></div>`,
  dem: `<h2>Còn bao lâu nữa${en("Counting down")}</h2><div class="so" id="so"></div>`,
  cao: `<div class="oval" id="oval"><img alt="Cô dâu và chú rể"><canvas></canvas></div><p id="nhanCao">Cào nhẹ để xem ảnh${en("Scratch to reveal")}</p>`,
  lich: `<h2>Ngày vui${en("The wedding day")}</h2><ol></ol>`,
  noi: `<h2>Địa điểm${en("Venue")}</h2><h3 id="noiTen"></h3><p id="noiDc"></p><a class="nut" id="noiMap" target="_blank" rel="noopener">Xem đường đi${en("Get directions")}</a>`,
  anh: `<h2>Chuyện tụi mình${en("Our story")}</h2><div class="luoi"></div>`,
  mung: `<h2>Mừng cưới${en("Wedding gift")}</h2><div id="tk"></div>`,
  xn: `<h2>Bạn sẽ đến chứ?${en("Will you join us?")}</h2><form id="xn"><label><span>Tên của bạn ${en("Your name")}</span><input name="ten" required maxlength="60" autocomplete="name"></label><fieldset><label><input type="radio" name="den" value="co" checked><span>Mình sẽ đến${en("Joyfully accept")}</span></label><label><input type="radio" name="den" value="khong"><span>Mình bận rồi${en("Regretfully decline")}</span></label></fieldset><label id="oSo"><span>Số người đi cùng ${en("Extra guests")}</span><select name="so"><option>0</option><option>1</option><option>2</option><option>3</option><option>4</option></select></label><label><span>Lời chúc ${en("Your wishes")}</span><textarea name="chuc" rows="3" maxlength="500"></textarea></label><button class="nut">Gửi xác nhận${en("Send RSVP")}</button><p id="bao" role="status"></p></form>`
};
// Tiếng Anh tự điền cho các mục lịch trình quen thuộc; mục khác thì ghi thêm ở ô thứ 4 trong lichTrinh
const EN = {"lễ vu quy": "Bride's family ceremony", "lễ thành hôn": "Wedding ceremony", "lễ gia tiên": "Family altar ceremony", "lễ tân hôn": "Groom's family ceremony", "rước dâu": "Bridal procession", "đón khách": "Welcoming guests", "khai tiệc": "Dinner reception", "làm lễ": "Ceremony", "cắt bánh": "Cake cutting", "tiệc cưới": "Wedding reception", "cô dâu": "Bride", "chú rể": "Groom"};
const dich = t => EN[t.trim().toLowerCase()] || "", enEl = t => t ? [tao("small", {className: "en", lang: "en", textContent: t})] : [];
document.querySelectorAll("[data-khoi]").forEach(e => e.innerHTML = KHOI[e.dataset.khoi]);
document.querySelectorAll("[data-anh]").forEach(e => { const a = e.dataset.anh === "cao" ? T.anhCao : T.album[e.dataset.anh]; if (a) e.src = a; else e.remove(); });
document.title = `Thiệp cưới ${T.coDau} & ${T.chuRe}`;
document.querySelectorAll("[data-t]").forEach(e => e.textContent = T[e.dataset.t] || "");
if ($("#loiMo")) $("#loiMo").append(T.loiMo || "", ...enEl(T.loiMoEn));
const chu = [T.coDau, T.chuRe].map(x => x.trim().split(/\s+/).pop()[0]);
if ($("#chuLong")) $("#chuLong").textContent = chu.join("");
document.querySelectorAll("[data-chu]").forEach(e => e.textContent = chu[e.dataset.chu]);
const N = new Date(T.ngay), f = o => new Intl.DateTimeFormat("vi-VN", {timeZone: "Asia/Ho_Chi_Minh", ...o}).format(N);
document.querySelectorAll("[data-n]").forEach(e => e.textContent = f({thu: {weekday: "long"}, ngay: {day: "2-digit"}, thang: {month: "long"}, nam: {year: "numeric"}, gio: {hour: "2-digit", minute: "2-digit"}}[e.dataset.n]));
if ($("#ngay")) $("#ngay").append(f({weekday: "long"}), tao("br"), f({day: "2-digit", month: "2-digit", year: "numeric"}).replace(/\//g, " . "), tao("small", {className: "en", lang: "en", textContent: new Intl.DateTimeFormat("en-US", {timeZone: "Asia/Ho_Chi_Minh", weekday: "long", month: "long", day: "numeric"}).format(N)}));
if ($("#amLich")) $("#amLich").textContent = T.amLich;

// Mở phong bì
const doi = ms => new Promise(r => setTimeout(r, ms)), am = new Audio();
$("#sap").onclick = async () => {
  const m = $("#mo"); if (m.classList.contains("b1")) return;
  if (T.nhac) { am.src = /^N\d\d$/.test(T.nhac) ? `nhac/${T.nhac}.mp3` : T.nhac; am.loop = true; am.play().catch(() => {}); $("#nhac").hidden = false; }
const nhip = (m.dataset.nhip || "1100,1500,900").split(",").map(Number);
  for (let i = 0; i < nhip.length; i++) { m.classList.add("b" + (i + 1)); document.body.classList.add("b" + (i + 1)); await doi(nhip[i]); }
  $("#may").classList.add("hien"); await doi(1100); m.classList.add("xong"); document.body.classList.remove("khoa");
};
if (/^N\d\d$/.test(T.nhac) && $("footer")) $("footer .nho").insertAdjacentHTML("afterend", `<p class="nguon">Nhạc: Kevin MacLeod (<a href="https://incompetech.com">incompetech.com</a>), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, đã chỉnh âm lượng và độ dài</p>`);
am.onplay = am.onpause = () => $("#nhac").classList.toggle("tat", am.paused);
$("#nhac").onclick = () => am.paused ? am.play() : am.pause();

// Đếm ngược
if ($("#so")) { const o = [["ngày", "days"], ["giờ", "hours"], ["phút", "mins"], ["giây", "secs"]].map(([t, e]) => { const b = tao("b"); $("#so").append(tao("div", {}, b, tao("span", {textContent: t}), ...enEl(e))); return b; });
const dem = () => { const s = Math.max(0, Math.floor((N - Date.now()) / 1000)); [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => o[i].textContent = String(v).padStart(2, "0")); };
dem(); setInterval(dem, 1000); }

// Cào ảnh
if ($("#sCao") && !T.anhCao) $("#sCao").hidden = true; else if ($("#oval")) {
  const cv = $("#oval canvas"), c = cv.getContext("2d", {willReadFrequently: true}), im = new Image(); let truoc = null, dem2 = 0;
  $("#oval img").src = T.anhCao; cv.width = 420; cv.height = 560;
  const phu = () => { const g = c.createLinearGradient(0, 0, 420, 560); g.addColorStop(0, "#f7e6da"); g.addColorStop(.5, "#dfbdac"); g.addColorStop(1, "#f3ddd0"); c.fillStyle = g; c.fillRect(0, 0, 420, 560); };
  phu(); im.onload = () => { c.globalAlpha = .45; c.drawImage(im, 0, 0, 420, 560); c.globalAlpha = 1; }; im.src = "hinh/xa-cu.webp";
  const mo = () => { $("#oval").classList.add("lo"); $("#nhanCao").textContent = `${T.coDau} & ${T.chuRe}`; };
  const cao = e => {
    if (e.type === "pointerdown") { cv.setPointerCapture(e.pointerId); truoc = null; } else if (!e.buttons) return;
    const r = cv.getBoundingClientRect(), p = [(e.clientX - r.left) * 420 / r.width, (e.clientY - r.top) * 560 / r.height];
    c.globalCompositeOperation = "destination-out"; c.lineWidth = 84; c.lineCap = "round"; c.beginPath(); c.moveTo(...(truoc || p)); c.lineTo(p[0] + .1, p[1]); c.stroke(); truoc = p;
    if (++dem2 % 8 === 0) { const d = c.getImageData(0, 0, 420, 560).data; let n = 0, t = 0; for (let i = 3; i < d.length; i += 256) { t++; if (d[i] < 60) n++; } if (n / t > .45) mo(); }
  };
  cv.addEventListener("pointerdown", cao); cv.addEventListener("pointermove", cao);
}

// Các mục nội dung
const an = (id, co) => { if ($(id)) $(id).hidden = !co; return $(id) && co; };
an("#sLich", T.lichTrinh.length); T.lichTrinh.forEach(([g, t, m, e]) => $("#sLich ol").append(tao("li", {}, tao("time", {textContent: g}), tao("div", {}, tao("b", {textContent: t}), ...enEl(e || dich(t)), tao("span", {className: "nho", textContent: m})))));
document.querySelectorAll("[data-nha]").forEach(a => { const d = T[a.dataset.nha]; if (!d) return a.remove(); a.textContent = d; a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d); });   // địa chỉ nhà hai bên, trống thì ẩn
const coNoi = T.diaDiem && (T.diaDiem.ten || T.diaDiem.diaChi); an("#sNoi", coNoi); if (coNoi) { $("#noiTen").textContent = T.diaDiem.ten; $("#noiDc").textContent = T.diaDiem.diaChi; $("#noiMap").href = T.diaDiem.banDo || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(T.diaDiem.ten + " " + T.diaDiem.diaChi); }
if (an("#sMau", T.trangPhuc.length)) T.trangPhuc.forEach(m => { const i = tao("i"); i.style.background = m; $(".mau").append(i); });
an("#sAnh", T.album.length); T.album.forEach(a => $(".luoi").append(tao("button", {ariaLabel: "Xem ảnh lớn", onclick() { $("#to img").src = a; $("#to").showModal(); }}, tao("img", {src: a, alt: ""}))));
// CHUẨN 12 TẤM CHO MỌI MẪU: 1 ảnh chính (dọc) + album 11 tấm (8 dọc, 3 ngang). Album tự xếp: 2 dọc, 1 ngang, 2 dọc, 1 ngang... nên luôn kín lưới
const xep = () => { const B = [...document.querySelectorAll(".luoi button")], ng = b => b.firstChild.naturalWidth > b.firstChild.naturalHeight; if (B.some(b => !b.firstChild.naturalWidth)) return;
  const doc = B.filter(b => !ng(b)), ngang = B.filter(ng), thu = []; B.forEach(b => b.className = ng(b) ? "ngang" : ""); if (doc.length % 2) { doc[0].className = "to2"; thu.push(doc.shift()); }
  while (doc.length || ngang.length) thu.push(...doc.splice(0, 2), ...ngang.splice(0, 1)); $(".luoi").append(...thu); };
document.querySelectorAll(".luoi img").forEach(i => i.complete ? xep() : i.addEventListener("load", xep));
$("#to").onclick = () => $("#to").close();
an("#sMung", T.mungCuoi.length); T.mungCuoi.forEach(k => $("#tk").append(tao("div", {className: "tk"}, tao("b", {textContent: k.ai}, ...enEl(dich(k.ai))), ...(k.qr ? [tao("img", {src: k.qr, alt: "Mã QR " + k.ai})] : []), tao("p", {textContent: k.nganHang}), tao("p", {textContent: k.so}), tao("p", {textContent: k.ten}),
  tao("button", {className: "sao", textContent: "Sao chép số tài khoản", async onclick() { try { await navigator.clipboard.writeText(k.so); this.textContent = "Đã sao chép"; } catch { this.textContent = "Không sao chép được, bạn giữ vào số để chép nhé"; } }}))));

// QUY TẮC: khách không gửi thông tin nào thì bỏ hẳn phần đó, không để lại tiêu đề hay dải màu trống
document.querySelectorAll(".ho").forEach(h => { [...h.children].forEach(p => { if (![...p.querySelectorAll("[data-t], a")].some(x => x.textContent.trim())) p.remove(); }); if (!h.children.length) h.remove(); });
document.querySelectorAll(".ngo, .ngoen").forEach(p => { if (!p.textContent.trim()) p.remove(); });
document.querySelectorAll(".may section:not(.bia)").forEach(k => { const co = e => !e.hidden && (e.matches("img, canvas, form") || (e.children.length ? [...e.children].some(co) : !!e.textContent.trim())); if (![...k.children].some(co)) k.hidden = true; });

// Xác nhận tham dự
$("#xn").onchange = e => { if (e.target.name === "den") $("#oSo").hidden = e.target.value === "khong"; };
$("#xn").onsubmit = async e => {
  e.preventDefault(); const b = $("#bao"), d = Object.fromEntries(new FormData(e.target));
  if (!T.guiXacNhan) { b.textContent = "Đây là bản mẫu nên xác nhận chưa được gửi đi."; return; }
  b.textContent = "Đang gửi…";
  try { const r = await fetch(T.guiXacNhan, {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify(d)}); if (!r.ok) throw 0; b.textContent = "Cảm ơn bạn, tụi mình đã nhận được."; e.target.reset(); $("#oSo").hidden = false; }
  catch { b.textContent = "Chưa gửi được. Bạn bấm gửi lại nhé" + (LH.length ? ", hoặc gọi thẳng cho tụi mình ở bên dưới." : "."); }
};

// Đường dự phòng: gọi hoặc nhắn Zalo thẳng cho cô dâu chú rể, để web có trục trặc khách vẫn báo được. Không có số thì ẩn
const LH = (T.lienHe || []).filter(x => x && x.so);
if (LH.length) $("#xn").after(tao("div", {className: "goi"}, tao("p", {textContent: "Hoặc báo thẳng cho tụi mình"}, ...enEl("Or contact us directly")), tao("ul", {}, ...LH.map(x => { const so = x.so.replace(/[^\d+]/g, ""), that = so.length >= 9, nut = (chu, href) => that ? tao("a", {textContent: chu, href, ariaLabel: `${chu} ${x.ai}`, ...(href.startsWith("http") ? {target: "_blank", rel: "noopener"} : {})}) : tao("i", {textContent: chu}); return tao("li", {}, tao("b", {textContent: x.ai}), nut("Gọi", "tel:" + so), nut("Zalo", "https://zalo.me/" + so.replace(/^\+/, "").replace(/^0/, "84"))); }))));

// Tên dài thì tự thu nhỏ cho vừa bề ngang
const vua = () => document.querySelectorAll(".bia h1").forEach(h => { h.style.fontSize = ""; const P = h.closest(".bia"), rong = P.clientWidth * .86; let c = parseFloat(getComputedStyle(h).fontSize); for (let i = 0; i < 40 && [...h.querySelectorAll("span")].some(x => { const r = document.createRange(); r.selectNodeContents(x); return r.getBoundingClientRect().width > Math.min(rong, h.clientWidth * 1.02); }); i++) h.style.fontSize = (c *= .96) + "px"; });
document.fonts.ready.then(vua); addEventListener("resize", vua);

// Tên ba mẹ: mỗi người gọn một dòng, dài thì thu nhỏ dần, quá dài mới xuống dòng
const vuaHo = () => { const S = [...document.querySelectorAll(".ho [data-t]")]; if (!S.length) return; S.forEach(s => { s.style.fontSize = ""; s.style.whiteSpace = "pre"; }); let c = parseFloat(getComputedStyle(S[0]).fontSize); const tran = () => S.some(s => s.scrollWidth > s.clientWidth + 1); while (tran() && c > 15) { c -= .5; S.forEach(s => s.style.fontSize = c + "px"); } if (tran()) S.forEach(s => { s.style.whiteSpace = ""; s.style.fontSize = ""; }); };
document.fonts.ready.then(vuaHo); addEventListener("resize", vuaHo);

// Chuyển động 3D: nạp sau cùng, theo đúng thứ tự. Lỗi mạng thì thiệp vẫn hiện bình thường
["gsap.min.js", "ScrollTrigger.min.js", "thiep.js"].forEach(f => document.head.append(tao("script", {src: "3d/" + f, async: false})));
