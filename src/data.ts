export interface Location {
  id: string;
  voters: string;
  place: string;
  count: string;
}

export interface Unit {
  unit: string;
  areas: string;
  locations: Location[];
}

export const votingData: Unit[] = [
  {
    unit: "ĐƠN VỊ BẦU CỬ SỐ 1",
    areas: "Khóm Hòa Khánh, Hòa An, Kiến An",
    locations: [
      { id: "Tổ 1", voters: "Cử tri Khóm Hòa Khánh (Tổ NDTQ 1-3, 5-14)", place: "Trường MN Hoa Sen", count: "2.722 cử tri" },
      { id: "Tổ 2", voters: "Cử tri Khóm Hòa Khánh (Tổ NDTQ 4, 15-25)", place: "Đội quản lý trật tự đô thị cũ", count: "2.123 cử tri" },
      { id: "Tổ 3", voters: "Toàn bộ cử tri Khóm Hòa An", place: "Trụ sở Khóm Hòa An", count: "1.274 cử tri" },
      { id: "Tổ 4", voters: "Toàn bộ cử tri Khóm Kiến An", place: "Tổ quản lý Chợ", count: "1.990 cử tri" }
    ]
  },
  {
    unit: "BAN BẦU CỬ SỐ 2",
    areas: "Khóm Phú Mỹ, Vĩnh Hòa",
    locations: [
      { id: "Tổ 5", voters: "Cử tri Khóm Phú Mỹ (Tổ NDTQ 1-17)", place: "Trường TH Phú Mỹ", count: "3.018 cử tri" },
      { id: "Tổ 6", voters: "Cử tri Khóm Phú Mỹ (Tổ NDTQ 18-30)", place: "Trường THCS Võ Thị Sáu", count: "2.218 cử tri" },
      { id: "Tổ 7", voters: "Cử tri Khóm Vĩnh Hòa", place: "Trụ sở Khóm Vĩnh Hòa", count: "2.197 cử tri" }
    ]
  },
  {
    unit: "BAN BẦU CỬ SỐ 3",
    areas: "Khóm Vĩnh Phước, Cái Sơn",
    locations: [
      { id: "Tổ 8", voters: "Một phần cử tri Khóm Vĩnh Phước", place: "Trụ sở UBND Phường 1 cũ", count: "2.237 cử tri" },
      { id: "Tổ 9", voters: "Một phần cử tri Khóm Vĩnh Phước", place: "Trường tiểu học Vĩnh Phước", count: "2.613 cử tri" },
      { id: "Tổ 10", voters: "Cử tri Khóm Cái Sơn (Tổ NDTQ 1-13)", place: "Trung tâm giáo dục thường xuyên", count: "2.205 cử tri" }
    ]
  },
  {
    unit: "BAN BẦU CỬ SỐ 4",
    areas: "Khóm Cầu Đinh, Tân Bình, Tân An",
    locations: [
      { id: "Tổ 11", voters: "Toàn bộ cử tri Khóm Cầu Đinh", place: "Trụ sở Khóm Cầu Đinh", count: "2.227 cử tri" },
      { id: "Tổ 12", voters: "Cử tri Khóm Tân Bình (Tổ NDTQ 2-13)", place: "Trụ sở Khóm Tân Bình", count: "2.714 cử tri" },
      { id: "Tổ 13", voters: "Cử tri Khóm Tân Bình (Tổ NDTQ 1, 14-19)", place: "Chùa Linh Quang hoặc nhà Ông 6 Chất", count: "1.452 cử tri" },
      { id: "Tổ 14", voters: "Toàn bộ cử tri Khóm Tân An", place: "Khóm Tân An", count: "2.009 cử tri" }
    ]
  },
  {
    unit: "ĐƠN VỊ BẦU CỬ SỐ 5",
    areas: "Khóm Tân Hòa, Tân Thuận, Sa Giang",
    locations: [
      { id: "Tổ 15", voters: "Toàn bộ cử tri Khóm Tân Hòa", place: "Trụ sở Khóm Tân Hòa", count: "2.998 cử tri" },
      { id: "Tổ 16", voters: "Toàn bộ cử tri Khóm Tân Thuận", place: "Khóm Tân Thuận", count: "1.742 cử tri" },
      { id: "Tổ 17", voters: "Cử tri Khóm Sa Giang (Tổ NDTQ 1-10)", place: "Trạm Y tế phường Sa Đéc, TYT P1 cũ", count: "1.506 cử tri" },
      { id: "Tổ 18", voters: "Cử tri Khóm Sa Giang (Tổ NDTQ 11-27)", place: "Trụ sở Khóm Sa Giang", count: "2.507 cử tri" }
    ]
  },
  {
    unit: "ĐƠN VỊ BẦU CỬ SỐ 6",
    areas: "Khóm Tân Lợi, Tân Thành, Tân Lập, Tân Huế",
    locations: [
      { id: "Tổ 19", voters: "Toàn bộ cử tri Khóm Tân Lợi", place: "Trụ sở Khóm Tân Lợi", count: "905 cử tri" },
      { id: "Tổ 20", voters: "Toàn bộ cử tri Khóm Tân Thành", place: "Trụ sở UBND xã Tân Quy Tây cũ", count: "2.067 cử tri" },
      { id: "Tổ 21", voters: "Toàn bộ cử tri Khóm Tân Lập", place: "Trụ sở Khóm Tân Lập", count: "1.544 cử tri" },
      { id: "Tổ 22", voters: "Toàn bộ cử tri Khóm Tân Huế", place: "Khóm Tân Huế", count: "2.423 cử tri" }
    ]
  },
  {
    unit: "BAN BẦU CỬ SỐ 7",
    areas: "Khóm Tân Hưng, Cái Đôi, Tân Qui, Tân Long",
    locations: [
      { id: "Tổ 23", voters: "Cử tri Khóm Tân Hưng", place: "Trụ sở Khóm Tân Hưng", count: "1.613 cử tri" },
      { id: "Tổ 24", voters: "Toàn bộ cử tri Khóm Cái Đôi", place: "Trụ sở UBND P4 cũ", count: "2.583 cử tri" },
      { id: "Tổ 25", voters: "Toàn bộ cử tri Khóm Tân Qui", place: "Trụ sở Khóm Tân Qui", count: "2.644 cử tri" },
      { id: "Tổ 26", voters: "Toàn bộ cử tri Khóm Tân Long", place: "Trụ sở UBND phường 3 cũ", count: "2.016 cử tri" }
    ]
  },
  {
    unit: "BAN BẦU CỬ SỐ 8",
    areas: "Khóm Tân Mỹ, Sa Nhiên, Tân Hiệp, Vườn Hồng",
    locations: [
      { id: "Tổ 27", voters: "Toàn bộ cử tri Khóm Tân Mỹ", place: "Trụ sở Khóm Tân Mỹ", count: "1.976 cử tri" },
      { id: "Tổ 28", voters: "Cử tri Khóm Sa Nhiên", place: "Trụ sở Khóm Sa Nhiên", count: "1.889 cử tri" },
      { id: "Tổ 29", voters: "Toàn bộ cử tri Khóm Tân Hiệp", place: "Trụ sở Khóm Tân Hiệp", count: "1.105 cử tri" },
      { id: "Tổ 30", voters: "Toàn bộ cử tri Khóm Vườn Hồng", place: "Trụ sở Khóm Vườn Hồng", count: "3.315 cử tri" }
    ]
  },
  {
    unit: "BAN BẦU CỬ SỐ 9",
    areas: "Khóm Khánh Hòa, Đông Quới, Khánh Nhơn",
    locations: [
      { id: "Tổ 31", voters: "Toàn bộ cử tri Khóm Khánh Hòa", place: "Trụ sở Khóm Khánh Hòa", count: "2.825 cử tri" },
      { id: "Tổ 32", voters: "Toàn bộ cử tri Khóm Đông Quới", place: "Trụ sở Khóm Đông Quới", count: "1.759 cử tri" },
      { id: "Tổ 33", voters: "Toàn bộ cử tri Khóm Khánh Nhơn", place: "Trụ sở Khóm Khánh Nhơn", count: "2.999 cử tri" }
    ]
  },
  {
    unit: "ĐƠN VỊ BẦU CỬ SỐ 10",
    areas: "Khóm Đông Huề, Khánh Nghĩa, Đông Khánh, Đông Giang",
    locations: [
      { id: "Tổ 34", voters: "Toàn bộ cử tri Khóm Đông Huề", place: "Trụ sở Khóm Đông Huề", count: "2.060 cử tri" },
      { id: "Tổ 35", voters: "Toàn bộ cử tri Khóm Khánh Nghĩa", place: "Đình Tân Khánh", count: "3.372 cử tri" },
      { id: "Tổ 36", voters: "Toàn bộ cử tri Khóm Đông Khánh", place: "Trụ sở Khóm Đông Khánh", count: "2.546 cử tri" },
      { id: "Tổ 37", voters: "Toàn bộ cử tri Khóm Đông Giang", place: "Trụ sở Khóm Đông Giang", count: "930 cử tri" }
    ]
  }
];
