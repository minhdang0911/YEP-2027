export const GUEST_LIST = [
  {
    id: "avnet",
    label: "1. AVNET ASIA PTE. LTD. (Linh kiện)",
    coverTitle: "AVNET ASIA PTE. LTD.",
    greeting: "AVNET ASIA PTE. LTD.",
    defaultTable: "KM",
  },
  {
    id: "wt-micro",
    label: "2. WT MICROELECTRONICS SINGAPORE PTE. LTD. (FUTURE LÀ 1 · Linh kiện)",
    coverTitle: "WT MICROELECTRONICS SINGAPORE PTE. LTD.",
    greeting: "WT MICROELECTRONICS SINGAPORE PTE. LTD.",
    defaultTable: "KM",
  },
  {
    id: "quiksol",
    label: "3. QUIKSOL INT’L COMPONENTS PTE. LTD. (Linh kiện)",
    coverTitle: "QUIKSOL INT’L COMPONENTS PTE. LTD.",
    greeting: "QUIKSOL INT’L COMPONENTS PTE. LTD.",
    defaultTable: "KM",
  },
  {
    id: "macnica",
    label: "4. Macnica Cytech Pte. Ltd. (Linh kiện)",
    coverTitle: "Macnica Cytech Pte. Ltd.",
    greeting: "Macnica Cytech Pte. Ltd.",
    defaultTable: "KM",
  },
  {
    id: "lipers",
    label: "5. LIPERS ENTERPRISE CO., LTD. (Linh kiện)",
    coverTitle: "LIPERS ENTERPRISE CO., LTD.",
    greeting: "LIPERS ENTERPRISE CO., LTD.",
    defaultTable: "KM",
  },
  {
    id: "cytech",
    label: "6. Cytech Systems Limited (Linh kiện)",
    coverTitle: "Cytech Systems Limited",
    greeting: "Cytech Systems Limited",
    defaultTable: "KM",
  },
  {
    id: "epi",
    label: "7. CÔNG TY CỔ PHẦN TẬP ĐOÀN CÔNG NGHỆ EPI (Relay, Simcom)",
    coverTitle: "CÔNG TY CỔ PHẦN TẬP ĐOÀN CÔNG NGHỆ EPI",
    greeting: "CÔNG TY CỔ PHẦN TẬP ĐOÀN CÔNG NGHỆ EPI",
    defaultTable: "KM",
  },
  {
    id: "hung-yih",
    label: "8. CÔNG TY TNHH CÔNG NGHIỆP HUNG YIH (Dây điện)",
    coverTitle: "CÔNG TY TNHH CÔNG NGHIỆP HUNG YIH",
    greeting: "CÔNG TY TNHH CÔNG NGHIỆP HUNG YIH",
    defaultTable: "KM",
  },
  {
    id: "tkt",
    label: "9. CÔNG TY TNHH TÍCH HỢP KỸ THUẬT CAO TKT (SMT)",
    coverTitle: "CÔNG TY TNHH TÍCH HỢP KỸ THUẬT CAO TKT",
    greeting: "CÔNG TY TNHH TÍCH HỢP KỸ THUẬT CAO TKT",
    defaultTable: "KM",
  },
  {
    id: "kien-an",
    label: "10. CÔNG TY CỔ PHẦN KHUÔN MẪU KIẾN AN (Hộp nhựa & gia công)",
    coverTitle: "CÔNG TY CỔ PHẦN KHUÔN MẪU KIẾN AN",
    greeting: "CÔNG TY CỔ PHẦN KHUÔN MẪU KIẾN AN",
    defaultTable: "KA",
  },
  {
    id: "tan-tien-box",
    label: "11. CÔNG TY TNHH SẢN XUẤT – THƯƠNG MẠI TÂN TIẾN BOX (Hộp giấy)",
    coverTitle: "CÔNG TY TNHH SẢN XUẤT – THƯƠNG MẠI TÂN TIẾN BOX",
    greeting: "CÔNG TY TNHH SẢN XUẤT – THƯƠNG MẠI TÂN TIẾN BOX",
    defaultTable: "KM",
  },
  {
    id: "tan-phat",
    label: "12. CÔNG TY THIẾT KẾ VÀ IN ẤN TẤN PHÁT (HDSD & PBH)",
    coverTitle: "CÔNG TY THIẾT KẾ VÀ IN ẤN TẤN PHÁT",
    greeting: "CÔNG TY THIẾT KẾ VÀ IN ẤN TẤN PHÁT",
    defaultTable: "KM",
  },
  {
    id: "anh-phuoc",
    label: "13. Anh Phước (Băng keo)",
    coverTitle: "Anh Phước",
    greeting: "Anh Phước",
    defaultTable: "KM",
  },
];

export function findGuestById(id) {
  return GUEST_LIST.find((g) => g.id === id) || null;
}
