/**
 * DỮ LIỆU TRUNG TÂM CHO WEBSITE HỌC TẬP HÓA HỌC
 * -------------------------------------------------
 * - Section 1: Bảng tuần hoàn 4 chu kì đầu (Z = 1 đến Z = 36)
 *   + Nguyên tố có hasProfile: true sẽ mở được hồ sơ 5 khu vực khi nhấn vào.
 *   + Nguyên tố chưa có hồ sơ (hasProfile: false) hiển thị đúng vị trí trên bảng và tạm để im.
 * - Section 2: 6 Portfolio nguyên tố trống với đúng 10 tiêu đề yêu cầu.
 */

window.ChemLabData = (function () {
  const CATEGORIES = [
    { id: "all", label: "Tất cả nguyên tố" },
    { id: "has-profile", label: "Đã có profile khám phá" },
    { id: "phi-kim", label: "Phi kim" },
    { id: "khi-hiem", label: "Khí hiếm" },
    { id: "a-kim", label: "Á kim" },
    { id: "kim-loai", label: "Kim loại" }
  ];

  // Cấu hình 36 nguyên tố thuộc 4 chu kì đầu tiên của Bảng tuần hoàn
  const BASE_PERIODIC_4 = [
    // Chu kì 1
    { z: 1, symbol: "H", name: "Hydrogen", period: 1, col: 1, group: "IA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 2, symbol: "He", name: "Helium", period: 1, col: 18, group: "VIIIA", type: "khi-hiem", categoryLabel: "Khí hiếm" },

    // Chu kì 2
    { z: 3, symbol: "Li", name: "Lithium", period: 2, col: 1, group: "IA", type: "kim-loai", categoryLabel: "Kim loại kiềm" },
    { z: 4, symbol: "Be", name: "Beryllium", period: 2, col: 2, group: "IIA", type: "kim-loai", categoryLabel: "Kim loại kiềm thổ" },
    { z: 5, symbol: "B", name: "Boron", period: 2, col: 13, group: "IIIA", type: "a-kim", categoryLabel: "Á kim" },
    { z: 6, symbol: "C", name: "Carbon", period: 2, col: 14, group: "IVA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 7, symbol: "N", name: "Nitrogen", period: 2, col: 15, group: "VA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 8, symbol: "O", name: "Oxygen", period: 2, col: 16, group: "VIA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 9, symbol: "F", name: "Fluorine", period: 2, col: 17, group: "VIIA", type: "phi-kim", categoryLabel: "Phi kim (Halogen)" },
    { z: 10, symbol: "Ne", name: "Neon", period: 2, col: 18, group: "VIIIA", type: "khi-hiem", categoryLabel: "Khí hiếm" },

    // Chu kì 3
    { z: 11, symbol: "Na", name: "Sodium", period: 3, col: 1, group: "IA", type: "kim-loai", categoryLabel: "Kim loại kiềm" },
    { z: 12, symbol: "Mg", name: "Magnesium", period: 3, col: 2, group: "IIA", type: "kim-loai", categoryLabel: "Kim loại kiềm thổ" },
    { z: 13, symbol: "Al", name: "Aluminium", period: 3, col: 13, group: "IIIA", type: "kim-loai", categoryLabel: "Kim loại" },
    { z: 14, symbol: "Si", name: "Silicon", period: 3, col: 14, group: "IVA", type: "a-kim", categoryLabel: "Á kim" },
    { z: 15, symbol: "P", name: "Phosphorus", period: 3, col: 15, group: "VA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 16, symbol: "S", name: "Sulfur", period: 3, col: 16, group: "VIA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 17, symbol: "Cl", name: "Chlorine", period: 3, col: 17, group: "VIIA", type: "phi-kim", categoryLabel: "Phi kim (Halogen)" },
    { z: 18, symbol: "Ar", name: "Argon", period: 3, col: 18, group: "VIIIA", type: "khi-hiem", categoryLabel: "Khí hiếm" },

    // Chu kì 4
    { z: 19, symbol: "K", name: "Potassium", period: 4, col: 1, group: "IA", type: "kim-loai", categoryLabel: "Kim loại kiềm" },
    { z: 20, symbol: "Ca", name: "Calcium", period: 4, col: 2, group: "IIA", type: "kim-loai", categoryLabel: "Kim loại kiềm thổ" },
    { z: 21, symbol: "Sc", name: "Scandium", period: 4, col: 3, group: "IIIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 22, symbol: "Ti", name: "Titanium", period: 4, col: 4, group: "IVB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 23, symbol: "V", name: "Vanadium", period: 4, col: 5, group: "VB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 24, symbol: "Cr", name: "Chromium", period: 4, col: 6, group: "VIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 25, symbol: "Mn", name: "Manganese", period: 4, col: 7, group: "VIIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 26, symbol: "Fe", name: "Iron", period: 4, col: 8, group: "VIIIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 27, symbol: "Co", name: "Cobalt", period: 4, col: 9, group: "VIIIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 28, symbol: "Ni", name: "Nickel", period: 4, col: 10, group: "VIIIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 29, symbol: "Cu", name: "Copper", period: 4, col: 11, group: "IB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 30, symbol: "Zn", name: "Zinc", period: 4, col: 12, group: "IIB", type: "kim-loai", categoryLabel: "Kim loại chuyển tiếp" },
    { z: 31, symbol: "Ga", name: "Gallium", period: 4, col: 13, group: "IIIA", type: "kim-loai", categoryLabel: "Kim loại" },
    { z: 32, symbol: "Ge", name: "Germanium", period: 4, col: 14, group: "IVA", type: "a-kim", categoryLabel: "Á kim" },
    { z: 33, symbol: "As", name: "Arsenic", period: 4, col: 15, group: "VA", type: "a-kim", categoryLabel: "Á kim" },
    { z: 34, symbol: "Se", name: "Selenium", period: 4, col: 16, group: "VIA", type: "phi-kim", categoryLabel: "Phi kim" },
    { z: 35, symbol: "Br", name: "Bromine", period: 4, col: 17, group: "VIIA", type: "phi-kim", categoryLabel: "Phi kim (Halogen)" },
    { z: 36, symbol: "Kr", name: "Krypton", period: 4, col: 18, group: "VIIIA", type: "khi-hiem", categoryLabel: "Khí hiếm" }
  ];

  // Hồ sơ chi tiết 5 khu vực cho các nguyên tố đã có dữ liệu
  const PROFILES_BY_Z = {
    1: {
      atomicMassLabel: "M ≈ 1 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố hóa học Hydrogen (Hydro) — nguyên tố đầu tiên và nhẹ nhất trong bảng tuần hoàn.",
        role: "Là thành phần cấu tạo nên nước (H₂O), các hợp chất hữu cơ và đóng vai trò nguồn năng lượng sạch tiềm năng.",
        characteristics: "Phi kim, chất khí không màu, không mùi, không vị, nhẹ nhất trong các chất khí (Z = 1)."
      },
      gallery: [
        {
          imageUrl: "assets/elements/hydrogen/app-1-fuel-cell-car.jpg",
          title: "Ô tô chạy pin nhiên liệu Hydrogen",
          caption: "Hydrogen được sử dụng trong pin nhiên liệu để tạo ra điện, phục vụ ô tô chạy bằng hydrogen."
        },
        {
          imageUrl: "assets/elements/hydrogen/app-2-ammonia-plant.jpg",
          title: "Sản xuất Ammonia (NH₃) & Phân đạm",
          caption: "Hydrogen là nguyên liệu để sản xuất ammonia (NH₃), từ đó sản xuất nhiều loại phân đạm."
        },
        {
          imageUrl: "assets/elements/hydrogen/app-3-rocket.jpg",
          title: "Nhiên liệu động cơ tên lửa",
          caption: "Hydrogen lỏng được sử dụng làm nhiên liệu cho một số động cơ tên lửa."
        }
      ],
      atomModel: {
        protons: 1,
        neutrons: 0,
        shells: [1],
        note: "Nguyên tử Hydrogen (Z = 1) gồm 1 proton trong hạt nhân và 1 electron chuyển động ở lớp K (1s¹)."
      },
      experiment: {
        title: "Điều chế Hydrogen từ kẽm và acid clohidric",
        tools: [
          "Kẽm viên (Zn)",
          "Dung dịch acid clohidric (HCl)",
          "Ống nghiệm, ống dẫn khí, giá đỡ thí nghiệm"
        ],
        phenomenon: "Viên kẽm tan dần trong dung dịch HCl và có bọt khí không màu (H₂) thoát ra mạnh trên bề mặt.",
        explanation: "Kẽm tác dụng với acid clohidric tạo thành muối kẽm clorua và giải phóng khí hydrogen: Zn + 2HCl → ZnCl₂ + H₂↑.",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Khí H₂ rất dễ cháy nổ khi trộn với oxygen trong không khí; cần tránh xa nguồn lửa trần, đeo kính bảo hộ và găng tay khi thao tác với dung dịch HCl."
      },
      quiz: [
        {
          id: "q-1-1",
          question: "Hydrogen có số hiệu nguyên tử là bao nhiêu?",
          options: ["2", "1", "8", "6"],
          correctIndex: 1,
          explanation: "Chính xác! Hydrogen (H) đứng ở ô số 1 trong bảng tuần hoàn nên có số hiệu nguyên tử Z = 1."
        }
      ]
    },

    6: {
      atomicMassLabel: "M ≈ 12 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Carbon (C) — nguyên tố tạo nên bộ khung của mọi hợp chất hữu cơ và có nhiều dạng thù hình đặc biệt.",
        role: "Là nguyên tố cốt lõi cấu tạo nên cơ thể sống (protein, lipid, carbohydrate, DNA) và nhiên liệu hóa thạch.",
        characteristics: "Phi kim (Z = 6), tồn tại ở nhiều dạng thù hình khác nhau như kim cương (siêu cứng), than chì (mềm, dẫn điện) và than vô định hình."
      },
      gallery: [
        {
          imageUrl: "assets/elements/carbon/app-1-graphite.jpg",
          title: "Than chì (Graphite) làm ruột bút chì",
          caption: "Than chì (graphite), một dạng thù hình của Carbon, được sử dụng làm ruột bút chì."
        },
        {
          imageUrl: "assets/elements/carbon/app-2-diamond.jpg",
          title: "Kim cương chế tác trang sức",
          caption: "Kim cương là dạng thù hình của Carbon, có độ cứng rất cao và được sử dụng để chế tác trang sức."
        },
        {
          imageUrl: "assets/elements/carbon/app-3-activated-carbon.jpg",
          title: "Than hoạt tính lọc chất ô nhiễm",
          caption: "Than hoạt tính có khả năng hấp phụ nhiều chất ô nhiễm, được dùng trong các hệ thống lọc."
        }
      ],
      atomModel: {
        protons: 6,
        neutrons: 6,
        shells: [2, 4],
        note: "Nguyên tử Carbon (Z = 6) có 6 proton, 6 neutron trong hạt nhân và 6 electron phân bố trên 2 lớp (2 ở lớp K, 4 ở lớp L; cấu hình 1s²2s²2p²)."
      },
      experiment: {
        title: "Thí nghiệm Carbon cháy trong Oxygen",
        tools: [
          "Mẫu than gỗ (Carbon)",
          "Bình chứa khí Oxygen (O₂)",
          "Muỗng sắt đốt hóa chất, đèn cồn"
        ],
        phenomenon: "Than gỗ được nung đỏ khi đưa vào bình chứa khí Oxygen sẽ bùng cháy sáng chói, tỏa nhiều nhiệt.",
        explanation: "Carbon tác dụng với khí Oxygen ở nhiệt độ cao tạo thành khí carbon dioxide: C + O₂ → CO₂ (t°).",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Phản ứng cháy trong Oxygen tỏa nhiệt rất mạnh; cần kẹp muỗng sắt chắc chắn, đeo kính bảo hộ, giữ khoảng cách an toàn và đảm bảo thông gió tốt."
      },
      quiz: [
        {
          id: "q-6-1",
          question: "Dạng thù hình nào của Carbon được sử dụng làm ruột bút chì?",
          options: ["Kim cương", "Than chì", "Graphene", "Carbon dioxide"],
          correctIndex: 1,
          explanation: "Chính xác! Than chì (graphite) có cấu trúc lớp dễ trượt lên nhau nên mềm, để lại vết đen trên giấy và được dùng làm ruột bút chì."
        }
      ]
    },

    7: {
      atomicMassLabel: "M ≈ 14 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Nitrogen (Nitơ, N) — phi kim chiếm khoảng 78% thể tích khí quyển Trái Đất, khá trơ ở điều kiện thường nhờ liên kết ba bền vững.",
        role: "Là nguyên liệu chính để tổng hợp ammonia (NH₃) sản xuất phân đạm, bảo quản thực phẩm và làm lạnh sâu bằng nitrogen lỏng (-196°C).",
        characteristics: "Phi kim (Z = 7, nhóm VA, chu kì 2), phân tử N₂ không màu, không mùi, ít tan trong nước và rất bền ở nhiệt độ thường."
      },
      gallery: [
        {
          imageUrl: "assets/elements/nitrogen/Ứng dụng.webp",
          title: "Tổng hợp ammonia & phân đạm",
          caption: "Nitrogen là nguyên liệu chính để tổng hợp ammonia (NH₃), từ đó sản xuất phân đạm phục vụ nông nghiệp."
        },
        {
          imageUrl: "assets/elements/nitrogen/Ứng dụng.jpg",
          title: "Bảo quản thực phẩm",
          caption: "Khí nitrogen trơ về mặt hóa học nên được bơm vào bao bì thực phẩm để bảo quản, ngăn ngừa quá trình oxy hóa."
        },
        {
          imageUrl: "assets/elements/nitrogen/Ứng dụng (1).jpg",
          title: "Làm lạnh sâu & công nghiệp",
          caption: "Nitrogen lỏng có nhiệt độ rất thấp (-196°C), dùng để bảo quản mẫu sinh học, tế bào, đông lạnh thực phẩm nhanh và ứng dụng làm khí bảo vệ trong công nghiệp."
        }
      ],
      atomModel: {
        protons: 7,
        neutrons: 7,
        shells: [2, 5],
        note: "Nguyên tử Nitrogen (Z = 7) có 7 proton, 7 neutron trong hạt nhân và 7 electron phân bố trên 2 lớp (2 ở lớp K, 5 ở lớp L; cấu hình 1s²2s²2p³)."
      },
      experiment: {
        title: "Thí nghiệm với Nitrogen (N₂)",
        tools: [
          "Khí Nitrogen / Nitrogen lỏng (-196°C)",
          "Bình chứa chuyên dụng, mẫu vật thí nghiệm",
          "Găng tay cách nhiệt, kính bảo hộ"
        ],
        phenomenon: "Nitrogen lỏng sôi ở -196°C tạo khói trắng lạnh giá khi tiếp xúc không khí ẩm và làm đông cứng tức thì các mẫu vật khi nhúng vào.",
        explanation: "Do lực tương tác giữa các phân tử N₂ rất yếu nên nitrogen hóa lỏng ở nhiệt độ cực thấp (-196°C), thích hợp cho các thí nghiệm làm lạnh sâu và tạo môi trường khí trơ.",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Nitrogen lỏng có nhiệt độ cực thấp (-196°C) có thể gây bỏng lạnh nghiêm trọng; luôn đeo găng tay cách nhiệt, kính bảo hộ và sử dụng ở nơi thông thoáng."
      },
      quiz: [
        {
          id: "q-7-1",
          question: "Nitrogen có số hiệu nguyên tử là bao nhiêu?",
          options: ["6", "7", "8", "14"],
          correctIndex: 1,
          explanation: "Chính xác! Nitrogen (Nitơ, N) có số hiệu nguyên tử Z = 7 (nằm ở ô số 7, chu kì 2, nhóm VA)."
        }
      ]
    },

    8: {
      atomicMassLabel: "M ≈ 16 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video khám phá nguyên tố Oxygen (O) — nguyên tố thiết yếu duy trì sự sống và các quá trình oxy hóa trong tự nhiên.",
        role: "Duy trì sự hô hấp của con người, sinh vật và hỗ trợ quá trình đốt cháy, luyện kim.",
        characteristics: "Phi kim hoạt động mạnh, ở điều kiện thường là chất khí (O₂) không màu, không mùi, chiếm khoảng 21% thể tích không khí."
      },
      gallery: [
        {
          imageUrl: "assets/elements/oxygen/app-1-medical-oxygen.jpg",
          title: "Hỗ trợ hô hấp trong y tế",
          caption: "Oxygen được sử dụng trong bình oxy và thiết bị hỗ trợ hô hấp cho bệnh nhân."
        },
        {
          imageUrl: "assets/elements/oxygen/app-2-diving.jpg",
          title: "Khí thở cho thợ lặn dưới nước",
          caption: "Oxygen trong hỗn hợp khí thở giúp thợ lặn hô hấp dưới nước."
        },
        {
          imageUrl: "assets/elements/oxygen/app-3-steelmaking.jpg",
          title: "Ứng dụng trong luyện thép",
          caption: "Oxygen được dùng trong quá trình luyện thép để hỗ trợ các phản ứng oxy hóa và loại bỏ tạp chất."
        }
      ],
      atomModel: {
        protons: 8,
        neutrons: 8,
        shells: [2, 6],
        note: "Nguyên tử Oxygen (Z = 8) có 8 proton, 8 neutron trong hạt nhân và 8 electron phân bố trên 2 lớp (2 ở lớp K, 6 ở lớp L; cấu hình 1s²2s²2p⁴)."
      },
      experiment: {
        title: "Thí nghiệm điều chế Oxygen",
        tools: [
          "Hóa chất giàu oxygen dễ bị phân hủy (như KMnO₄ hoặc KClO₃ / H₂O₂)",
          "Ống nghiệm, ống dẫn khí, đèn cồn, giá đỡ thí nghiệm",
          "Bình thu khí, chậu nước hoặc que đóm còn tàn đỏ để thử khí"
        ],
        phenomenon: "Khi đun nóng hóa chất (hoặc cho xúc tác vào dung dịch H₂O₂), thấy có bọt khí không màu thoát ra; đưa que đóm còn tàn đỏ vào miệng ống thu khí thấy que đóm bùng cháy.",
        explanation: "Phản ứng nhiệt phân giải phóng khí Oxygen (ví dụ: 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑ ở t°). Khí O₂ nặng hơn không khí một chút, ít tan trong nước và duy trì sự cháy mạnh.",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Đặt ống nghiệm hơi chúc miệng xuống khi đun chất rắn; rút ống dẫn khí ra khỏi chậu nước trước khi tắt đèn cồn để tránh nước tràn ngược làm vỡ ống nghiệm."
      },
      quiz: [
        {
          id: "q-8-1",
          question: "Oxygen chiếm khoảng bao nhiêu phần trăm thể tích không khí?",
          options: ["78%", "50%", "21%", "1%"],
          correctIndex: 2,
          explanation: "Chính xác! Trong khí quyển Trái Đất, khí Oxygen (O₂) chiếm khoảng 21% thể tích không khí (còn Nitrogen chiếm khoảng 78%)."
        }
      ]
    },

    9: {
      atomicMassLabel: "M ≈ 19 amu",
      video: {
        url: "https://drive.google.com/file/d/1tHhk882IJYGM6iMEvrPe7ioATU6jh5DN/preview",
        duration: "Video giới thiệu • Nguồn: Lig Education",
        summary: "Video giới thiệu nguyên tố Fluorine (Flo, F) — phi kim hoạt động hóa học mạnh nhất trong bảng tuần hoàn, thuộc nhóm Halogen (Nguồn: Lig Education).",
        role: "Hợp chất của Flo được ứng dụng rộng rãi trong kem đánh răng bảo vệ men răng, pin lithium-ion và công nghiệp bán dẫn.",
        characteristics: "Phi kim (Z = 9, nhóm VIIA, chu kì 2), ở điều kiện thường là khí màu vàng lục nhạt, độc, có tính oxi hóa cực mạnh."
      },
      gallery: [
        {
          imageUrl: "assets/elements/fluorine/app-1-toothpaste.jpg",
          title: "Sản xuất kem đánh răng",
          caption: "Các hợp chất fluoride giúp bảo vệ men răng và ngăn ngừa sâu răng."
        },
        {
          imageUrl: "assets/elements/fluorine/app-2-battery.jpg",
          title: "Sản xuất pin",
          caption: "Một số hợp chất chứa Flo được sử dụng trong pin lithium-ion."
        },
        {
          imageUrl: "assets/elements/fluorine/app-3-semiconductor.jpg",
          title: "Công nghiệp điện tử",
          caption: "Một số hợp chất của Flo được sử dụng trong quá trình sản xuất và xử lý linh kiện bán dẫn."
        }
      ],
      atomModel: {
        protons: 9,
        neutrons: 10,
        shells: [2, 7],
        note: "Nguyên tử Fluorine (Z = 9) có 9 proton, 10 neutron trong hạt nhân và 9 electron phân bố trên 2 lớp (2 ở lớp K, 7 ở lớp L; cấu hình 1s²2s²2p⁵)."
      },
      experiment: {
        title: "Thí nghiệm phản ứng của khí Fluorine (Nguồn: Royal Society of Chemistry)",
        tools: [
          "Khí Fluorine (F₂) tinh khiết trong bình chuyên dụng",
          "Vật liệu phản ứng (kim loại, phi kim hoặc bông sắt/nhựa)",
          "Hệ thống tủ hút an toàn phòng thí nghiệm"
        ],
        phenomenon: "Khí Fluorine phản ứng cực kỳ mãnh liệt với hầu hết các chất ngay ở nhiệt độ thường, tạo ngọn lửa sáng và giải phóng nhiệt lượng lớn (Nguồn: Royal Society of Chemistry).",
        explanation: "Fluorine là phi kim có độ âm điện lớn nhất và tính oxi hóa mạnh nhất, dễ dàng nhận 1 electron để đạt cấu hình bền vững của khí hiếm Neon.",
        videoUrl: "https://drive.google.com/file/d/1HnAHzjYqx-8K5XWIP1k1q4vrl3SRoHuA/preview",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Khí Fluorine (F₂) cực độc, ăn mòn mạnh và phản ứng gây cháy nổ tức thì với nhiều vật liệu; chỉ được thực hiện bởi chuyên gia trong hệ thống kín chuyên dụng."
      },
      quiz: [
        {
          id: "q-9-1",
          question: "Vì sao các hợp chất chứa Flo thường được sử dụng trong kem đánh răng?",
          options: [
            "Giúp răng trắng lên ngay lập tức",
            "Giúp bảo vệ men răng và ngăn ngừa sâu răng",
            "Giúp tiêu diệt tất cả vi khuẩn trong miệng",
            "Giúp răng phát triển nhanh hơn"
          ],
          correctIndex: 1,
          explanation: "Chính xác! Các hợp chất fluoride giúp tái khoáng hóa và bảo vệ men răng, từ đó ngăn ngừa sâu răng hiệu quả."
        }
      ]
    },

    10: {
      atomicMassLabel: "M ≈ 20 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Giới thiệu nguyên tố Neon (Ne, Z = 10) — khí hiếm (phi kim) không màu, không mùi, rất trơ về mặt hóa học và phát ra ánh sáng đỏ cam rực rỡ khi có dòng điện chạy qua.",
        role: "Được sử dụng phổ biến trong ống đèn quảng cáo, đèn báo hiệu điện áp cao, thiết bị chống sét, laser khí helium-neon và làm chất làm lạnh nhiệt độ cực thấp (cryogenic).",
        characteristics: "Khí hiếm / Phi kim (Z = 10, chu kì 2, nhóm VIIIA), có lớp vỏ electron ngoài cùng bão hòa (8 electron) nên rất bền vững và hầu như không tham gia phản ứng hóa học."
      },
      gallery: [
        {
          imageUrl: "assets/elements/neon/app-1-neon-sign.jpg",
          title: "Ống đèn quảng cáo Neon",
          caption: "Neon được sử dụng phổ biến trong các ống đèn quảng cáo phát ra ánh sáng màu đỏ cam rực rỡ khi có dòng điện chạy qua."
        },
        {
          imageUrl: "assets/elements/neon/app-2-he-ne-laser.jpg",
          title: "Laser khí Helium–Neon và đèn báo điện áp cao",
          caption: "Neon được dùng trong các đèn báo hiệu điện áp cao, thiết bị chống sét và một số loại laser khí (như laser helium-neon)."
        },
        {
          imageUrl: "assets/elements/neon/app-3-laser-beam.jpg",
          title: "Nghiên cứu quang học và làm lạnh cryogenic",
          caption: "Bên cạnh laser khí phục vụ đo lường và nghiên cứu, Neon lỏng còn được dùng làm chất làm lạnh nhiệt độ cực thấp (cryogenic) trong các ứng dụng chuyên biệt."
        }
      ],
      atomModel: {
        protons: 10,
        neutrons: 10,
        shells: [2, 8],
        note: "Nguyên tử Neon (Z = 10) có 10 proton, 10 neutron trong hạt nhân và 10 electron phân bố trên 2 lớp (2 ở lớp K, 8 ở lớp L; cấu hình 1s²2s²2p⁶)."
      },
      experiment: {
        title: "Phóng điện qua ống chứa khí Neon (đèn phóng điện / laser khí)",
        tools: [
          "Ống thủy tinh kín chứa khí Neon (Ne) áp suất thấp",
          "Nguồn điện cao áp một chiều hoặc xoay chiều",
          "Điện cực và dây dẫn cách điện an toàn"
        ],
        phenomenon: "Khi đặt điện áp cao vào hai đầu ống chứa khí Neon, khí trong ống phát sáng màu đỏ cam rực rỡ.",
        explanation: "Dòng điện kích thích các nguyên tử Neon chuyển lên trạng thái năng lượng cao; khi trở về trạng thái cơ bản, chúng bức xạ photon có bước sóng thuộc vùng ánh sáng đỏ cam đặc trưng.",
        mediaUrl: "",
        safetyLevel: "Lưu ý an toàn điện cao áp",
        safetyWarning: "Thí nghiệm sử dụng nguồn điện áp cao và ống thủy tinh kín; cần kiểm tra cách điện kỹ lưỡng, không chạm vào điện cực khi đang cấp nguồn."
      },
      quiz: [
        {
          id: "q-10-1",
          question: "Neon có số hiệu nguyên tử là bao nhiêu?",
          options: [
            "8",
            "10",
            "18",
            "20"
          ],
          correctIndex: 1,
          explanation: "Chính xác! Neon (Ne) là khí hiếm ở ô số 10 trong bảng tuần hoàn, có số hiệu nguyên tử Z = 10."
        }
      ]
    },

    11: {
      atomicMassLabel: "M ≈ 23 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Sodium (Natri, Na) — kim loại kiềm mềm, màu trắng bạc và có hoạt tính hóa học rất mạnh.",
        role: "Hợp chất của Sodium (như NaCl, NaOH) đóng vai trò thiết yếu trong đời sống, thực phẩm, sản xuất hóa chất và chiếu sáng.",
        characteristics: "Kim loại kiềm (Z = 11, nhóm IA), mềm đến mức có thể cắt bằng dao, nhẹ hơn nước, phản ứng mãnh liệt với nước và oxygen."
      },
      gallery: [
        {
          imageUrl: "assets/elements/sodium/app-1-nacl-salt.jpg",
          title: "Muối ăn (Sodium chloride, NaCl)",
          caption: "Hợp chất Sodium chloride (NaCl) được sử dụng phổ biến làm gia vị và bảo quản thực phẩm."
        },
        {
          imageUrl: "assets/elements/sodium/app-2-sodium-lamp.jpg",
          title: "Đèn hơi Sodium chiếu sáng",
          caption: "Hơi Sodium được sử dụng trong một số loại đèn chiếu sáng, tạo ra ánh sáng vàng đặc trưng."
        },
        {
          imageUrl: "assets/elements/sodium/app-3-soap-naoh.jpg",
          title: "Sản xuất xà phòng từ NaOH",
          caption: "Các hợp chất Sodium như NaOH được sử dụng trong quá trình sản xuất xà phòng."
        }
      ],
      atomModel: {
        protons: 11,
        neutrons: 12,
        shells: [2, 8, 1],
        note: "Nguyên tử Sodium (Z = 11) có 11 proton, 12 neutron trong hạt nhân và 11 electron phân bố trên 3 lớp (2 ở lớp K, 8 ở lớp L, 1 ở lớp M; cấu hình 1s²2s²2p⁶3s¹)."
      },
      experiment: {
        title: "Thí nghiệm Natri tác dụng với nước",
        tools: [
          "Mẩu kim loại Sodium (Na) nhỏ",
          "Cốc thủy tinh chứa nước cất (có thể nhỏ thêm vài giọt phenolphthalein)",
          "Kẹp gắp hóa chất, giấy thấm dầu"
        ],
        phenomenon: "Mẩu Natri nóng chảy thành giọt tròn màu trắng bạc, chạy nhanh trên mặt nước, sủi bọt khí không màu (H₂) mạnh và làm dung dịch chuyển sang màu hồng (nếu có phenolphthalein).",
        explanation: "Natri phản ứng mãnh liệt với nước tạo thành dung dịch kiềm sodium hydroxide (NaOH) và giải phóng khí hydrogen: 2Na + 2H₂O → 2NaOH + H₂↑.",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Phản ứng tỏa nhiệt lớn có thể làm bén cháy khí H₂ gây nổ nhỏ và bắn dung dịch kiềm NaOH ăn mòn; chỉ dùng mẩu Na rất nhỏ (bằng hạt đậu xanh), thấm khô dầu bảo quản, đeo kính bảo hộ và đứng giữ khoảng cách an toàn."
      },
      quiz: [
        {
          id: "q-11-1",
          question: "Sodium thuộc nhóm kim loại nào trong bảng tuần hoàn?",
          options: ["Kim loại kiềm", "Kim loại chuyển tiếp", "Kim loại kiềm thổ", "Á kim"],
          correctIndex: 0,
          explanation: "Chính xác! Sodium (Na, Z = 11) nằm ở nhóm IA (có 1 electron lớp ngoài cùng) nên thuộc nhóm kim loại kiềm."
        }
      ]
    },

    12: {
      atomicMassLabel: "M ≈ 24 amu",
      video: {
        url: "https://drive.google.com/file/d/1APNpXkSqXAmsPf9DlC-T30IJohhyyr95/preview",
        duration: "Video giới thiệu • Nguồn: Lig Education",
        summary: "Video giới thiệu nguyên tố Magnesium (Magie, Mg) — kim loại kiềm thổ nhẹ, màu trắng bạc, cháy sáng chói trong không khí (Nguồn: Lig Education).",
        role: "Đóng vai trò quan trọng trong chế tạo hợp kim nhẹ hàng không/ô tô, dinh dưỡng cơ thể và vật liệu chịu nhiệt (MgO).",
        characteristics: "Kim loại kiềm thổ (Z = 12, nhóm IIA, chu kì 3), nhẹ, màu trắng bạc, có tính khử mạnh."
      },
      gallery: [
        {
          imageUrl: "assets/elements/Magnesium/app-1-alloy.jpg",
          title: "Sản xuất hợp kim",
          caption: "Magie được dùng để chế tạo hợp kim nhẹ trong ô tô, máy bay và các thiết bị công nghiệp."
        },
        {
          imageUrl: "assets/elements/Magnesium/app-2-nutrition.jpg",
          title: "Trong dinh dưỡng",
          caption: "Magie là khoáng chất cần thiết cho hoạt động của cơ và hệ thần kinh, có trong nhiều loại thực phẩm."
        },
        {
          imageUrl: "assets/elements/Magnesium/app-3-refractory.jpg",
          title: "Sản xuất vật liệu chịu nhiệt",
          caption: "Magie oxit (MgO) được dùng để chế tạo gạch chịu lửa trong lò công nghiệp."
        }
      ],
      atomModel: {
        protons: 12,
        neutrons: 12,
        shells: [2, 8, 2],
        note: "Nguyên tử Magnesium (Z = 12) có 12 proton, 12 neutron trong hạt nhân và 12 electron phân bố trên 3 lớp (2, 8, 2; cấu hình 1s²2s²2p⁶3s²)."
      },
      experiment: {
        title: "Thí nghiệm đốt cháy hoặc phản ứng của Magie (Nguồn: Periodic Videos)",
        tools: [
          "Dải hoặc bột kim loại Magie (Mg)",
          "Đèn cồn / nguồn nhiệt và bình khí Oxygen hoặc môi trường không khí",
          "Kẹp gắp hóa chất, kính bảo hộ chống chói"
        ],
        phenomenon: "Magie cháy rất mạnh với ngọn lửa màu trắng sáng chói, tỏa nhiều nhiệt và tạo thành chất bột màu trắng là magnesium oxide (MgO) (Nguồn: Periodic Videos).",
        explanation: "Ở nhiệt độ cao, Magie tác dụng mạnh với Oxygen tạo thành oxide base là magnesium oxide: 2Mg + O₂ → 2MgO (t°).",
        videoUrl: "https://drive.google.com/file/d/1h4aHAZJBaDL7GA-rCkNjiSqbZ8dF9n85/preview",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Ngọn lửa Magie cháy phát ra ánh sáng trắng cực mạnh kèm tia UV có thể gây hại mắt; không nhìn trực tiếp vào ngọn lửa và cần đeo kính bảo hộ chuyên dụng."
      },
      quiz: [
        {
          id: "q-12-1",
          question: "Khi Magie phản ứng với khí oxi, sản phẩm tạo thành là chất nào?",
          options: [
            "Magie clorua (MgCl₂)",
            "Magie hiđroxit (Mg(OH)₂)",
            "Magie oxit (MgO)",
            "Magie sunfat (MgSO₄)"
          ],
          correctIndex: 2,
          explanation: "Chính xác! Khi đốt Magie (Mg) trong khí Oxygen (O₂), sản phẩm tạo thành là Magie oxit (MgO): 2Mg + O₂ → 2MgO."
        }
      ]
    },

    13: {
      atomicMassLabel: "M ≈ 27 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Aluminium (Nhôm, Al) — kim loại nhẹ, màu trắng bạc, dẫn điện và dẫn nhiệt tốt, bền trong không khí nhờ lớp màng oxide bảo vệ.",
        role: "Là vật liệu chủ lực trong ngành hàng không, xây dựng, truyền tải điện cao thế và sản xuất dụng cụ nhà bếp, bao bì thực phẩm.",
        characteristics: "Kim loại (Z = 13, nhóm IIIA, chu kì 3), nhẹ, dẻo, chống ăn mòn tốt và có tính khử mạnh."
      },
      gallery: [
        {
          imageUrl: "assets/elements/aluminium/app-1-aerospace.jpg",
          title: "Chế tạo vỏ máy bay & kết cấu",
          caption: "Aluminium (nhôm) có khối lượng riêng nhỏ và bền nên được dùng để chế tạo vỏ máy bay, ô tô, tàu vũ trụ và các kết cấu xây dựng."
        },
        {
          imageUrl: "assets/elements/aluminium/app-2-industrial-cable.jpg",
          title: "Dẫn điện & vật liệu công nghiệp",
          caption: "Aluminium có tính dẫn điện tốt, được sử dụng làm dây cáp điện cao thế thay thế đồng ở nhiều tuyến đường dây."
        },
        {
          imageUrl: "assets/elements/aluminium/app-3-cookware.jpg",
          title: "Dụng cụ nhà bếp & thực phẩm",
          caption: "Aluminium không độc và chống ăn mòn tốt nên dùng làm giấy bạc gói thực phẩm, lon nước giải khát và dụng cụ nhà bếp."
        }
      ],
      atomModel: {
        protons: 13,
        neutrons: 14,
        shells: [2, 8, 3],
        note: "Nguyên tử Aluminium (Z = 13) có 13 proton, 14 neutron trong hạt nhân và 13 electron phân bố trên 3 lớp (2, 8, 3; cấu hình 1s²2s²2p⁶3s²3p¹)."
      },
      experiment: {
        title: "Thí nghiệm phản ứng của Aluminium (Nhôm)",
        tools: [
          "Mẩu hoặc lá kim loại Aluminium (Al)",
          "Ống nghiệm / bình thủy tinh và dung dịch hóa chất (acid hoặc kiềm)",
          "Kẹp hóa chất, kính bảo hộ"
        ],
        phenomenon: "Kim loại nhôm phản ứng mạnh với dung dịch acid/kiềm, sủi bọt khí không màu (H₂) liên tục và tan dần tạo dung dịch muối.",
        explanation: "Nhôm có tính khử mạnh, dễ dàng nhường 3 electron lớp ngoài cùng để tạo ion Al³⁺ (ví dụ: 2Al + 6HCl → 2AlCl₃ + 3H₂↑).",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Phản ứng giải phóng khí H₂ dễ cháy và có thể tỏa nhiệt; cần đeo kính bảo hộ, găng tay và tránh xa nguồn lửa."
      },
      quiz: [
        {
          id: "q-13-1",
          question: "Aluminium có số hiệu nguyên tử là bao nhiêu?",
          options: ["12", "13", "14", "26"],
          correctIndex: 1,
          explanation: "Chính xác! Aluminium (Nhôm, Al) có số hiệu nguyên tử Z = 13 (nằm ở ô số 13, chu kì 3, nhóm IIIA)."
        }
      ]
    },

    14: {
      atomicMassLabel: "M ≈ 28 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Silicon (Silic, Si) — nguyên tố á kim (bán kim) phổ biến thứ hai trong vỏ Trái Đất, nền tảng của ngành công nghiệp bán dẫn hiện đại.",
        role: "Là vật liệu cốt lõi để chế tạo vi mạch điện tử, chip máy tính, pin năng lượng mặt trời và sản xuất thủy tinh, gốm sứ, xi măng.",
        characteristics: "Á kim / Bán kim (Z = 14, nhóm IVA, chu kì 3), chất rắn màu xám có ánh kim, giòn, có tính bán dẫn điện."
      },
      gallery: [
        {
          imageUrl: "assets/elements/silicon/Ứng dụng 1.jpg",
          title: "Sản xuất vi mạch & chip điện tử",
          caption: "Silicon siêu tinh khiết là vật liệu bán dẫn quan trọng để sản xuất vi mạch điện tử, chip máy tính và điện thoại."
        },
        {
          imageUrl: "assets/elements/silicon/Ứng dụng 2.jpg",
          title: "Pin năng lượng mặt trời",
          caption: "Silicon được sử dụng để chế tạo pin năng lượng mặt trời chuyển hóa quang năng thành điện năng."
        },
        {
          imageUrl: "assets/elements/silicon/Ứng dụng 3.png",
          title: "Thủy tinh, gốm sứ & xi măng",
          caption: "Hợp chất của silicon (như silicon dioxide) là nguyên liệu chính để sản xuất thủy tinh, gốm sứ và xi măng."
        }
      ],
      atomModel: {
        protons: 14,
        neutrons: 14,
        shells: [2, 8, 4],
        note: "Nguyên tử Silicon (Z = 14) có 14 proton, 14 neutron trong hạt nhân và 14 electron phân bố trên 3 lớp (2, 8, 4; cấu hình 1s²2s²2p⁶3s²3p²)."
      },
      experiment: {
        title: "Thí nghiệm tính chất của Silicon (Si)",
        tools: [
          "Mẫu Silicon (Si) / hợp chất silicate",
          "Ống nghiệm, đèn cồn và hóa chất thí nghiệm",
          "Kẹp hóa chất, kính bảo hộ"
        ],
        phenomenon: "Silicon khá trơ ở nhiệt độ thường, khi đun nóng hoặc phản ứng trong điều kiện thích hợp thể hiện tính khử và tính oxi hóa đặc trưng của á kim.",
        explanation: "Với 4 electron lớp ngoài cùng (nhóm IVA), Silicon có mức trung gian giữa kim loại và phi kim, vừa có thể nhường vừa có thể nhận hoặc góp chung electron tạo liên kết cộng hóa trị.",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Cẩn thận khi thao tác với nhiệt độ cao và hóa chất ăn mòn (như kiềm đặc hoặc acid); luôn đeo kính bảo hộ và găng tay."
      },
      quiz: [
        {
          id: "q-14-1",
          question: "Ứng dụng quan trọng nhất của silicon siêu tinh khiết trong ngành công nghệ hiện đại là gì?",
          options: [
            "Làm dây dẫn điện cao thế",
            "Chế tạo vi mạch điện tử và pin mặt trời",
            "Sản xuất phân đạm",
            "Làm nhiên liệu tên lửa"
          ],
          correctIndex: 1,
          explanation: "Chính xác! Silicon siêu tinh khiết có tính bán dẫn nên là vật liệu quan trọng nhất để chế tạo vi mạch điện tử, chip máy tính và pin năng lượng mặt trời."
        }
      ]
    },

    16: {
      atomicMassLabel: "M ≈ 32 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video khám phá nguyên tố Sulfur (Lưu huỳnh, S) — phi kim màu vàng đặc trưng với nhiều ứng dụng trong công nghiệp hóa chất, cao su và nông nghiệp.",
        role: "Là nguyên liệu đầu vào quan trọng bậc nhất để sản xuất sulfuric acid (H₂SO₄), lưu hóa cao su và sản xuất phân bón.",
        characteristics: "Phi kim (Z = 16), ở điều kiện thường là chất rắn màu vàng, không tan trong nước, dễ cháy khi đun nóng."
      },
      gallery: [
        {
          imageUrl: "assets/elements/sulfur/app-1-h2so4-plant.jpg",
          title: "Sản xuất Sulfuric acid (H₂SO₄)",
          caption: "Sulfur là nguyên liệu quan trọng để sản xuất H₂SO₄, một hóa chất được sử dụng rộng rãi trong công nghiệp."
        },
        {
          imageUrl: "assets/elements/sulfur/app-2-rubber-vulcanization.jpg",
          title: "Lưu hóa cao su",
          caption: "Sulfur được dùng trong quá trình lưu hóa cao su, giúp cao su bền và đàn hồi tốt hơn."
        },
        {
          imageUrl: "assets/elements/sulfur/app-3-fertilizer.jpg",
          title: "Sản xuất phân bón",
          caption: "Sulfur được sử dụng trong một số loại phân bón để cung cấp nguyên tố lưu huỳnh cho cây trồng."
        }
      ],
      atomModel: {
        protons: 16,
        neutrons: 16,
        shells: [2, 8, 6],
        note: "Nguyên tử Sulfur (Z = 16) có 16 proton, 16 neutron trong hạt nhân và 16 electron phân bố trên 3 lớp (2 ở lớp K, 8 ở lớp L, 6 ở lớp M; cấu hình 1s²2s²2p⁶3s²3p⁴)."
      },
      experiment: {
        title: "Thí nghiệm đốt lưu huỳnh",
        tools: [
          "Bột lưu huỳnh (Sulfur, S)",
          "Bình chứa khí Oxygen (O₂)",
          "Muỗng sắt đốt hóa chất, đèn cồn"
        ],
        phenomenon: "Lưu huỳnh nóng chảy rồi cháy trong không khí với ngọn lửa màu xanh nhạt; khi đưa vào bình khí Oxygen, lưu huỳnh cháy mãnh liệt với ngọn lửa xanh sáng rực và sinh ra khí có mùi hắc.",
        explanation: "Ở nhiệt độ cao, Sulfur tác dụng với Oxygen tạo thành khí sulfur dioxide: S + O₂ → SO₂ (t°).",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Khí SO₂ sinh ra có mùi hắc và độc hại cho đường hô hấp; cần tiến hành thí nghiệm trong tủ hút hoặc nơi thông thoáng, đậy kín bình sau phản ứng và đeo kính bảo hộ."
      },
      quiz: [
        {
          id: "q-16-1",
          question: "Khi đốt Sulfur trong Oxygen, sản phẩm chính được tạo thành là gì?",
          options: ["CO₂", "H₂O", "SO₂", "NaCl"],
          correctIndex: 2,
          explanation: "Chính xác! Khi đốt Sulfur (S) trong Oxygen (O₂), phản ứng S + O₂ → SO₂ tạo thành khí sulfur dioxide (SO₂)."
        }
      ]
    },

    17: {
      atomicMassLabel: "M ≈ 35,5 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Chlorine (Clo, Cl) — phi kim thuộc nhóm Halogen, ở điều kiện thường là khí màu vàng lục, mùi xốc và có tính oxi hóa rất mạnh.",
        role: "Được ứng dụng rộng rãi để khử trùng nước sinh hoạt, sản xuất nhựa PVC và chế tạo các chất tẩy trắng như nước Javel, clorua vôi.",
        characteristics: "Phi kim (Z = 17, nhóm VIIA, chu kì 3), chất khí màu vàng lục, nặng hơn không khí, độc, tan vừa phải trong nước."
      },
      gallery: [
        {
          imageUrl: "assets/elements/chlorine/Ứng dụng.jpg",
          title: "Khử trùng nước sinh hoạt & bể bơi",
          caption: "Chlorine được sử dụng rộng rãi để khử trùng nước sinh hoạt và nước bể bơi nhờ tính oxy hóa mạnh."
        },
        {
          imageUrl: "assets/elements/chlorine/Ứng dụng.png",
          title: "Sản xuất nhựa PVC",
          caption: "Chlorine là nguyên liệu quan trọng để sản xuất nhựa PVC (polyvinyl chloride) dùng làm ống nước, vỏ dây điện."
        },
        {
          imageUrl: "assets/elements/chlorine/Ứng dụng (1).png",
          title: "Sản xuất chất tẩy trắng",
          caption: "Chlorine được dùng để sản xuất các chất tẩy trắng (như nước Javel, clorua vôi) trong công nghiệp giấy và dệt nhuộm."
        }
      ],
      atomModel: {
        protons: 17,
        neutrons: 18,
        shells: [2, 8, 7],
        note: "Nguyên tử Chlorine (Z = 17) có 17 proton, 18 neutron trong hạt nhân và 17 electron phân bố trên 3 lớp (2, 8, 7; cấu hình 1s²2s²2p⁶3s²3p⁵)."
      },
      experiment: {
        title: "Thí nghiệm phản ứng của khí Chlorine (Cl₂)",
        tools: [
          "Bình chứa khí Chlorine (Cl₂)",
          "Kim loại hoặc chất phản ứng, giấy quỳ ẩm",
          "Tủ hút khí độc, kính bảo hộ, găng tay"
        ],
        phenomenon: "Khí Chlorine màu vàng lục phản ứng mạnh với nhiều kim loại và phi kim, đồng thời làm mất màu giấy quỳ ẩm hoặc dung dịch chất màu.",
        explanation: "Với 7 electron lớp ngoài cùng, nguyên tử Chlorine rất dễ nhận thêm 1 electron để đạt cấu hình bền của Argon, thể hiện tính oxi hóa mạnh.",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Khí Chlorine (Cl₂) rất độc và gây tổn thương đường hô hấp; bắt buộc thực hiện thí nghiệm trong tủ hút kín và trang bị đầy đủ đồ bảo hộ."
      },
      quiz: [
        {
          id: "q-17-1",
          question: "Chlorine thường được dùng trong xử lý nước sinh hoạt với mục đích chính nào sau đây?",
          options: [
            "Làm mềm nước cứng",
            "Khử trùng, tiêu diệt vi khuẩn",
            "Tạo màu cho nước",
            "Tăng độ ngọt cho nước"
          ],
          correctIndex: 1,
          explanation: "Chính xác! Nhờ tính oxi hóa mạnh, Chlorine (và các hợp chất của nó) giúp khử trùng, tiêu diệt vi khuẩn và vi sinh vật gây hại trong nước sinh hoạt."
        }
      ]
    },

    19: {
      atomicMassLabel: "M ≈ 39 amu",
      video: {
        url: "https://drive.google.com/file/d/1fDM8S02sbr_qPR6azRdXQ6NX-V9srxoA/preview",
        duration: "Video giới thiệu • Nguồn: Lig Education",
        summary: "Video giới thiệu nguyên tố Potassium (Kali, K) — kim loại kiềm hoạt động hóa học rất mạnh, đứng ở nhóm IA trong bảng tuần hoàn (Nguồn: Lig Education).",
        role: "Đóng vai trò thiết yếu trong nông nghiệp (phân bón KCl, K₂SO₄), dinh dưỡng cơ thể và sản xuất xà phòng mềm (KOH).",
        characteristics: "Kim loại kiềm (Z = 19, nhóm IA, chu kì 4), mềm, nhẹ, màu trắng bạc, có tính khử rất mạnh và phản ứng mãnh liệt với nước."
      },
      gallery: [
        {
          imageUrl: "assets/elements/potassium/app-1-fertilizer.jpg",
          title: "Sản xuất phân bón",
          caption: "Các hợp chất của Kali như KCl và K₂SO₄ được sử dụng trong phân bón, giúp cây trồng phát triển khỏe mạnh."
        },
        {
          imageUrl: "assets/elements/potassium/app-2-nutrition.jpg",
          title: "Trong dinh dưỡng",
          caption: "Kali là khoáng chất cần thiết, hỗ trợ hoạt động của cơ bắp, hệ thần kinh và duy trì cân bằng chất lỏng."
        },
        {
          imageUrl: "assets/elements/potassium/app-3-soap.jpg",
          title: "Sản xuất xà phòng",
          caption: "Kali hiđroxit (KOH) được sử dụng để sản xuất xà phòng mềm và xà phòng lỏng."
        }
      ],
      atomModel: {
        protons: 19,
        neutrons: 20,
        shells: [2, 8, 8, 1],
        note: "Nguyên tử Potassium (Z = 19) có 19 proton, 20 neutron trong hạt nhân và 19 electron phân bố trên 4 lớp (2, 8, 8, 1; cấu hình 1s²2s²2p⁶3s²3p⁶4s¹)."
      },
      experiment: {
        title: "Thí nghiệm Kali tác dụng với nước (Nguồn: Periodic Videos)",
        tools: [
          "Mẩu kim loại Potassium (K) nhỏ",
          "Chậu hoặc cốc thủy tinh chứa nước",
          "Kẹp hóa chất, kính bảo hộ, tấm chắn an toàn"
        ],
        phenomenon: "Mẩu Kali phản ứng tức thì và mãnh liệt với nước, nóng chảy, bốc cháy với ngọn lửa màu tím đặc trưng và giải phóng mạnh khí H₂ (Nguồn: Periodic Videos).",
        explanation: "Kali có tính khử rất mạnh, khử nước tạo thành dung dịch kiềm potassium hydroxide (KOH) và khí hydrogen: 2K + 2H₂O → 2KOH + H₂↑.",
        videoUrl: "https://drive.google.com/file/d/1mFo3i4KhQlr1gY8TSKwg2wVipG1ZwwMV/preview",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Kali phản ứng với nước mạnh hơn Natri, tỏa nhiệt lớn làm bén cháy khí H₂ ngay lập tức và có thể gây nổ bắn dung dịch kiềm KOH; chỉ dùng lượng cực nhỏ và thực hiện sau tấm chắn bảo hộ."
      },
      quiz: [
        {
          id: "q-19-1",
          question: "Hợp chất nào của Kali thường được sử dụng làm phân bón trong nông nghiệp?",
          options: ["KCl", "H₂O", "CO₂", "NaCl"],
          correctIndex: 0,
          explanation: "Chính xác! Potassium chloride (KCl) là hợp chất của Kali được sử dụng phổ biến làm phân bón kali trong nông nghiệp."
        }
      ]
    },

    20: {
      atomicMassLabel: "M ≈ 40 amu",
      video: {
        url: "https://drive.google.com/file/d/1QKZXy7o5t7CpI5kIP0C8a-PX5n0Qr7pb/preview",
        duration: "Video giới thiệu • Nguồn: Lig Education",
        summary: "Video giới thiệu nguyên tố Calcium (Canxi, Ca) — kim loại kiềm thổ phổ biến trong tự nhiên (đá vôi, vỏ sò, xương răng) với hoạt tính hóa học mạnh (Nguồn: Lig Education).",
        role: "Là thành phần chính của đá vôi dùng để sản xuất xi măng, phấn viết bảng, vôi cải tạo đất chua và rất cần thiết cho xương, răng.",
        characteristics: "Kim loại kiềm thổ (Z = 20, nhóm IIA, chu kì 4), màu trắng bạc, tương đối mềm, có tính khử mạnh và tác dụng với nước ở nhiệt độ thường."
      },
      gallery: [
        {
          imageUrl: "assets/elements/calcium/app-1-cement.jpg",
          title: "Sản xuất xi măng",
          caption: "Đá vôi (CaCO₃) là nguyên liệu quan trọng trong sản xuất xi măng và vật liệu xây dựng."
        },
        {
          imageUrl: "assets/elements/calcium/app-2-chalk.jpg",
          title: "Sản xuất phấn viết bảng",
          caption: "Canxi cacbonat (CaCO₃) được sử dụng trong sản xuất một số loại phấn viết bảng."
        },
        {
          imageUrl: "assets/elements/calcium/app-3-agriculture-lime.jpg",
          title: "Trong nông nghiệp",
          caption: "Vôi (chứa CaO hoặc Ca(OH)₂) được sử dụng để cải tạo đất chua và điều chỉnh độ pH của đất."
        }
      ],
      atomModel: {
        protons: 20,
        neutrons: 20,
        shells: [2, 8, 8, 2],
        note: "Nguyên tử Calcium (Z = 20) có 20 proton, 20 neutron trong hạt nhân và 20 electron phân bố trên 4 lớp (2, 8, 8, 2; cấu hình 1s²2s²2p⁶3s²3p⁶4s²)."
      },
      experiment: {
        title: "Thí nghiệm phản ứng của Canxi (Nguồn: Wayne Breslyn - Dr.B)",
        tools: [
          "Mẩu kim loại Calcium (Ca)",
          "Cốc thủy tinh chứa nước cất (hoặc dung dịch chất chỉ thị)",
          "Kẹp hóa chất, kính bảo hộ"
        ],
        phenomenon: "Canxi chìm xuống và phản ứng mạnh với nước, sủi bọt khí không màu (H₂) liên tục, đồng thời xuất hiện vẩn đục trắng do Ca(OH)₂ ít tan tạo thành (Nguồn: Wayne Breslyn - Dr.B).",
        explanation: "Canxi là kim loại kiềm thổ có tính khử mạnh, khử nước ở nhiệt độ thường tạo thành calcium hydroxide và khí hydrogen: Ca + 2H₂O → Ca(OH)₂ + H₂↑.",
        videoUrl: "https://drive.google.com/file/d/1S8bq2gp6Zy72wtM48ULvvsO8otqRRJJg/preview",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Phản ứng giải phóng khí H₂ dễ cháy và tạo dung dịch kiềm Ca(OH)₂ gây kích ứng; cần đeo kính bảo hộ, găng tay và tránh xa nguồn lửa."
      },
      quiz: [
        {
          id: "q-20-1",
          question: "Hợp chất nào của Canxi là thành phần chính của đá vôi?",
          options: [
            "Canxi oxit (CaO)",
            "Canxi clorua (CaCl₂)",
            "Canxi cacbonat (CaCO₃)",
            "Canxi hiđroxit [Ca(OH)₂]"
          ],
          correctIndex: 2,
          explanation: "Chính xác! Đá vôi có thành phần chính là Canxi cacbonat (CaCO₃)."
        }
      ]
    },

    26: {
      atomicMassLabel: "M ≈ 56 amu",
      video: {
        url: "https://drive.google.com/file/d/1PvKzgwfGk_W3X3iwOkALsGzpc6Z5mwsv/preview",
        duration: "Video giới thiệu • Nguồn: Lig Education",
        summary: "Video giới thiệu nguyên tố Iron (Sắt, Fe) — kim loại chuyển tiếp phổ biến bậc nhất trong đời sống và công nghiệp nặng (Nguồn: Lig Education).",
        role: "Là nguyên liệu cốt lõi để sản xuất gang, thép phục vụ xây dựng, chế tạo phương tiện giao thông và đồ gia dụng.",
        characteristics: "Kim loại chuyển tiếp (Z = 26, nhóm VIIIB, chu kì 4), màu trắng hơi xám, dẻo, có tính nhiễm từ và tính khử trung bình."
      },
      gallery: [
        {
          imageUrl: "assets/elements/iron/app-1-construction.jpg",
          title: "Xây dựng",
          caption: "Sắt và thép được sử dụng để chế tạo cốt thép, khung nhà, cầu và các công trình xây dựng."
        },
        {
          imageUrl: "assets/elements/iron/app-2-vehicles.jpg",
          title: "Sản xuất phương tiện giao thông",
          caption: "Sắt và các hợp kim của nó được dùng để chế tạo thân xe, động cơ và nhiều bộ phận máy móc."
        },
        {
          imageUrl: "assets/elements/iron/app-3-cookware.jpg",
          title: "Sản xuất đồ gia dụng",
          caption: "Gang và thép được sử dụng để sản xuất nồi, chảo, dụng cụ nhà bếp và nhiều vật dụng khác."
        }
      ],
      atomModel: {
        protons: 26,
        neutrons: 30,
        shells: [2, 8, 14, 2],
        note: "Nguyên tử Iron (Z = 26) có 26 proton, 30 neutron trong hạt nhân và 26 electron phân bố trên 4 lớp (2, 8, 14, 2; cấu hình [Ar]3d⁶4s²)."
      },
      experiment: {
        title: "Thí nghiệm phản ứng của Sắt (Nguồn: Science Sir)",
        tools: [
          "Đinh sắt (Fe) sạch / bột sắt",
          "Cốc hoặc ống nghiệm chứa dung dịch hóa chất",
          "Kẹp hóa chất, kính bảo hộ"
        ],
        phenomenon: "Sắt tham gia phản ứng hóa học đặc trưng (như đẩy đồng ra khỏi dung dịch muối CuSO₄ tạo lớp đồng màu đỏ nâu bám ngoài đinh sắt, hoặc phản ứng với acid/oxygen) (Nguồn: Science Sir).",
        explanation: "Sắt có tính khử trung bình, dễ dàng nhường 2 hoặc 3 electron để tạo thành ion Fe²⁺ hoặc Fe³⁺ trong các phản ứng hóa học.",
        videoUrl: "https://drive.google.com/file/d/1GLTg7NSabVL5H80SE4h-K3vET-F6j3y-/preview",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Mang kính bảo hộ và găng tay khi thao tác với hóa chất hoặc nhiệt độ cao; không để dung dịch muối/acid tiếp xúc trực tiếp với da và mắt."
      },
      quiz: [
        {
          id: "q-26-1",
          question: "Khi cho đinh sắt vào dung dịch đồng(II) sunfat (CuSO₄), hiện tượng nào sau đây xảy ra?",
          options: [
            "Không có hiện tượng gì xảy ra.",
            "Đinh sắt tan hoàn toàn ngay lập tức.",
            "Xuất hiện lớp đồng màu đỏ nâu trên đinh sắt.",
            "Xuất hiện khí oxi thoát ra."
          ],
          correctIndex: 2,
          explanation: "Chính xác! Sắt hoạt động hóa học mạnh hơn đồng nên đẩy đồng ra khỏi dung dịch CuSO₄: Fe + CuSO₄ → FeSO₄ + Cu↓ (lớp đồng màu đỏ nâu bám trên đinh sắt)."
        }
      ]
    },

    28: {
      atomicMassLabel: "M ≈ 59 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Giới thiệu nguyên tố Nickel (Niken, Ni, Z = 28) — kim loại chuyển tiếp màu trắng bạc có ánh vàng nhẹ, cứng, dẻo và chống ăn mòn rất tốt.",
        role: "Được dùng để sản xuất thép không gỉ (inox), hợp kim chịu nhiệt, mạ điện chống gỉ sét, chế tạo pin sạc hiện đại (NiMH, lithium-ion) và làm chất xúc tác công nghiệp.",
        characteristics: "Kim loại chuyển tiếp (Z = 28, chu kì 4, nhóm VIIIB), có khả năng chống oxi hóa cao ở nhiệt độ thường, dễ gia công và có từ tính."
      },
      gallery: [
        {
          imageUrl: "assets/elements/nickel/app-1-stainless-steel.jpg",
          title: "Sản xuất thép không gỉ (Inox) & mạ điện",
          caption: "Nickel được dùng để sản xuất thép không gỉ (inox) và mạ điện lên bề mặt kim loại nhằm tạo lớp phủ sáng bóng, chống gỉ sét."
        },
        {
          imageUrl: "assets/elements/nickel/app-2-superalloy-turbine.jpg",
          title: "Hợp kim chịu nhiệt, chống ăn mòn cao",
          caption: "Nickel là thành phần chủ chốt trong các siêu hợp kim chịu nhiệt và chống ăn mòn dùng cho tuabin phản lực và thiết bị công nghiệp."
        },
        {
          imageUrl: "assets/elements/nickel/app-3-battery.jpg",
          title: "Pin sạc hiện đại & chất xúc tác",
          caption: "Nickel là thành phần quan trọng trong nhiều loại pin sạc hiện đại (như pin NiMH, pin lithium-ion) và làm chất xúc tác trong công nghiệp hóa chất."
        }
      ],
      atomModel: {
        protons: 28,
        neutrons: 31,
        shells: [2, 8, 16, 2],
        note: "Nguyên tử Nickel (Z = 28) có 28 proton, 31 neutron trong hạt nhân và 28 electron phân bố trên 4 lớp (2, 8, 16, 2; cấu hình [Ar]3d⁸4s²)."
      },
      experiment: {
        title: "Thử nghiệm tính chống ăn mòn và phản ứng của Nickel với acid",
        tools: [
          "Mẫu kim loại Nickel (Ni) sạch hoặc vật dụng mạ Nickel",
          "Dung dịch acid HCl loãng hoặc HNO₃",
          "Ống nghiệm, kẹp gỗ và kính bảo hộ"
        ],
        phenomenon: "Ở điều kiện thường trong không khí ẩm, Nickel hầu như không bị gỉ sét; khi cho vào dung dịch HCl loãng phản ứng xảy ra chậm, giải phóng bọt khí H₂.",
        explanation: "Nickel có lớp màng oxit mỏng bền vững bảo vệ bề mặt nên rất khó bị oxi hóa bởi không khí và nước, giúp bảo vệ lõi thép khi dùng làm lớp mạ hoặc hợp kim inox.",
        mediaUrl: "",
        safetyLevel: "Lưu ý an toàn hóa chất",
        safetyWarning: "Đeo găng tay và kính bảo hộ khi thao tác với dung dịch acid; một số muối Nickel có thể gây kích ứng da nên cần rửa tay sạch sau thí nghiệm."
      },
      quiz: [
        {
          id: "q-28-1",
          question: "Ứng dụng phổ biến nhất của nickel trong ngành luyện kim là gì?",
          options: [
            "Làm dây dẫn điện cao thế siêu nhẹ",
            "Sản xuất thép không gỉ và hợp kim chống ăn mòn",
            "Khử trùng nước sinh hoạt",
            "Chế tạo pin năng lượng mặt trời"
          ],
          correctIndex: 1,
          explanation: "Chính xác! Phần lớn sản lượng Nickel trên thế giới được dùng để sản xuất thép không gỉ (inox) và các hợp kim chịu nhiệt, chống ăn mòn cao."
        }
      ]
    },

    29: {
      atomicMassLabel: "M ≈ 64 amu",
      video: {
        url: "",
        duration: "Video giới thiệu",
        summary: "Video giới thiệu nguyên tố Copper (Đồng, Cu) — kim loại chuyển tiếp màu đỏ cam đặc trưng, dẫn điện và dẫn nhiệt rất tốt.",
        role: "Là vật liệu chủ lực trong ngành điện, hệ thống đường ống dẫn nước và chế tạo dụng cụ gia dụng, hợp kim.",
        characteristics: "Kim loại chuyển tiếp (Z = 29, nhóm IB), có màu đỏ ánh kim, dẻo, bền, chống ăn mòn tốt và dẫn điện, dẫn nhiệt hàng đầu."
      },
      gallery: [
        {
          imageUrl: "assets/elements/copper/app-1-copper-wire.jpg",
          title: "Sản xuất dây dẫn điện",
          caption: "Đồng có khả năng dẫn điện tốt nên được sử dụng rộng rãi để sản xuất dây dẫn điện."
        },
        {
          imageUrl: "assets/elements/copper/app-2-copper-pipes.jpg",
          title: "Sản xuất đường ống dẫn",
          caption: "Đồng được sử dụng để sản xuất đường ống nhờ khả năng chống ăn mòn tương đối tốt và độ bền cao."
        },
        {
          imageUrl: "assets/elements/copper/app-3-cookware.jpg",
          title: "Dụng cụ nấu ăn dẫn nhiệt tốt",
          caption: "Đồng được sử dụng trong sản xuất nồi, chảo và các dụng cụ nấu ăn nhờ khả năng dẫn nhiệt tốt."
        }
      ],
      atomModel: {
        protons: 29,
        neutrons: 35,
        shells: [2, 8, 18, 1],
        note: "Nguyên tử Copper (Z = 29) có 29 proton, 35 neutron trong hạt nhân và 29 electron phân bố trên 4 lớp (2, 8, 18, 1; cấu hình [Ar]3d¹⁰4s¹)."
      },
      experiment: {
        title: "Thí nghiệm đốt cháy dây đồng trong bình khí Chlorine",
        tools: [
          "Dây đồng (Cu) quấn lò xo",
          "Bình chứa khí Chlorine (Cl₂)",
          "Đèn cồn, kẹp hóa chất, nước cất"
        ],
        phenomenon: "Dây đồng được nung nóng đỏ khi đưa vào bình khí Chlorine bùng cháy mạnh và tạo ra khói màu nâu đỏ của CuCl₂; khi thêm nước vào bình thu được dung dịch màu xanh lam.",
        explanation: "Đồng phản ứng trực tiếp với khí Chlorine ở nhiệt độ cao tạo thành muối copper(II) chloride: Cu + Cl₂ → CuCl₂ (t°).",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Khí Chlorine (Cl₂) rất độc và gây kích ứng mạnh đường hô hấp; thí nghiệm phải thực hiện trong tủ hút, đậy kín bình khí và đeo đầy đủ kính bảo hộ, găng tay."
      },
      quiz: [
        {
          id: "q-29-1",
          question: "Vì sao đồng được sử dụng phổ biến để sản xuất dây điện?",
          options: [
            "Vì đồng có màu sắc đẹp.",
            "Vì đồng rất nhẹ.",
            "Vì đồng dẫn điện tốt.",
            "Vì đồng không bị nóng chảy."
          ],
          correctIndex: 2,
          explanation: "Chính xác! Đồng dẫn điện rất tốt (chỉ sau bạc) với giá thành hợp lý và độ dẻo cao nên được dùng phổ biến để làm dây dẫn điện."
        }
      ]
    },

    30: {
      atomicMassLabel: "M ≈ 65 amu",
      video: {
        url: "https://drive.google.com/file/d/1RipZF_yy6iptVAPOcL9tcBhX93OuWgu8/preview",
        duration: "Video giới thiệu • Nguồn: Lig Education",
        summary: "Video giới thiệu nguyên tố Zinc (Kẽm, Zn) — kim loại màu trắng ánh xanh, có tính khử trung bình và đóng vai trò quan trọng trong chống ăn mòn, sản xuất pin và hợp kim (Nguồn: Lig Education).",
        role: "Được dùng để mạ thép chống gỉ, làm điện cực pin kẽm-carbon và chế tạo hợp kim đồng thau (Cu–Zn).",
        characteristics: "Kim loại chuyển tiếp (Z = 30, nhóm IIB, chu kì 4), màu trắng hơi xanh, giòn ở nhiệt độ thường nhưng dẻo ở 100–150°C, có tính khử trung bình."
      },
      gallery: [
        {
          imageUrl: "assets/elements/zinc/app-1-galvanized-steel.jpg",
          title: "Mạ Kẽm Chống Gỉ",
          caption: "Kẽm được phủ lên bề mặt sắt thép để hạn chế sự ăn mòn, thường dùng trong mái tôn, hàng rào và các công trình xây dựng."
        },
        {
          imageUrl: "assets/elements/zinc/app-2-battery.jpg",
          title: "Sản xuất pin",
          caption: "Kẽm được sử dụng làm vật liệu điện cực trong nhiều loại pin, chẳng hạn pin kẽm-carbon."
        },
        {
          imageUrl: "assets/elements/zinc/app-3-brass-alloy.jpg",
          title: "Sản xuất hợp kim",
          caption: "Kẽm được kết hợp với đồng để tạo thành đồng thau, dùng trong đồ trang trí, phụ kiện và nhạc cụ."
        }
      ],
      atomModel: {
        protons: 30,
        neutrons: 35,
        shells: [2, 8, 18, 2],
        note: "Nguyên tử Zinc (Z = 30) có 30 proton, 35 neutron trong hạt nhân và 30 electron phân bố trên 4 lớp (2, 8, 18, 2; cấu hình [Ar]3d¹⁰4s²)."
      },
      experiment: {
        title: "Thí nghiệm phản ứng của Kẽm (Nguồn: Jeremy Krug - kruglist)",
        tools: [
          "Viên hoặc mảnh kim loại Kẽm (Zn)",
          "Ống nghiệm / bình thủy tinh và dung dịch acid (như HCl loãng)",
          "Kẹp hóa chất, kính bảo hộ"
        ],
        phenomenon: "Kẽm phản ứng với dung dịch acid, sủi bọt khí không màu (H₂) liên tục trên bề mặt kim loại và mảnh kẽm tan dần tạo dung dịch muối không màu (Nguồn: Jeremy Krug - kruglist).",
        explanation: "Kẽm đứng trước Hydrogen trong dãy hoạt động hóa học nên dễ dàng khử ion H⁺ trong dung dịch acid loãng để giải phóng khí hydrogen: Zn + 2HCl → ZnCl₂ + H₂↑.",
        videoUrl: "https://drive.google.com/file/d/1h1kSjeUMyD-_sjB0lxqUCv4JRKhYE7EM/preview",
        mediaUrl: "",
        safetyLevel: "Cảnh báo an toàn thí nghiệm",
        safetyWarning: "Khí H₂ sinh ra dễ cháy nổ khi gặp tia lửa; dung dịch acid có tính ăn mòn, cần đeo kính bảo hộ, găng tay và tránh xa nguồn lửa."
      },
      quiz: [
        {
          id: "q-30-1",
          question: "Kẽm thường được sử dụng để phủ lên bề mặt sắt thép nhằm mục đích gì?",
          options: [
            "Làm tăng độ trong suốt của kim loại",
            "Hạn chế sự ăn mòn và gỉ sét",
            "Làm kim loại trở nên mềm hơn",
            "Làm tăng khả năng dẫn điện của sắt"
          ],
          correctIndex: 1,
          explanation: "Chính xác! Lớp mạ kẽm bảo vệ bề mặt sắt thép khỏi tác động của không khí ẩm và nước, giúp hạn chế sự ăn mòn và gỉ sét."
        }
      ]
    }
  };

  const ELEMENTS_DATA = BASE_PERIODIC_4.map((item) => {
    const profile = PROFILES_BY_Z[item.z];
    return {
      id: `element-${item.z}`,
      z: item.z,
      slotNumber: item.z,
      symbol: item.symbol,
      name: item.name,
      period: item.period,
      col: item.col,
      group: item.group,
      type: item.type,
      categoryLabel: item.categoryLabel,
      atomicNumberLabel: `Z = ${item.z}`,
      atomicMassLabel: profile ? profile.atomicMassLabel : "",
      hasProfile: Boolean(profile),
      ...(profile || {})
    };
  });

  // Section 2: 6 Portfolio nguyên tố với đầy đủ 10 mục thông tin
  const PORTFOLIO_FIELDS = [
    { key: "ten", label: "TÊN:" },
    { key: "kiHieu", label: "KÍ HIỆU:" },
    { key: "thongTinNguyenTu", label: "THÔNG TIN NGUYÊN TỬ:" },
    { key: "cauHinhElectron", label: "CẤU HÌNH ELECTRON:" },
    { key: "viTri", label: "VỊ TRÍ:" },
    { key: "phanLoai", label: "PHÂN LOẠI:" },
    { key: "tinhChat", label: "TÍNH CHẤT:" },
    { key: "ungDung", label: "ỨNG DỤNG:" },
    { key: "hinhAnh", label: "HÌNH ẢNH:" },
    { key: "moiLienHe", label: "MỐI LIÊN HỆ GIỮA VỊ TRÍ VÀ TÍNH CHẤT" }
  ];

  const PORTFOLIOS_DATA = [
    {
      id: "portfolio-1",
      slotNumber: 1,
      title: "Portfolio #01 — Oxygen (O)",
      ten: "Oxygen (Oxi)",
      kiHieu: "O",
      thongTinNguyenTu: "Số hiệu nguyên tử (Z): 8 | Số p = 8, số n = 8, số e = 8 | Nguyên tử khối ≈ 16 amu",
      cauHinhElectron: "1s² 2s² 2p⁴",
      viTri: "Ô số 8, Chu kì 2 (có 2 lớp electron), Nhóm VIA (có 6 electron lớp ngoài cùng).",
      phanLoai: "Phi kim điển hình.",
      tinhChat: "Khí không màu, không mùi, ít tan trong nước; có tính oxi hóa mạnh (dễ nhận thêm 2 electron để đạt cấu hình bền vững của khí hiếm Neon).",
      ungDung: "Duy trì sự hô hấp của sinh vật, dùng trong bình thở y tế, luyện thép và làm chất oxi hóa nhiên liệu tên lửa.",
      hinhAnh: "assets/portfolios/oxygen.png",
      moiLienHe: "Nằm ở cuối chu kì 2, nhóm VIA với 6 electron lớp ngoài cùng và bán kính nguyên tử nhỏ nên hạt nhân hút electron rất mạnh → Oxygen là phi kim hoạt động mạnh, thể hiện tính oxi hóa đặc trưng."
    },
    {
      id: "portfolio-2",
      slotNumber: 2,
      title: "Portfolio #02 — Sodium (Na)",
      ten: "Sodium (Natri)",
      kiHieu: "Na",
      thongTinNguyenTu: "Số hiệu nguyên tử (Z): 11 | Số p = 11, số n = 12, số e = 11 | Nguyên tử khối ≈ 23 amu",
      cauHinhElectron: "1s² 2s² 2p⁶ 3s¹",
      viTri: "Ô số 11, Chu kì 3 (có 3 lớp electron), Nhóm IA (có 1 electron lớp ngoài cùng).",
      phanLoai: "Kim loại kiềm.",
      tinhChat: "Kim loại mềm (cắt được bằng dao), nhẹ, màu trắng bạc; tính khử rất mạnh, phản ứng mãnh liệt với nước ở nhiệt độ thường.",
      ungDung: "Hợp chất NaCl làm muối ăn, NaOH dùng trong công nghiệp giấy/xà phòng, NaHCO₃ làm bột nở thực phẩm.",
      hinhAnh: "assets/portfolios/sodium.png",
      moiLienHe: "Đứng đầu chu kì 3, thuộc nhóm IA với chỉ 1 electron ở lớp ngoài cùng xa hạt nhân → Lực hút hạt nhân yếu khiến Sodium rất dễ nhường 1 electron để đạt cấu hình bền của Neon, tạo nên tính kim loại cực kỳ mạnh."
    },
    {
      id: "portfolio-3",
      slotNumber: 3,
      title: "Portfolio #03 — Silicon (Si)",
      ten: "Silicon (Silic)",
      kiHieu: "Si",
      thongTinNguyenTu: "Số hiệu nguyên tử (Z): 14 | Số p = 14, số n = 14, số e = 14 | Nguyên tử khối ≈ 28 amu",
      cauHinhElectron: "1s² 2s² 2p⁶ 3s² 3p²",
      viTri: "Ô số 14, Chu kì 3 (có 3 lớp electron), Nhóm IVA (có 4 electron lớp ngoài cùng).",
      phanLoai: "Á kim (Bán kim).",
      tinhChat: "Chất rắn màu xám, có ánh kim, giòn; có tính bán dẫn điện; thể hiện cả tính khử và tính oxi hóa.",
      ungDung: "Sản xuất chip vi xử lý máy tính, linh kiện bán dẫn, tấm pin năng lượng mặt trời và thủy tinh.",
      hinhAnh: "assets/portfolios/silicon.png",
      moiLienHe: "Nằm ở giữa chu kì 3 và nhóm IVA (có 4 electron lớp ngoài cùng — mức trung gian giữa xu hướng nhường và nhận electron) → Silicon mang tính chất trung gian giữa kim loại và phi kim (tính bán dẫn)."
    },
    {
      id: "portfolio-4",
      slotNumber: 4,
      title: "Portfolio #04 — Chlorine (Cl)",
      ten: "Chlorine (Clo)",
      kiHieu: "Cl",
      thongTinNguyenTu: "Số hiệu nguyên tử (Z): 17 | Số p = 17, số n = 18, số e = 17 | Nguyên tử khối ≈ 35,5 amu",
      cauHinhElectron: "1s² 2s² 2p⁶ 3s² 3p⁵",
      viTri: "Ô số 17, Chu kì 3 (có 3 lớp electron), Nhóm VIIA (có 7 electron lớp ngoài cùng).",
      phanLoai: "Phi kim (nhóm Halogen).",
      tinhChat: "Chất khí màu vàng lục, mùi xốc, độc, tan vừa phải trong nước; có tính oxi hóa rất mạnh.",
      ungDung: "Khử trùng nước sinh hoạt và nước bể bơi, tẩy trắng bột giấy/vải sợi, sản xuất nhựa PVC.",
      hinhAnh: "assets/portfolios/chlorine.png",
      moiLienHe: "Nằm gần cuối chu kì 3, thuộc nhóm VIIA với 7 electron lớp ngoài cùng → Nguyên tử Chlorine chỉ cần nhận thêm 1 electron là đạt cấu hình bền vững của khí hiếm Argon, do đó thể hiện tính phi kim rất mạnh."
    },
    {
      id: "portfolio-5",
      slotNumber: 5,
      title: "Portfolio #05 — Iron (Fe)",
      ten: "Iron (Sắt)",
      kiHieu: "Fe",
      thongTinNguyenTu: "Số hiệu nguyên tử (Z): 26 | Số p = 26, số n = 30, số e = 26 | Nguyên tử khối ≈ 56 amu",
      cauHinhElectron: "[Ar] 3d⁶ 4s²",
      viTri: "Ô số 26, Chu kì 4 (có 4 lớp electron), Nhóm VIIIB (nguyên tố d, có 8 electron hóa trị).",
      phanLoai: "Kim loại chuyển tiếp.",
      tinhChat: "Kim loại màu trắng hơi xám, dẻo, dẫn điện và nhiệt tốt, có tính nhiễm từ; thể hiện tính khử trung bình với hai mức oxi hóa phổ biến là +2 và +3.",
      ungDung: "Chế tạo gang, thép cho ngành xây dựng, cơ khí và cấu tạo nên Hemoglobin trong hồng cầu máu.",
      hinhAnh: "assets/portfolios/iron.png",
      moiLienHe: "Thuộc chu kì 4, nhóm VIIIB với 2 electron lớp ngoài cùng (4s²) dễ nhường và phân lớp 3d⁶ chưa bão hòa → Iron có tính khử trung bình, dễ dàng tạo thành ion Fe²⁺ và Fe³⁺ (đạt cấu hình bán bão hòa 3d⁵ bền vững)."
    },
    {
      id: "portfolio-6",
      slotNumber: 6,
      title: "Portfolio #06 — Copper (Cu)",
      ten: "Copper (Đồng)",
      kiHieu: "Cu",
      thongTinNguyenTu: "Số hiệu nguyên tử (Z): 29 | Số p = 29, số n = 35, số e = 29 | Nguyên tử khối ≈ 64 amu",
      cauHinhElectron: "[Ar] 3d¹⁰ 4s¹",
      viTri: "Ô số 29, Chu kì 4 (có 4 lớp electron), Nhóm IB (nguyên tố d).",
      phanLoai: "Kim loại chuyển tiếp.",
      tinhChat: "Kim loại màu đỏ cam, rất dẻo, dễ kéo sợi, dẫn điện và dẫn nhiệt cực tốt; tính khử yếu (đứng sau Hydrogen trong dãy hoạt động hóa học).",
      ungDung: "Làm lõi dây dẫn điện, vi mạch điện tử, ống dẫn nhiệt và đúc tượng, hợp kim đồng thau.",
      hinhAnh: "assets/portfolios/copper.png",
      moiLienHe: "Cấu hình electron đạt trạng thái bão hòa phân lớp 3d¹⁰ làm tăng lực hút của hạt nhân với electron 4s¹ duy nhất → Copper khó nhường electron nên là kim loại có tính khử yếu, bền với môi trường nhưng vẫn dẫn điện xuất sắc."
    }
  ];

  return {
    CATEGORIES,
    ELEMENTS_DATA,
    PORTFOLIO_FIELDS,
    PORTFOLIOS_DATA
  };
})();
