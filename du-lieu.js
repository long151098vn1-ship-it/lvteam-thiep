// THÔNG TIN THIỆP: mỗi cặp chỉ cần thay phần này. Mục nào để trống thì thiệp tự ẩn mục đó.
// Bản này là THÔNG TIN MẪU để trưng trên web: không dùng tên, ảnh hay số tài khoản của khách thật.
window.THIEP = {
  coDau: "Bride", chuRe: "Groom",
  loiMo: "Trân trọng kính mời", loiMoEn: "You are warmly invited",
  ngay: "2027-12-12T18:00:00+07:00",
  amLich: "",
  nhaGai: "Ông bà nhà gái", nhaTrai: "Ông bà nhà trai",   // đại diện hai bên: ba mẹ hoặc người thân đứng tên, mỗi người một dòng
  diaChiGai: "", diaChiTrai: "",   // chỉ cần khi làm lễ tại nhà; trống = ẩn
  loiNgo: "Cảm ơn bạn đã luôn ở bên tụi mình. Mong bạn đến chung vui và gửi một lời chúc trong ngày đặc biệt này.",
  loiNgoEn: "Thank you for always being there. Come celebrate with us and share your wishes on our special day.",
  // Chuẩn mọi mẫu: đúng 12 tấm = ảnh chính (dọc) + album 8 dọc, 3 ngang
  anhCao: "chibi/01.webp",
  lichTrinh: [
    ["09:00", "Lễ Vu Quy", "Tư gia nhà gái"],
    ["11:00", "Lễ Thành Hôn", "Tư gia nhà trai"],
    ["17:30", "Đón khách", "Chụp hình lưu niệm"],
    ["18:30", "Khai tiệc", "Nâng ly chung vui"]
  ],
  diaDiem: {ten: "Nhà hàng tiệc cưới", diaChi: "Địa chỉ nơi đãi tiệc của bạn", banDo: ""},
  trangPhuc: [],
  album: ["chibi/02.webp", "chibi/04.webp", "chibi/10.webp", "chibi/03.webp", "chibi/06.webp", "chibi/11.webp", "chibi/05.webp", "chibi/08.webp", "chibi/12.webp", "chibi/07.webp", "chibi/09.webp"],
  mungCuoi: [
    {ai: "Cô dâu", nganHang: "Tên ngân hàng", so: "Số tài khoản", ten: "Tên chủ tài khoản", qr: ""},
    {ai: "Chú rể", nganHang: "Tên ngân hàng", so: "Số tài khoản", ten: "Tên chủ tài khoản", qr: ""}
  ],
  // số điện thoại để khách gọi hoặc nhắn Zalo khi cần; trống = ẩn
  lienHe: [{ai: "Cô dâu", so: "Số mẫu"}, {ai: "Chú rể", so: "Số mẫu"}],
  nhac: "N01",   // mã bài trong nhac.js; trống = không nhạc
  guiXacNhan: ""   // địa chỉ nhận xác nhận tham dự; trống = bản mẫu, không gửi đi đâu
};
