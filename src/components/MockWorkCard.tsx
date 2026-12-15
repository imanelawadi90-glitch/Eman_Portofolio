import { memo } from "react";
import { Badge } from "@/components/ui/badge";
import mockThumb from "@/assets/mock-dolab-draft22.jpg";
import type { PortfolioItem } from "@/data/videos";

// Mock only: one card in the "work card" shape, so she can compare it with the
// cards beside it. Thumbnail, category above the client, the client, one real
// number, and what she did on it. Not wired to the rest of the section.
const MockWorkCard = memo(({ item }: { item: PortfolioItem }) => (
  <a
    href={item.videoUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-editorial animate-fade-in"
  >
    <div className="relative aspect-[4/5] overflow-hidden bg-primary">
      <img
        src={mockThumb}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>

    <div className="flex flex-1 flex-col gap-5 p-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          ريلز
        </p>
        <h3 className="mt-1.5 font-playfair text-xl font-semibold text-primary transition-colors group-hover:text-accent">
          دولاب
        </h3>
      </div>

      <div>
        <p className="font-playfair text-4xl font-bold leading-none text-accent">142</p>
        <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-muted-foreground">
          لايك
        </p>
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        {["سكريبت", "تعليمي", "سلسلة"].map((tag) => (
          <Badge key={tag} variant="outline" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  </a>
));

MockWorkCard.displayName = "MockWorkCard";

export default MockWorkCard;
