import { useState } from "react";
import { ChevronDown, ExternalLink, Play, Video } from "lucide-react";
import { creatorFiles, type CreatorFile } from "@/data/contentCreator";

const ContentCreator = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  // Organizations come first; the media brands (دولاب، كايرو تايم) sit in their
  // own group below them, with extra breathing room instead of a divider.
  const institutions = creatorFiles.filter((file) => file.group !== "brands");
  const brands = creatorFiles.filter((file) => file.group === "brands");

  const renderFile = (file: CreatorFile) => {
    const open = openId === file.id;
    return (
      <div
        key={file.id}
        dir="rtl"
        className={`overflow-hidden rounded-lg border bg-card transition-colors ${
          open ? "col-span-2 border-accent/60 md:col-span-2" : "border-border hover:border-accent/40"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenId(open ? null : file.id)}
          aria-expanded={open}
          aria-controls={`file-${file.id}`}
          className={`relative flex w-full sm:aspect-auto sm:flex-row sm:items-center sm:justify-start sm:gap-4 sm:p-5 sm:text-right ${
            open
              ? "flex-row items-center justify-start gap-3 p-3 text-right"
              : "aspect-square flex-col items-center justify-center gap-1.5 p-2 text-center"
          }`}
        >
          <img
            src={file.logo}
            alt=""
            className={`shrink-0 rounded-md object-cover ring-1 ring-border sm:h-20 sm:w-20 ${
              open ? "h-12 w-12" : "h-16 w-16"
            }`}
          />
          <span className={`min-w-0 sm:flex-1 ${open ? "flex-1" : ""}`}>
            <span className="line-clamp-2 block font-cairo text-sm font-bold leading-tight text-primary sm:text-lg sm:leading-snug sm:line-clamp-none">
              {file.name}
            </span>
            {file.group !== "brands" && (
              <span className="mt-0.5 line-clamp-2 block font-cairo text-[10px] leading-tight text-muted-foreground sm:mt-1 sm:text-xs sm:leading-relaxed sm:line-clamp-none">
                {file.role}
              </span>
            )}
          </span>
          <ChevronDown
            className={`shrink-0 text-muted-foreground transition-transform sm:static sm:h-5 sm:w-5 ${open ? "h-5 w-5" : "absolute left-1.5 top-1.5 h-4 w-4"} ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <div id={`file-${file.id}`} className="border-t border-border p-3 sm:p-5">
            {(() => {
              // Posts come first as one group, then the reels together,
              // so a post and a reel never share a row.
              const posts = file.items.filter((item) => item.ratio !== "9/16");
              const reels = file.items.filter((item) => item.ratio === "9/16");
              const grid = "mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4";
              const card = (item: (typeof file.items)[number], index: number) => {
                // Every post is one card of the same shape; a carousel shows its cover.
                const cover = item.images[0];
                return (
                  <figure key={index} className="col-span-1">
                    <div
                      className={`relative overflow-hidden rounded-md bg-secondary ${
                        item.ratio === "9/16" ? "aspect-[9/16]" : "aspect-[4/5]"
                      }`}
                    >
                      <img src={cover} alt="" loading="lazy" className="h-full w-full object-cover" />
                      {item.play && (
                        <>
                          <span className="absolute inset-0 grid place-items-center">
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-black/45 ring-1 ring-white/60">
                              <Play className="h-4 w-4 fill-current text-white" />
                            </span>
                          </span>
                          <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-full bg-accent px-1.5 py-0.5 font-cairo text-[11px] font-bold leading-none text-accent-foreground shadow-sm">
                            <Video className="h-3 w-3" />
                            ريل
                          </span>
                        </>
                      )}
                      {item.tag && (
                        <span className="absolute left-1.5 top-1.5 rounded-full border border-accent/70 bg-black/55 px-1.5 py-0.5 font-cairo text-[9px] font-bold uppercase leading-none tracking-wide text-accent">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <figcaption className="mt-1.5">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-cairo text-[11px] font-semibold text-accent hover:underline"
                      >
                        البوست الأصلي
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </figcaption>
                  </figure>
                );
              };
              return (
                <>
                  {posts.length > 0 && <div className={grid}>{posts.map(card)}</div>}
                  {reels.length > 0 && (
                    <div className={`${grid} ${posts.length > 0 ? "mt-3 sm:mt-4" : ""}`}>
                      {reels.map(card)}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="content-creator" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-4">
            Content Creator
          </h2>
          <div className="w-20 h-1 accent-gradient mx-auto" />
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-5">
          {institutions.map(renderFile)}
        </div>

        {brands.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 md:gap-5 sm:mt-12">
            {brands.map(renderFile)}
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentCreator;
