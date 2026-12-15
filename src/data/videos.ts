// Portfolio videos data
export interface PortfolioItem {
  id: number;
  title: string;
  publication: string;
  date: string;
  description: string;
  videoUrl: string;
  tags: string[];
  featured: boolean;
  duration?: string;
}

export const portfolioVideos: PortfolioItem[] = [
  {
    id: 1,
    title: "حضارة ما قبل الطوفان العظيم ونهاية العالم القديم!",
    publication: "CairoTime",
    date: "Jan 2023",
    duration: "10:47",
    description: "هتعمل إيه لو عرفت إنّ كل التاريخ القديم اللي بتدرسه غلط، وإنّ الإنسان زمان ماكانش مجرد صيّاد بيعيش في الكهوف والغابات، وانه كان صاحب حضارة متطورة ومعقدة جدًّا؟",
    videoUrl: "https://www.youtube.com/watch?v=y8pUg2L7LLw",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 2,
    title: "خوفك من الضلمة سببه جدك!",
    publication: "CairoTime",
    date: "Jun 2023",
    duration: "03:05",
    description: "الورث مش بس أرض وفلوس، الورث ممكن يكون كمان مخاوف، صدمات، قلق، وصراعات نفسية، مالكش أي ذنب فيها.. ويطلع في الآخر إن جدك الله يرحمه ويسامحه هو السبب.",
    videoUrl: "https://www.youtube.com/watch?v=vYY2f-7BA2g",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 3,
    title: "ما لا تعرفه عن الغُراب، المُعلم الأول للإنسان.",
    publication: "CairoTime",
    date: "Jul 2023",
    duration: "04:44",
    description: "عنده وعي وإدراك، وبيصنع أدوات يستخدمها، وحاجات تانية كتير ما تعرفهاش عن الغراب، المُعلّم الأول للإنسان.",
    videoUrl: "https://www.youtube.com/watch?v=Nxt6v0uppgM",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 4,
    title: "مشروع الكتاب الأزرق وحقيقة الكائنات الفضائية اللي بتراقب الأرض!",
    publication: "CairoTime",
    date: "Apr 2023",
    duration: "08:57",
    description: "من حوالي 75 سنة ظهرت أجسام طايرة غريبة عند الحدود بين فرنسا وألمانيا، وبعدها حصلت أحداث وظواهر ملهاش تفسير لحد دلوقتي. اتعملت مشاريع سرية كتير، كان هدفها الأساسي تحليل الظواهر دي وكشف أسرارها، وأشهرهم كان مشروع الكتاب الأزرق، اللي كان هدفه يكشف حقيقة الأجسام الطايرة المجهولة اللي بدأت تظهر في أكتر من مكان. يا ترى هل فعلًا في أطباق طايرة زارت كوكب الأرض؟ وإيه الأسرار اللي بيخفيها مشروع الكتاب الأزرق عن العالم؟.. كل الأسئلة دي وأسئلة تانية هتلاقوا إجابتها في الفيديو.",
    videoUrl: "https://www.youtube.com/watch?v=VlT-HXaF2OU",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 5,
    title: "البوس بيخسس وبيطول العمر.. في اليوم العالمي للبوس اتعرف على فوايده!",
    publication: "CairoTime",
    date: "Jul 2023",
    duration: "05:28",
    description: "البوس عبارة عن لغة تواصل قوية، اتعمل عنه دراسات وأبحاث، واكتشفوا ليه فوايد مهمة، هتعرفها كلها في الفيديو ده.",
    videoUrl: "https://www.youtube.com/watch?v=jo1D9o7dsjs",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 6,
    title: "السياحة المُظلمة | Dark Tourism",
    publication: "CairoTime",
    date: "Sep 2023",
    duration: "05:34",
    description: " أشهر أماكن السياحة المظلمة في العالم!! ",
    videoUrl: "https://www.youtube.com/watch?v=EDbY81xQZ8c",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 7,
    title: "مكان مش مسموحلك تزوره!",
    publication: "CairoTime",
    date: "Mar 2023",
    duration: "05:46",
    description: " أنتاركتيكا.. القارة اللي محدش مسموح له يزورها! أكتر مكان غامض على الأرض، ومخبي أسرار كتير، مساحتها أكتر من 14 مليون كيلو متر مربع، وبتخزن جواها حوالي 90% من جليد الأرض، و70% من المية العذبة. ",
    videoUrl: "https://www.youtube.com/watch?v=w2OHX_mn-6o",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 8,
    title: "الكعب العالي الأحمر كان مصنوع في الأساس للرجالة",
    publication: "CairoTime",
    date: "Mar 2023",
    duration: "03:17",
    description: "الهيلز أو الكعب العالي الأحمر، كان في الاصل موضة للرجالة مش للستات.. لا ومش اي رجالة دي كانت خاصة بالفرسان والملوك والشخصيات المهمة، يعني ماكنش معمول عشان يخلي البنات أطول ولا كان معمول للمشي أصلًا، بالعكس ده اتصمم مخصوص لسبب مش ممكن يُخطر على بال حد.",
    videoUrl: "https://www.youtube.com/watch?v=vRuZetK8jLY",
    tags: ["CairoTime"],
    featured: true,
  },
  {
    id: 9,
    title: "ليه صوابعك مش زي بعضها؟",
    publication: "Break",
    date: "Jun 2022",
    duration: "04:01",
    description: "العلماء قضوا سنين طويلة بيحاولوا يفهموا ليه صوابع الإنسان مش كلها زي بعض.. جربوا يحطوا تصورات ليها لو غيروا أماكنها ويتلاعبوا بالترتيب، لحد ما اكتشفوا أسرار مذهلة هتعرفوها كلها بالتفصيل في الفيديو!",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F742509880271934%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 10,
    title: "كاهنة مصرية قديمة عايشة في جسد طفلة.. تناسخ الأرواح!!",
    publication: "Break",
    date: "May 2022",
    duration: "06:09",
    description: "قصة حياة البريطانية دوروثي إيدي، اللي اتغيرت حياتها تمامًا بسبب تناسخ الأرواح، وإدعائها بإن شخصية مصرية قديمة عايشه في جسمها وبتتكلم بلسانها، وازاي تم إثبات صحة كلامها بأكتر من طريقة.",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F1913863395468926%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 11,
    title: "تعمل ايه لو حد ثبتك بسلاح؟",
    publication: "Break",
    date: "May 2022",
    duration: "03:32",
    description: "مهما كان شكلك، ومهما كانت قوتك، ممكن جدًا تلاقي نفسك متثبت في الشارع من حد بسلاح، وعلشان كده علم النفس قدملنا شوية إستراتيجيات مهمة، هتساعدك تتصرف صح لو اتحطيت في الموقف ده.",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F1485668328556117%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 12,
    title: "أطفال العيون السود.. مين دول؟",
    publication: "Break",
    date: "Apr 2022",
    duration: "04:16",
    description: "أطفال عيونهم سودا وبيطلبوا طلبات غريبة، ولو اتصرفت معاهم غلط، حياتك هتكون في خطر.. مين دول وايه حكايتهم، كل حاجة عنهم هتعرفها في الفيديو ده",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F4893744754069742%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 13,
    title: "ليه البغبغان بيتكلم.. وليه مش كل الطيور زيه؟",
    publication: "Break",
    date: "Jun 2022",
    duration: "03:01",
    description: "العلماء قضوا سنين طويلة بيحاولوا يفهموا ليه صوابع الإنسان مش كلها زي بعض.. جربوا يحطوا تصورات ليها لو غيروا أماكنها ويتلاعبوا بالترتيب، لحد ما اكتشفوا أسرار مذهلة هتعرفوها كلها بالتفصيل في الفيديو!",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F422095743174143%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 14,
    title: "اغرب جريمتين في التاريخ!",
    publication: "Break",
    date: "Apr 2022",
    duration: "03:22",
    description: "جريمتين زي بعض بكل تفاصيلهم، وكمان بنفس الأماكن والأسماء، ولكن الفرق بينهم 157 سنة",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F4919252501477135%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 15,
    title: "قصة الخرزة الزرقاء.. هل فعلًا بتبعد العين؟",
    publication: "Break",
    date: "Aug 2022",
    duration: "03:45",
    description: "الخرزة الزرقاء في الثقافة المصرية، وعلاقتها بالحسد",
    videoUrl: "https://www.facebook.com/plugins/video.php?height=300&href=https%3A%2F%2Fwww.facebook.com%2Fa7mdReeda%2Fvideos%2F583163069983453%2F&show_text=false&width=540&t=0",
    tags: ["Break"],
    featured: true,
  },
  {
    id: 16,
    title: "أجندة نتنياهو الخفية",
    publication: "Elkalamalaeh",
    date: "Dec 2023",
    duration: "00:59",
    description: "نتنياهو عنده أجندة خفية ورا كل اللي بيحصل في غزة، واللي بسببها مصمم يكمل في الحرب للنهاية، لحد ما يحقق كل أهدافه وخططه",
    videoUrl: "https://www.instagram.com/reel/C1SrycXN8Pf/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
    {
    id: 17,
    title: "الماية متعديش عالعطشان",
    publication: "Elkalamalaeh",
    date: "Dec 2023",
    duration: "01:09",
    description: "الماية اللي المفروض متعديش عالعطشان، جت لحد فلسطين واتاخدت منهم، وللأسف أزمة الفلسطينيين مع الماية مش جديدة ولا بدأت مع أحداث 7 أكتوبر.. إستهلاك فلسطينيين الضفة الغربية للماية في اليوم للفرد الواحد أقل بكتير من اللي منظمة الصحة العالمية حددته، وبيشتروها من إسرائيل بأضعاف تمنها، وفي غزة الوضع أصعب بكتير",
    videoUrl: "https://www.instagram.com/reel/C0Zq9kkL5pJ/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  {
    id: 18,
    title: "مين اللي ورا جيفري إبستين؟",
    publication: "Elkalamalaeh",
    date: "Nov 2023",
    duration: "01:09",
    description: "فتح ملف جيفري إبستين من تاني، ومحاولة لكشف الستار عن الغموض اللي بيدور حوالين قضيته، والمتورطين معاه في أفعاله الإجرامية",
    videoUrl: "https://www.instagram.com/reel/Cz4hgKzrCTB/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  {
    id: 19,
    title: "سرقة الجلود في مقابر الأرقام",
    publication: "Elkalamalaeh",
    date: "Nov 2023",
    duration: "01:34",
    description: "إسرائيل عندها أكبر بنك للجلد البشري في العالم، وفي نفس الوقت معندهاش ولا متبرع واحد، والسر في مقابر الأرقام اللي بيدفنوا فيها جثث الفلسطينيين",
    videoUrl: "https://www.instagram.com/reel/C0FezSXNzBT/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  {
    id: 20,
    title: "أغبى خطة تجسس في التاريخ!",
    publication: "Elkalamalaeh",
    date: "Apr 2024",
    duration: "01:00",
    description: "أغبى خطة تجسس في التاريخ، اتعملت في الستينات، وللأسف بطلتها كانت قطة صغيرة؛ كلفت المخابرات الأمريكية 20 مليون دولار، بس اللي حصل بعد كده كان كارثي",
    videoUrl: "https://www.instagram.com/reel/C5_t987r55h/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  {
    id: 21,
    title: "شركة آبل سبب في طلاق زوجين",
    publication: "Elkalamalaeh",
    date: "Jul 2024",
    duration: "00:42",
    description: "راجل بريطاني رفع قضية على شركة آبل، علشان كشفت خيانته اللي كان مخبيها بقاله سنين، وعاوزهم يدفعوله 6 ونص مليون دولار تعويض عن طلاقه",
    videoUrl: "https://www.instagram.com/reel/C9xVS3cN10O/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  {
    id: 22,
    title: "خطر جديد بيهدد بنات مصر",
    publication: "Elkalamalaeh",
    date: "Apr 2025",
    duration: "01:15",
    description: "كارثة جديدة بتهدد بنات مصر، بسبب الذكاء الإصطناعي؛ فيديوهات مفبركة، وإبتزاز بأساليب مرعبة، والضحايا بيزيدوا كل يوم",
    videoUrl: "https://www.instagram.com/reel/DH52_y-sMTk/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  {
    id: 23,
    title: "أزمة في الحرم بسبب تيكتوكر",
    publication: "Elkalamalaeh",
    date: "Mar 2025",
    duration: "01:04",
    description: "تيكتوكر مصري يخترق صحن الكعبة علشان ياخد لقطة، ويفضح نفسه بفيديو ممكن يدخله في مشاكل قانونية كبيرة",
    videoUrl: "https://www.instagram.com/reel/DHlX_IjN6iq/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  
  {
    id: 24,
    title: "انت متراقب جوا بيتك",
    publication: "Elkalamalaeh",
    date: "Apr 2025",
    duration: "00:38",
    description: "الكاميرا اللي في بيتك ممكن تكون بتصورك وانت مش واخد بالك.. هاكرز بيخترقوا الكاميرات بطرق خبيثة، وبيبيعوا الفيديوهات على تليجرام، والمصيبة ان أغلب الضحايا من دول الخليج",
    videoUrl: "https://www.instagram.com/reel/DIBhcqAtduM/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },
  
  {
    id: 25,
    title: "المسجد الأقصى في خطر",
    publication: "Elkalamalaeh",
    date: "Feb 2025",
    duration: "00:51",
    description: "كارثة حقيقية بتحصل تحت المسجد الأقصى، في الوقت اللي العالم كله مركز مع ترامب وغزة",
    videoUrl: "https://www.instagram.com/reel/DGWKQi0tmr0/embed",
    tags: ["Elkalamalaeh"],
    featured: true,
  },

  {
    id: 26,
    title: "الفيلم اللي كان بيصنع أحلام الأطفال… كان كابوس حقيقي لبعض أبطاله",
    publication: "Historia",
    date: "Nov 2026",
    duration: "01:52",
    description: "حروق، تسمم، وأسرار مظلمة ورا واحد من أشهر أفلام هوليوود!",
    videoUrl: "https://www.instagram.com/reel/DfphkujBBSU/",
    tags: ["Historia"],
    featured: true,
  },
  {
    id: 27,
    title: "فاكر إن حجة «أصلي كنت تعبان» مبتكرة؟",
    publication: "Historia",
    date: "Aug 2026",
    duration: "01:23",
    description: "استنى لما تعرف المصريين القدماء كانوا بيزوّغوا من الشغل ازاي",
    videoUrl: "https://www.instagram.com/reel/Db5-Qw2gTc3/",
    tags: ["Historia"],
    featured: true,
  },
  {
    id: 28,
    title: "البركان دفن بومبي… والـDNA فضح أكاذيب عمرها 2000 سنة",
    publication: "Historia",
    date: "Dec 2026",
    duration: "02:05",
    description: "البركان دفن بومبي… والـDNA فضح أكاذيب عمرها 2000 سنة",
    videoUrl: "https://www.instagram.com/reel/DgfluukB6nC/",
    tags: ["Historia"],
    featured: true,
  },
  {
    id: 29,
    title: "30 سنة والشرطة بتدور على هوية طفلة مجهولة… لحد ما خناقة عادية كشفت السر",
    publication: "Historia",
    date: "Nov 2026",
    duration: "01:48",
    description: "والصدمة الحقيقية؟ إن الإجابة كانت جوه بيت أهلها طول السنين دي!",
    videoUrl: "https://www.instagram.com/reel/DgIan1LhXcL/",
    tags: ["Historia"],
    featured: true,
  },
  {
    id: 30,
    title: "3 وجبات في اليوم… قاعدة جسمك حطّها؟",
    publication: "Historia",
    date: "Sep 2026",
    duration: "02:11",
    description: "ولا عادة التاريخ والتسويق أقنعونا إنها الطبيعي؟ الفطار والغدا والعشا… يمكن الحكاية وراهم أكبر من مجرد جوع.",
    videoUrl: "https://www.instagram.com/reel/DdrX5p0oX8m/",
    tags: ["Historia"],
    featured: true,
  },
  {
    id: 31,
    title: "Draft 22: إنت الشرير في رواية أحدهم",
    publication: "Dolab",
    date: "Jun 2026",
    duration: "01:08",
    description: "الشرير اللي مقتنع إنه بيعمل الصح — من سيرسي لانستر لسؤال: لو كنت مكانه، كنت هتعمل إيه؟",
    videoUrl: "https://www.instagram.com/reel/DZ-NnAjDHEX/",
    tags: ["Dolab"],
    featured: false,
  },
  {
    id: 32,
    title: "Draft 25: ماتحشيش.. كلام لمصلحتك وانت بتكتب سيناريو!",
    publication: "Dolab",
    date: "Jul 2026",
    duration: "00:58",
    description: "لو شلت المشهد ده، إيه اللي هيحصل؟ قاعدة تقيس بيها كل مشهد في سيناريوك.",
    videoUrl: "https://www.instagram.com/reel/DaahLMhKmU_/",
    tags: ["Dolab"],
    featured: false,
  },
  {
    id: 33,
    title: "Draft 27: قصر وهات من الآخر",
    publication: "Dolab",
    date: "Jul 2026",
    duration: "01:24",
    description: "مش لازم تسرد الأحداث بالترتيب — الحكاية اللي بتبدأ من نهايتها، زي The Life of Chuck.",
    videoUrl: "https://www.instagram.com/reel/Dasj2aYAHEE/",
    tags: ["Dolab"],
    featured: false,
  },
  {
    id: 34,
    title: "Draft 28: ماتغيرش قرار بطلك بسهولة",
    publication: "Dolab",
    date: "Jul 2026",
    duration: "01:24",
    description: "الشخصية اللي بتتصرف غصب عنك — من مايكل كورليوني لسؤال: هي مين، ومأزومة بإيه؟",
    videoUrl: "https://www.instagram.com/reel/Da0SPYUjL39/",
    tags: ["Dolab"],
    featured: false,
  },
];


// Utility functions for video handling
const getYouTubeVideoId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export const formatVideoUrl = (url: string): string => {
  if (!url) return '';
  
  // YouTube URLs
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    const videoId = getYouTubeVideoId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  }
  
  // Facebook URLs
  if (url.includes('facebook.com') || url.includes('fb.watch')) {
    const fbMatch = url.match(/(?:facebook\.com\/.*\/videos\/|fb\.watch\/)(\d+)/);
    return fbMatch ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=560` : url;
  }
  
  // Instagram URLs
  if (url.includes('instagram.com')) {
    if (url.includes('/reel/')) {
      const reelId = url.split('/reel/')[1]?.split('/')[0];
      return reelId ? `https://www.instagram.com/reel/${reelId}/embed/` : url;
    }
    if (url.includes('/p/')) {
      const postId = url.split('/p/')[1]?.split('/')[0];
      return postId ? `https://www.instagram.com/p/${postId}/embed/` : url;
    }
    return url;
  }
  
  // Vimeo URLs
  if (url.includes('vimeo.com')) {
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    return vimeoMatch ? `https://player.vimeo.com/video/${vimeoMatch[1]}` : url;
  }
  
  return url.includes('/embed/') ? url : url;
};

export const getVideoPlatform = (url: string): string => {
  const platformMap: Record<string, string> = {
    'youtube.com': 'YouTube',
    'youtu.be': 'YouTube',
    'facebook.com': 'Facebook',
    'fb.watch': 'Facebook',
    'instagram.com': 'Instagram',
    'vimeo.com': 'Vimeo'
  };
  
  return Object.entries(platformMap).find(([key]) => url.includes(key))?.[1] || 'Video';
};

export const getFallbackThumbnail = (): string => {
  return 'bg-gray-600';
};

// Poster image used behind a video embed when the player cannot load
export const getPosterUrl = (url: string): string | null => {
  if (!url) return null;
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    const id = getYouTubeVideoId(url);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  }
  return null;
};
