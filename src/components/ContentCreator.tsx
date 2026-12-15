import { useEffect, useRef, useState } from "react";
import { creatorBrands, creatorBlocks, type CreatorEmbed } from "@/data/contentCreator";
import "./content-creator.css";

// Facebook's plugin renders at a fixed width, so on a narrow phone the card
// would be clipped. Measure the slot and scale the frame down to fit instead.
const Embed = ({ embed, title }: { embed: CreatorEmbed; title: string }) => {
  const slot = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / 350));
    update();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="cc-embed" ref={slot} style={{ height: `${Math.round(embed.height * scale)}px` }}>
      <iframe
        src={embed.src}
        title={title}
        width="350"
        height={embed.height}
        style={{ width: "350px", height: `${embed.height}px`, transform: `scale(${scale})` }}
        scrolling="no"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        loading="lazy"
      />
    </div>
  );
};

// The organizations she writes for, with her own posts and reels from their
// Facebook pages. The block markup and styling come from the two pages built
// for her, ported onto the site's own structure.
const ContentCreator = () => (
  <section id="content-creator" dir="rtl" className="cc-section">
    <div className="cc-inner">
      <div className="cc-heading">
        <h2 className="cc-title">Content Creator</h2>
        <div className="cc-rule" />
      </div>

      <div className="cc-kicker">
        <span className="cc-bar" />
        <span className="cc-line" />
      </div>

      <p className="cc-brands-label">اشتغلت مع</p>
      <ul className="cc-brands">
        {creatorBrands.map((brand) => (
          <li key={brand}>{brand}</li>
        ))}
      </ul>

      {creatorBlocks.map((block) => (
        <section className="cc-block" key={block.name}>
          <div className="cc-block-head">
            <h3 className="cc-block-title">{block.name}</h3>
            <p className="cc-role">{block.role}</p>
          </div>
          <div className="cc-embeds">
            {block.embeds.map((embed) => (
              <Embed key={embed.src} embed={embed} title={block.name} />
            ))}
          </div>
        </section>
      ))}
    </div>
  </section>
);

export default ContentCreator;
