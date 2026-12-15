// The organizations she writes for, as files: each one carries its logo,
// its name and her role, and holds that organization's posts and reels.

import afLogo from "@/assets/af-logo.jpg";
import nadiLogo from "@/assets/nadi-logo.jpg";

const afImages = import.meta.glob("/src/assets/af/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const nadiImages = import.meta.glob("/src/assets/nadi/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

const pick = (mods: Record<string, string>, name: string): string => {
  const hit = Object.entries(mods).find(([path]) => path.endsWith(`/${name}.jpg`));
  return hit ? hit[1] : "";
};

export interface WorkItem {
  images: string[];
  href: string;
  ratio: "4/5" | "9/16";
  play?: boolean;
}

export interface CreatorFile {
  id: string;
  name: string;
  role: string;
  logo: string;
  items: WorkItem[];
}

export const creatorFiles: CreatorFile[] = [
  {
    id: "af",
    name: "دار القوات الجوية",
    role: "دوري: كتابة النص والكابشن · الشكل: كاروسيلات، ستاتيك، وريل",
    logo: afLogo,
    items: [
      { images: [pick(afImages, "lussial-01"), pick(afImages, "lussial-02"), pick(afImages, "lussial-03"), pick(afImages, "lussial-04"), pick(afImages, "lussial-05"), pick(afImages, "lussial-06"), pick(afImages, "lussial-07"), pick(afImages, "lussial-08")], href: "https://www.facebook.com/permalink.php?story_fbid=122221767710326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "lorwa")], href: "https://www.facebook.com/permalink.php?story_fbid=122221440644326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "fitness")], href: "https://www.facebook.com/permalink.php?story_fbid=122223982178326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "women-01"), pick(afImages, "women-02"), pick(afImages, "women-03"), pick(afImages, "women-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122227879640326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "reel-activity")], href: "https://www.facebook.com/61559809152700/videos/1269997518176933/", ratio: "9/16", play: true },
      { images: [pick(afImages, "reel-sports")], href: "https://www.facebook.com/reel/1536341588167774/", ratio: "9/16", play: true },
    ],
  },
  {
    id: "nadi",
    name: "دار القوات الجوية - نادى النسور",
    role: "دوري: كتابة النص والكابشن · الشكل: كاروسيلات، ستاتيك، وريل",
    logo: nadiLogo,
    items: [
      { images: [pick(nadiImages, "nadi-01")], href: "https://www.facebook.com/permalink.php?story_fbid=122131841175225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122131551183225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-03")], href: "https://www.facebook.com/permalink.php?story_fbid=122131258869225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122129731683225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-05")], href: "https://www.facebook.com/permalink.php?story_fbid=122128669761225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-06")], href: "https://www.facebook.com/permalink.php?story_fbid=122130963369225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-07")], href: "https://www.facebook.com/permalink.php?story_fbid=122127993717225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-08")], href: "https://www.facebook.com/reel/965100393172363/", ratio: "9/16", play: true },
      { images: [pick(nadiImages, "nadi-09")], href: "https://www.facebook.com/reel/2036993820218275/", ratio: "9/16", play: true },
    ],
  },
];
