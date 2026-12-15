// The organizations she writes for, as files: each one carries its logo,
// its name and her role, and holds that organization's posts and reels.

import afLogo from "@/assets/af-logo.jpg";
import nadiLogo from "@/assets/nadi-logo.jpg";
import museumLogo from "@/assets/museum-logo.jpg";
import specLogo from "@/assets/spec-logo.jpg";
import genLogo from "@/assets/gen-logo.jpg";

const afImages = import.meta.glob("/src/assets/af/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const nadiImages = import.meta.glob("/src/assets/nadi/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const museumImages = import.meta.glob("/src/assets/museum/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const specImages = import.meta.glob("/src/assets/spec/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const genImages = import.meta.glob("/src/assets/gen/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

const pick = (mods: Record<string, string>, name: string): string => {
  const hit = Object.entries(mods).find(([path]) => path.endsWith(`/${name}.jpg`));
  return hit ? hit[1] : "";
};

export interface WorkItem {
  images: string[];
  href: string;
  ratio: "4/5" | "9/16";
  play?: boolean;
  tag?: string;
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
    role: "Content Strategist, Copywriter & Scriptwriter",
    logo: afLogo,
    items: [
      { images: [pick(afImages, "women-01"), pick(afImages, "women-02"), pick(afImages, "women-03"), pick(afImages, "women-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122227879640326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "lorwa")], href: "https://www.facebook.com/permalink.php?story_fbid=122221440644326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "mirage")], href: "https://www.facebook.com/permalink.php?story_fbid=122227271804326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "lussial-01"), pick(afImages, "lussial-02"), pick(afImages, "lussial-03"), pick(afImages, "lussial-04"), pick(afImages, "lussial-05"), pick(afImages, "lussial-06"), pick(afImages, "lussial-07"), pick(afImages, "lussial-08")], href: "https://www.facebook.com/permalink.php?story_fbid=122221767710326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "fitness")], href: "https://www.facebook.com/permalink.php?story_fbid=122223982178326971&id=61559809152700", ratio: "4/5" },
      { images: [pick(afImages, "reel-activity")], href: "https://www.facebook.com/61559809152700/videos/1269997518176933/", ratio: "9/16", play: true },
    ],
  },
  {
    id: "nadi",
    name: "دار القوات الجوية - نادى النسور",
    role: "Content Strategist, Copywriter & Scriptwriter",
    logo: nadiLogo,
    items: [
      { images: [pick(nadiImages, "nadi-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122129731683225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-03")], href: "https://www.facebook.com/permalink.php?story_fbid=122131258869225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122131551183225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-06")], href: "https://www.facebook.com/permalink.php?story_fbid=122130963369225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-07")], href: "https://www.facebook.com/permalink.php?story_fbid=122127993717225717&id=61586771514160", ratio: "4/5" },
      { images: [pick(nadiImages, "nadi-08")], href: "https://www.facebook.com/reel/965100393172363/", ratio: "9/16", play: true },
      { images: [pick(nadiImages, "nadi-09")], href: "https://www.facebook.com/reel/2036993820218275/", ratio: "9/16", play: true },
    ],
  },
  {
    id: "museum",
    name: "متحف القوات الجوية المصرية",
    role: "Content Strategist, Copywriter & Scriptwriter",
    logo: museumLogo,
    items: [
      { images: [pick(museumImages, "m-01")], href: "https://www.facebook.com/permalink.php?story_fbid=1409212091255357&id=100064997371685", ratio: "4/5" },
      { images: [pick(museumImages, "m-02")], href: "https://www.facebook.com/permalink.php?story_fbid=1407567934753106&id=100064997371685", ratio: "4/5" },
      { images: [pick(museumImages, "m-03")], href: "https://www.facebook.com/permalink.php?story_fbid=1388671329976100&id=100064997371685", ratio: "4/5" },
      { images: [pick(museumImages, "m-04")], href: "https://www.facebook.com/permalink.php?story_fbid=1375162951326938&id=100064997371685", ratio: "4/5" },
      { images: [pick(museumImages, "m-05")], href: "https://www.facebook.com/permalink.php?story_fbid=1374341448075755&id=100064997371685", ratio: "4/5" },
      { images: [pick(museumImages, "m-07")], href: "https://www.facebook.com/permalink.php?story_fbid=1356051919904708&id=100064997371685", ratio: "4/5" },
      { images: [pick(museumImages, "m-06")], href: "https://www.facebook.com/permalink.php?story_fbid=1365851158924784&id=100064997371685", ratio: "9/16", play: true, tag: "Scriptwriter" },
      { images: [pick(museumImages, "m-08")], href: "https://www.facebook.com/reel/1076735954701597", ratio: "9/16", play: true, tag: "Scriptwriter" },
    ],
  },
  {
    id: "spec",
    name: "المستشفى الجوى التخصصى",
    role: "Content Strategist, Copywriter & Scriptwriter",
    logo: specLogo,
    items: [
      { images: [pick(specImages, "spec-01")], href: "https://www.facebook.com/permalink.php?story_fbid=122138076855220667&id=61586620026473", ratio: "4/5" },
      { images: [pick(specImages, "spec-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122125094721220667&id=61586620026473", ratio: "4/5" },
      { images: [pick(specImages, "spec-03")], href: "https://www.facebook.com/permalink.php?story_fbid=122141233833220667&id=61586620026473", ratio: "4/5" },
    ],
  },
  {
    id: "gen",
    name: "مستشفى الجوى العام",
    role: "Content Strategist, Copywriter & Scriptwriter",
    logo: genLogo,
    items: [
      { images: [pick(genImages, "gen-01")], href: "https://www.facebook.com/permalink.php?story_fbid=122128083735223505&id=61586705154878", ratio: "4/5" },
      { images: [pick(genImages, "gen-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122128768071223505&id=61586705154878", ratio: "4/5" },
      { images: [pick(genImages, "gen-03")], href: "https://www.facebook.com/permalink.php?story_fbid=122129395071223505&id=61586705154878", ratio: "4/5" },
      { images: [pick(genImages, "gen-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122128919181223505&id=61586705154878", ratio: "4/5" },
    ],
  },
];
