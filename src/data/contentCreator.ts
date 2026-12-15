// The organizations she writes for, as files: each one carries its logo,
// its name and her role, and holds that organization's posts and reels.

import afLogo from "@/assets/af-logo.jpg";
import nadiLogo from "@/assets/nadi-logo.jpg";
import museumLogo from "@/assets/museum-logo.jpg";
import specLogo from "@/assets/spec-logo.jpg";
import genLogo from "@/assets/gen-logo.jpg";
import ecrrmLogo from "@/assets/ecrrm-logo.jpg";
import genomeLogo from "@/assets/genome-logo.jpg";
import eshraqLogo from "@/assets/eshraq-logo.jpg";
import nosourLogo from "@/assets/nosour-logo.jpg";
import cairotimetvLogo from "@/assets/cairotimetv-logo.jpg";
import dolabLogo from "@/assets/dolab-logo.jpg";

const afImages = import.meta.glob("/src/assets/af/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const nadiImages = import.meta.glob("/src/assets/nadi/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const museumImages = import.meta.glob("/src/assets/museum/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const specImages = import.meta.glob("/src/assets/spec/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const genImages = import.meta.glob("/src/assets/gen/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const ecrrmImages = import.meta.glob("/src/assets/ecrrm/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const genomeImages = import.meta.glob("/src/assets/genome/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const eshraqImages = import.meta.glob("/src/assets/eshraq/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const nosourImages = import.meta.glob("/src/assets/nosour/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const cairotimetvImages = import.meta.glob("/src/assets/cairotimetv/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const dolabImages = import.meta.glob("/src/assets/dolab/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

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
  // "brands" marks the media-brand files that sit in their own group below
  // the organizations, with extra breathing room between the two groups.
  group?: "brands";
}

export const creatorFiles: CreatorFile[] = [
  {
    id: "af",
    name: "دار القوات الجوية",
    role: "Content Strategist & Copywriter",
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
    role: "Content Strategist & Copywriter",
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
    role: "Content Strategist & Copywriter",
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
    role: "Content Strategist & Copywriter",
    logo: genLogo,
    items: [
      { images: [pick(genImages, "gen-01")], href: "https://www.facebook.com/permalink.php?story_fbid=122128083735223505&id=61586705154878", ratio: "4/5" },
      { images: [pick(genImages, "gen-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122128768071223505&id=61586705154878", ratio: "4/5" },
      { images: [pick(genImages, "gen-03")], href: "https://www.facebook.com/permalink.php?story_fbid=122129395071223505&id=61586705154878", ratio: "4/5" },
      { images: [pick(genImages, "gen-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122128919181223505&id=61586705154878", ratio: "4/5" },
    ],
  },
  {
    id: "ecrrm",
    name: "مركز البحوث الطبية والطب التجديدي - Ecrrm",
    role: "Content Strategist & Copywriter",
    logo: ecrrmLogo,
    items: [
      { images: [pick(ecrrmImages, "e-01")], href: "https://www.facebook.com/permalink.php?story_fbid=122130856149265590&id=61587967727582", ratio: "4/5" },
      { images: [pick(ecrrmImages, "e-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122130374505265590&id=61587967727582", ratio: "4/5" },
      { images: [pick(ecrrmImages, "e-03")], href: "https://www.facebook.com/permalink.php?story_fbid=122130168387265590&id=61587967727582", ratio: "4/5" },
      { images: [pick(ecrrmImages, "e-04")], href: "https://www.facebook.com/permalink.php?story_fbid=122129378895265590&id=61587967727582", ratio: "4/5" },
      { images: [pick(ecrrmImages, "e-05")], href: "https://www.facebook.com/permalink.php?story_fbid=122127939867265590&id=61587967727582", ratio: "4/5" },
    ],
  },
  {
    id: "genome",
    name: "Egypt Genome - جينوم مصر",
    role: "Content Strategist, Copywriter & Scriptwriter",
    logo: genomeLogo,
    items: [
      { images: [pick(genomeImages, "g-01")], href: "https://www.facebook.com/permalink.php?story_fbid=122266860176116185&id=61553485555592", ratio: "4/5" },
      { images: [pick(genomeImages, "g-02")], href: "https://www.facebook.com/permalink.php?story_fbid=122259360632116185&id=61553485555592", ratio: "4/5" },
      { images: [pick(genomeImages, "g-03")], href: "https://www.facebook.com/permalink.php?story_fbid=pfbid06BT9crd4SQZqcn9GvrRg4zXAbuB5fru1p2mv31m7XAvhqWYvZYnKXVKaXRzCT4awl&id=61553485555592", ratio: "4/5" },
      { images: [pick(genomeImages, "g-04")], href: "https://www.facebook.com/permalink.php?story_fbid=pfbid02eEkcQ45vW3n7WjVGC66EbxrbEVPgb4y1PbG6PJdUFuE5Gy4LKBBdvjtDoEs7m2kwl&id=61553485555592", ratio: "4/5" },
      { images: [pick(genomeImages, "g-05")], href: "https://www.facebook.com/permalink.php?story_fbid=122264278196116185&id=61553485555592", ratio: "4/5" },
      { images: [pick(genomeImages, "g-06")], href: "https://www.facebook.com/permalink.php?story_fbid=pfbid0p2D8MaE9aY5RZ4o8JooTQ8UEGmbCWcYGUfUbpSmGRBUPUE5jVhRNpDyurpfJkenul&id=61553485555592", ratio: "4/5" },
      { images: [pick(genomeImages, "g-07")], href: "https://www.facebook.com/reel/1669344577447370", ratio: "9/16", play: true, tag: "Scriptwriter" },
    ],
  },
  {
    id: "nosour",
    name: "مركز النسور لذوي الهمم-زايد الطبي",
    role: "Content Strategist & Copywriter",
    logo: nosourLogo,
    items: [
      { images: [pick(nosourImages, "n-01")], href: "https://www.facebook.com/permalink.php?story_fbid=1578543700980023&id=100064732237048", ratio: "4/5" },
      { images: [pick(nosourImages, "n-02")], href: "https://www.facebook.com/permalink.php?story_fbid=1563592909141769&id=100064732237048", ratio: "4/5" },
      { images: [pick(nosourImages, "n-03")], href: "https://www.facebook.com/permalink.php?story_fbid=1538132855021108&id=100064732237048", ratio: "4/5" },
      { images: [pick(nosourImages, "n-04")], href: "https://www.facebook.com/permalink.php?story_fbid=1551692720331788&id=100064732237048", ratio: "4/5" },
      { images: [pick(nosourImages, "n-05")], href: "https://www.facebook.com/permalink.php?story_fbid=1616709833830076&id=100064732237048", ratio: "4/5" },
      { images: [pick(nosourImages, "n-06")], href: "https://www.facebook.com/permalink.php?story_fbid=1596175922550134&id=100064732237048", ratio: "4/5" },
    ],
  },
  {
    id: "eshraq",
    name: "مركز الإشراق الطبي لذوي الاحتياجات الخاصة",
    role: "Content Strategist & Copywriter",
    logo: eshraqLogo,
    items: [
      { images: [pick(eshraqImages, "s-01")], href: "https://www.facebook.com/permalink.php?story_fbid=1421420360005613&id=100064129868050", ratio: "4/5" },
      { images: [pick(eshraqImages, "s-02")], href: "https://www.facebook.com/permalink.php?story_fbid=1417155243765458&id=100064129868050", ratio: "4/5" },
      { images: [pick(eshraqImages, "s-03")], href: "https://www.facebook.com/permalink.php?story_fbid=1414612477353068&id=100064129868050", ratio: "4/5" },
      { images: [pick(eshraqImages, "s-04")], href: "https://www.facebook.com/permalink.php?story_fbid=1442647874549528&id=100064129868050", ratio: "4/5" },
      { images: [pick(eshraqImages, "s-05")], href: "https://www.facebook.com/permalink.php?story_fbid=1399724598841856&id=100064129868050", ratio: "4/5" },
    ],
  },
  {
    id: "dolab",
    name: "Dolab - دولاب",
    role: "Content Strategist & Copywriter",
    logo: dolabLogo,
    group: "brands",
    items: [
      { images: [pick(dolabImages, "d-nolan")], href: "https://www.instagram.com/p/DbDzy2jjOvX/", ratio: "4/5" },
      { images: [pick(dolabImages, "d-dark")], href: "https://www.instagram.com/p/DZXkrf5DChX/", ratio: "4/5" },
      { images: [pick(dolabImages, "d-chernobyl")], href: "https://www.instagram.com/p/DZFlypZjD9P/", ratio: "4/5" },
      { images: [pick(dolabImages, "d-plot")], href: "https://www.instagram.com/p/DcEGy3MjBhi/", ratio: "4/5" },
      { images: [pick(dolabImages, "d-oneplace")], href: "https://www.instagram.com/p/DdT7coHDn2s/", ratio: "4/5" },
      { images: [pick(dolabImages, "d-kdrama")], href: "https://www.instagram.com/p/DemXyXzDCVR/", ratio: "4/5" },
    ],
  },
  {
    id: "cairotimetv",
    name: "Cairo Time - كايرو تايم",
    role: "Content Strategist & Copywriter",
    logo: cairotimetvLogo,
    group: "brands",
    items: [
      { images: [pick(cairotimetvImages, "ct-politics")], href: "https://www.instagram.com/p/DfF0xNpDUQz/", ratio: "4/5" },
      { images: [pick(cairotimetvImages, "ct-crusades")], href: "https://www.instagram.com/p/Dew6NVtDdK4/", ratio: "4/5" },
      { images: [pick(cairotimetvImages, "ct-history")], href: "https://www.instagram.com/p/DfKe-Q4jTPm/", ratio: "4/5" },
      { images: [pick(cairotimetvImages, "ct-waze")], href: "https://www.instagram.com/p/DfXaTCzDX-i/", ratio: "4/5" },
    ],
  },
];
