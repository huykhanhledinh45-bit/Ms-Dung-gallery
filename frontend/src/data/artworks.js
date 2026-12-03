const imageModules = import.meta.glob("../assets/images/**/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

export const themes = [
  { id: "fashion", name: "Thiết kế thời trang", subtitle: "FASHION DESIGN" },
  { id: "bookcover", name: "Thiết kế bìa sách", subtitle: "BOOK COVER DESIGN" },
  { id: "stilllife", name: "Vẽ tĩnh vật chì", subtitle: "PENCIL STILL LIFE" },
  { id: "free", name: "Tranh vẽ chủ đề tự do", subtitle: "FREE THEME ARTWORK" },
];

const artworkTitles = {
  "fashion-01": "Váy trắng dưới nắng cam",
  "fashion-02": "Áo choàng mây đỏ",
  "fashion-03": "Dáng váy xanh sương",
  "fashion-04": "Sắc thổ cẩm trên dáng váy",
  "fashion-05": "Dạ hội tím ánh sao",
  "fashion-06": "Dáng áo tím nhạt",
  "fashion-07": "Sắc lục và dải hồng",
  "fashion-08": "Dáng xanh bên miền gió",
  "fashion-09": "Áo khoác nâu và quần xám",
  "fashion-10": "Vũ khúc vàng",
  "fashion-11": "Áo khoác nâu ngày thường",
  "fashion-12": "Áo khoác đen và quần họa tiết",
  "fashion-13": "Dáng nam cùng khăn dài",
  "fashion-14": "Dạ hội tím rực rỡ",
  "fashion-15": "Vạt đỏ trên nền trắng",
  "fashion-16": "Vũ hội sắc cầu vồng",
  "fashion-17": "Sắc phục truyền thống",
  "fashion-18": "Nét phác váy cưới",
  "fashion-19": "Dáng váy trong làn khói",

  "bookcover-01": "Cá trong miền ngân hà",
  "bookcover-02": "Điệu vũ trước giờ điểm chuông",
  "bookcover-03": "Nghệ thuật qua hai chân dung",
  "bookcover-04": "Thiên nga bên trang sách",
  "bookcover-05": "Chí Phèo và bát cháo",
  "bookcover-06": "Alice dưới tán cây",
  "bookcover-07": "Mùa lúa bên triền núi",
  "bookcover-08": "Cây cam ngọt của tôi",
  "bookcover-09": "Cánh buồm trên sóng lớn",
  "bookcover-10": "Đêm trăng trên triền cỏ",
  "bookcover-11": "Sắc màu ngoài khuôn khổ",
  "bookcover-12": "Thế giới qua khung tranh",
  "bookcover-13": "Chú Cuội cung trăng",
  "bookcover-14": "Người bạn dưới đại dương",
  "bookcover-15": "Chú mèo đen và câu hỏi",
  "bookcover-16": "Những giấc mơ màu tím",
  "bookcover-17": "Con đường qua ngôi làng nhỏ",
  "bookcover-18": "Miền đất hứa",
  "bookcover-19": "Mắt biếc bên vòm lá",
  "bookcover-20": "Khí phách Hai Bà Trưng",

  "stilllife-01": "Quả lê và táo trong ánh chì",
  "stilllife-02": "Bình gốm bên những trái cây",
  "stilllife-03": "Trụ, khối và quả cầu",
  "stilllife-04": "Khối trụ cạnh hình lập phương",
  "stilllife-05": "Bình và quả trong góc nhìn nghiêng",
  "stilllife-06": "Khối trụ nằm trong bóng đổ",
  "stilllife-07": "Ba hình khối dưới ánh sáng",
  "stilllife-08": "Cân bằng khối trụ và khối cầu",
  "stilllife-09": "Khối trụ, lập phương và cầu",
  "stilllife-10": "Bình gốm và trái cây trên bàn",
  "stilllife-11": "Hoa trong bình thủy tinh",
  "stilllife-12": "Tĩnh vật của những khối cơ bản",
  "stilllife-13": "Ánh sáng trên ba khối",
  "stilllife-14": "Ấm trà và trái cây",

  "free-01": "Thế giới qua kính thực tế ảo",
  "free-02": "Cá vàng giữa dòng sắc màu",
  "free-03": "Sắc màu phiên chợ làng nghề",
  "free-04": "Tình bạn nhiệm màu",
  "free-05": "Nhịp sống trên màn hình",
  "free-06": "Chung tay hướng về vùng lũ",
  "free-07": "Thành phố mèo sắc màu",
  "free-08": "Khu vườn mộng tưởng",
  "free-09": "Chuyến xe qua phố sắc màu",
  "free-10": "Nắng lên trên xóm nhỏ",
  "free-11": "Những gương mặt giữa sắc màu",
  "free-12": "Bữa cơm sum vầy",
  "free-13": "Tết sum vầy bên nồi bánh chưng",
  "free-14": "Em yêu khoa học",
  "free-15": "Chuyến tàu giữa miền kỳ ảo",
  "free-16": "Những bàn tay làng gốm",
  "free-17": "Đội bạn ngoài hành tinh",
  "free-18": "Cùng đọc truyện cổ tích",
  "free-19": "Hành tinh trong sắc màu",
};

function findTheme(filePath) {
  return themes.find((theme) => filePath.includes(`/${theme.id}/`));
}

function getNumber(filePath) {
  const match = filePath.match(/-(\d+)\.jpg$/);
  return match ? Number(match[1]) : 0;
}

export const artworks = Object.entries(imageModules)
  .filter(([filePath]) => themes.some((theme) => filePath.includes(`/${theme.id}/`)))
  .sort(([pathA], [pathB]) => {
    const themeA = findTheme(pathA);
    const themeB = findTheme(pathB);
    const themeIndex = themes.findIndex((theme) => theme.id === themeA.id);
    const otherThemeIndex = themes.findIndex((theme) => theme.id === themeB.id);
    return themeIndex === otherThemeIndex
      ? getNumber(pathA) - getNumber(pathB)
      : themeIndex - otherThemeIndex;
  })
  .map(([filePath, image]) => {
    const theme = findTheme(filePath);
    const themeNumber = getNumber(filePath);
    const id = `${theme.id}-${String(themeNumber).padStart(2, "0")}`;
    const title = artworkTitles[id];

    return {
      id,
      title,
      author: "Học sinh",
      themeId: theme.id,
      themeName: theme.name,
      image,
      imageAlt: `${title} - ${theme.name}`,
    };
  });

export function getArtworksByTheme(themeId) {
  return artworks.filter((artwork) => artwork.themeId === themeId);
}
