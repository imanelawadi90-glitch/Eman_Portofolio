// Content creator section: the organizations she writes for, with her own
// posts and reels embedded from their Facebook pages.

export interface CreatorEmbed {
  src: string;
  height: number;
}

export interface CreatorBlock {
  name: string;
  role: string;
  embeds: CreatorEmbed[];
}

export const creatorBrands: string[] = [
  "دار القوات الجوية",
  "دار القوات الجوية - نادى النسور",
  "متحف القوات الجوية المصرية",
  "المستشفى الجوى التخصصى",
  "مستشفى الجوى العام",
  "مركز البحوث الطبية والطب التجديدي - Ecrrm",
  "Egypt Genome - جينوم مصر",
  "مركز النسور لذوي الهمم-زايد الطبي",
  "مركز الإشراق الطبي لذوي الاحتياجات الخاصة",
];

export const creatorBlocks: CreatorBlock[] = [
  {
    name: "دار القوات الجوية",
    role: "دوري: كتابة النص والكابشن · الشكل: كاروسيلات، ستاتيك، وريل",
    embeds: [
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122221767710326971%26id%3D61559809152700&width=350&show_text=true&height=540", height: 540 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122221440644326971%26id%3D61559809152700&width=350&show_text=true&height=637", height: 637 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122223982178326971%26id%3D61559809152700&width=350&show_text=true&height=655", height: 655 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122227879640326971%26id%3D61559809152700&width=350&show_text=true&height=598", height: 598 },
      { src: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2F61559809152700%2Fvideos%2F1269997518176933%2F&width=350&show_text=true&height=896", height: 896 },
      { src: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1536341588167774%2F&width=350&show_text=true&height=896", height: 896 },
    ],
  },
  {
    name: "دار القوات الجوية - نادى النسور",
    role: "دوري: كتابة النص والكابشن · الشكل: كاروسيلات، ستاتيك، وريل",
    embeds: [
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122131841175225717%26id%3D61586771514160&width=350&show_text=true&height=668", height: 668 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122131551183225717%26id%3D61586771514160&width=350&show_text=true&height=600", height: 600 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122131258869225717%26id%3D61586771514160&width=350&show_text=true&height=704", height: 704 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122129731683225717%26id%3D61586771514160&width=350&show_text=true&height=581", height: 581 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122128669761225717%26id%3D61586771514160&width=350&show_text=true&height=633", height: 633 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122130963369225717%26id%3D61586771514160&width=350&show_text=true&height=594", height: 594 },
      { src: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D122127993717225717%26id%3D61586771514160&width=350&show_text=true&height=614", height: 614 },
      { src: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F965100393172363%2F&width=350&show_text=true&height=796", height: 796 },
      { src: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2036993820218275%2F&width=350&show_text=true&height=829", height: 829 },
    ],
  },
];
