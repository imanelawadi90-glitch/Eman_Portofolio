import { memo } from "react";
import { Layers, ArrowUpRight } from "lucide-react";
import { writtenPieces, getFormatLabel, type WrittenPiece } from "@/data/written";

// One written piece: the post's own headline, the account, the format, the date
// and the link to the post. Nothing else is written onto the card.
const WrittenPieceCard = memo(({ piece, index }: { piece: WrittenPiece; index: number }) => (
  <a
    href={piece.postUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-full flex-col rounded-lg border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-editorial animate-fade-in"
    style={{ animationDelay: `${index * 0.05}s` }}
  >
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <Layers className="h-3.5 w-3.5" />
        {getFormatLabel(piece)}
      </span>
      <span>{piece.date}</span>
    </div>

    <h3
      dir="rtl"
      className="mt-5 flex-1 text-right text-lg font-semibold leading-relaxed text-primary transition-colors group-hover:text-accent sm:text-xl"
    >
      {piece.title}
    </h3>

    <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
      <span className="text-muted-foreground">
        <span className="font-medium text-foreground">{piece.publication}</span>
        <span className="mx-1">·</span>
        Instagram
      </span>
      <span className="inline-flex items-center gap-1 font-medium text-accent">
        Open the post
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </div>
  </a>
));

WrittenPieceCard.displayName = "WrittenPieceCard";

const WrittenWork = () => {
  return (
    <section id="written" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-4">
            Writing
          </h2>
          <div className="w-20 h-1 accent-gradient mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center">
            Carousels and posts I wrote for the accounts I work with.
          </p>
        </div>

        {/* Written pieces grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {writtenPieces.map((piece, index) => (
            <WrittenPieceCard key={piece.id} piece={piece} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WrittenWork;
