// Written work data — carousels and statics
// Each piece keeps the post's own headline, the account it was written for,
// the format, the publication date and the link to the original post.
// No summaries or descriptions: the card carries only what the post itself says.
export interface WrittenPiece {
  id: number;
  title: string;
  publication: string;
  date: string;
  format: "carousel" | "static";
  slideCount?: number;
  postUrl: string;
}

export const writtenPieces: WrittenPiece[] = [
  // Dolab — newest first
  {
    id: 1,
    title: "٥ أسرار في كتابة ال K-Drama",
    publication: "Dolab",
    date: "Oct 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DemXyXzDCVR/",
  },
  {
    id: 2,
    title: "دليلك السريع لكتابة Micro Drama تشد من أول حلقة",
    publication: "Dolab",
    date: "Oct 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DeCUAXRjIkR/",
  },
  {
    id: 3,
    title: "إزاي تفصيلة ملهاش قيمة.. ممكن تغيّر نهاية فيلم بالكامل؟",
    publication: "Dolab",
    date: "Sep 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/Ddw7ivXDB0z/",
  },
  {
    id: 4,
    title: "٥ أفلام استخدمت الـ Time Limit لصناعة التوتر",
    publication: "Dolab",
    date: "Sep 2026",
    format: "carousel",
    slideCount: 9,
    postUrl: "https://www.instagram.com/p/DdeMnAdjAfQ/",
  },
  {
    id: 5,
    title: "5 أعمال حبست أبطالها في مكان واحد",
    publication: "Dolab",
    date: "Sep 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DdT7coHDn2s/",
  },
  {
    id: 6,
    title: "٥ أفلام طبقت قاعدة Want vs Need في كتابة السيناريو",
    publication: "Dolab",
    date: "Aug 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DcWIZMMjK3s/",
  },
  {
    id: 7,
    title: "5 أفلام غيرت مفهوم ال plot twist في السنيما",
    publication: "Dolab",
    date: "Aug 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DcEGy3MjBhi/",
  },
  {
    id: 8,
    title: "٣ تريكات لكريستوفر نولان في كتابة السيناريو",
    publication: "Dolab",
    date: "Jul 2026",
    format: "carousel",
    slideCount: 7,
    postUrl: "https://www.instagram.com/p/DbDzy2jjOvX/",
  },
  {
    id: 9,
    title: "كيف نجح مسلسل DARK في بناء واحدة من أعقد الحبكات الدرامية؟",
    publication: "Dolab",
    date: "Jun 2026",
    format: "carousel",
    slideCount: 7,
    postUrl: "https://www.instagram.com/p/DZXkrf5DChX/",
  },
  {
    id: 10,
    title: "كيف غير مسلسل MINDHUNTER مفهوم الأكشن في الدراما؟",
    publication: "Dolab",
    date: "Jun 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DZP8wuhDMTb/",
  },
  {
    id: 11,
    title: "ما سر النجاح الكبير لمسلسل تشيرنوبل؟",
    publication: "Dolab",
    date: "Jun 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DZFlypZjD9P/",
  },
  // CairoTime — newest first
  {
    id: 12,
    title: "مين اللي ورا تطبيق الخرائط Waze؟",
    publication: "CairoTime",
    date: "Nov 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/DfXaTCzDX-i/",
  },
  {
    id: 13,
    title: "ليه هتلر رمز للعار.. وفيكتوريا رمز للمجد؟",
    publication: "CairoTime",
    date: "Oct 2026",
    format: "carousel",
    slideCount: 7,
    postUrl: "https://www.instagram.com/p/DfKe-Q4jTPm/",
  },
  {
    id: 14,
    title: "إزاي السياسة بتشكل كل حاجة في حياتك؟",
    publication: "CairoTime",
    date: "Oct 2026",
    format: "carousel",
    slideCount: 9,
    postUrl: "https://www.instagram.com/p/DfF0xNpDUQz/",
  },
  {
    id: 15,
    title: "وجه التشابه بين الممالك الصليبية والمشروع الصهيوني",
    publication: "CairoTime",
    date: "Oct 2026",
    format: "carousel",
    slideCount: 8,
    postUrl: "https://www.instagram.com/p/Dew6NVtDdK4/",
  },
];

export const getFormatLabel = (piece: WrittenPiece): string => {
  if (piece.format === "carousel") {
    return piece.slideCount ? `Carousel · ${piece.slideCount} slides` : "Carousel";
  }
  return "Static post";
};
