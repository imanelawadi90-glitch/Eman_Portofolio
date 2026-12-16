import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, Calendar, Video, Plus, X, Save, Loader2, Play } from "lucide-react";
import { useState, useEffect, useMemo, useCallback, useRef, memo } from "react";
import { 
  portfolioVideos, 
  formatVideoUrl, 
  getVideoPlatform, 
  getFallbackThumbnail,
  getPosterUrl,
  type PortfolioItem 
} from "@/data/videos";

// The Facebook plugin draws its video at the size its own URL asks for, so the
// iframe is set to the exact size of the player box and the plugin is told that
// same size. No scaling: the video fills the frame with no white gutter.
const PlayerFrame = ({
  buildSrc,
  title,
  className,
}: {
  buildSrc: (w: number, h: number) => string;
  title: string;
  className?: string;
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => {
      const w = Math.round(el.clientWidth);
      const h = Math.round(el.clientHeight);
      setSize((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className={`relative w-full overflow-hidden rounded-lg bg-black ${className ?? ""}`}
    >
      {size && (
        <iframe
          key={`${size.w}x${size.h}`}
          src={buildSrc(size.w, size.h)}
          title={title}
          style={{ width: size.w, height: size.h }}
          className="absolute left-0 top-0 border-0"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-forms allow-popups"
        />
      )}
    </div>
  );
};

// Facebook's plugin honours the width/height it is asked for, and it only
// renders a real player (rather than a link card) when autoplay is requested.
const facebookEmbedSrc = (base: string, w: number, h: number) => {
  try {
    const u = new URL(base);
    u.searchParams.set("width", String(w));
    u.searchParams.set("height", String(h));
    u.searchParams.set("autoplay", "true");
    return u.toString();
  } catch {
    return base;
  }
};

// Instagram's embed is a fixed card: header, media, action bar. The portfolio
// card shows only the media area, so the embed is rendered at its own size,
// scaled to the card width, with the header cropped off the top. One tap on the
// poster starts playback in place.
const INSTAGRAM_EMBED_WIDTH = 356;
const INSTAGRAM_EMBED_HEIGHT = 583;
const INSTAGRAM_HEADER = 140;

// Instagram's embed is ~1.5 MB of Instagram's own files and takes 2.3-5 s from a
// cold cache. The cards are only created by "Load More", so without this the
// download starts the moment she arrives at one. These 1x1 hidden frames fetch
// the embeds of the Instagram cards that are still below the list, in list
// order, one every couple of seconds, so the reel is in the browser cache
// before she scrolls to it.
const InstagramEmbedWarmer = ({ urls }: { urls: string[] }) => {
  const [armed, setArmed] = useState(false);
  const [count, setCount] = useState(0);
  const limit = Math.min(urls.length, 20);

  useEffect(() => {
    let timer = 0;
    const go = () => setArmed(true);
    if (document.readyState === "complete") {
      timer = window.setTimeout(go, 300);
      return () => window.clearTimeout(timer);
    }
    const onLoad = () => { timer = window.setTimeout(go, 300); };
    window.addEventListener("load", onLoad, { once: true });
    return () => { window.removeEventListener("load", onLoad); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!armed || count >= limit) return;
    const timer = window.setTimeout(() => setCount((c) => c + 1), count === 0 ? 200 : 2000);
    return () => window.clearTimeout(timer);
  }, [armed, count, limit]);

  if (!armed || count === 0) return null;
  return (
    <>
      {urls.slice(0, count).map((u) => (
        <iframe
          key={u}
          src={u}
          title=""
          aria-hidden="true"
          tabIndex={-1}
          loading="eager"
          sandbox="allow-scripts allow-same-origin"
          style={{ position: "fixed", left: -9999, top: 0, width: 1, height: 1, opacity: 0, pointerEvents: "none", border: 0 }}
        />
      ))}
    </>
  );
};

const InstagramCardFrame = ({ src, title, eager }: { src: string; title: string; eager?: boolean }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  // Instagram's embed takes a moment to paint; until it does, the card shows a
  // quiet spinner so the frame never looks dead.
  const [ready, setReady] = useState(false);
  // The first Instagram card starts its embed right after the page itself has
  // loaded, so the embed is already there when she reaches it. The rest wait
  // until they come near the screen.
  const [armed, setArmed] = useState(!eager);

  useEffect(() => {
    if (!eager) return;
    const start = () => setArmed(true);
    if (document.readyState === "complete") {
      const t = window.setTimeout(start, 200);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [eager]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / INSTAGRAM_EMBED_WIDTH);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden bg-black">
      {scale > 0 && armed && (
        <iframe
          src={src}
          title={title}
          onLoad={() => window.setTimeout(() => setReady(true), 400)}
          style={{
            position: "absolute",
            top: -INSTAGRAM_HEADER * scale,
            left: 0,
            width: INSTAGRAM_EMBED_WIDTH,
            height: INSTAGRAM_EMBED_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            border: 0,
          }}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-forms allow-popups"
          loading="eager"
        />
      )}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center bg-black transition-opacity duration-300 ${ready ? "opacity-0" : "opacity-100"}`}
        aria-hidden="true"
      >
        <Loader2 className="h-7 w-7 animate-spin text-accent" />
      </div>
    </div>
  );
};

// Memoized Portfolio Card Component
const MemoizedPortfolioCard = memo(({ item, index, onEdit, onDelete, onPlay, eager }: { 
  item: PortfolioItem, 
  index: number, 
  onEdit: (item: PortfolioItem) => void, 
  onDelete: (item: PortfolioItem) => void 
  onPlay: (item: PortfolioItem) => void 
  eager?: boolean 
}) => {
  const formattedVideoUrl = useMemo(() => formatVideoUrl(item.videoUrl), [item.videoUrl]);
  const platform = useMemo(() => getVideoPlatform(item.videoUrl), [item.videoUrl]);
  const posterUrl = useMemo(() => getPosterUrl(item.videoUrl), [item.videoUrl]);
  const fallbackColor = useMemo(() => getFallbackThumbnail(), []);
  const [videoReady, setVideoReady] = useState(false);
  // Facebook and Instagram render their own player inside the card, so a single
  // tap on the card starts the video in place, the way YouTube already does.
  const isPlatformEmbed = platform === "Facebook" || platform === "Instagram";

  // The card shows the work itself: title, her words, the length, the date.
  // No platform label and no craft chips.
  const cardTags = [...(item.duration ? [item.duration] : [])];

  return (
    <div
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-editorial animate-fade-in"
      style={{animationDelay: `${index * 0.1}s`}}
    >
      {/* Thumbnail: the live player, so the work still plays on the card */}
      <div className="relative aspect-video bg-primary overflow-hidden">
        {platform === "Facebook" && (
          <PlayerFrame
            title={item.title}
            className="h-full rounded-none"
            buildSrc={(w, h) => facebookEmbedSrc(formattedVideoUrl, w, h)}
          />
        )}

        {platform === "Instagram" && (
          <InstagramCardFrame src={formattedVideoUrl} title={item.title} eager={eager} />
        )}

        {!isPlatformEmbed && (
          <>
            {/* Poster keeps its original look and crop; it only steps aside for the player */}
            <div className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${videoReady ? "opacity-0" : "opacity-100"} ${fallbackColor}`}>
              {posterUrl && (
                <img
                  src={posterUrl}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
              <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-accent">
                  <Play className="h-6 w-6" />
                </span>
              </div>
            </div>

            <iframe
              src={formattedVideoUrl}
              title={item.title}
              className="relative z-10 h-full w-full transition-transform duration-500 group-hover:scale-105"
              frameBorder="0"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
              loading="lazy"
              onLoad={() => setVideoReady(true)}
            />
          </>
        )}
      </div>

      {/* Info: category, client, tags. No numbers anywhere. */}
      <a
        href={item.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col gap-5 p-6"
      >
        <div>
          <h3 className="font-playfair text-xl font-semibold text-primary transition-colors group-hover:text-accent">
            {item.publication}
          </h3>
          {item.description && (
            <p className="mt-3 font-cairo text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          )}
        </div>

        <div className="mt-auto flex flex-wrap gap-2">
          {cardTags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {item.date}
          </span>
          <span className="flex items-center gap-1 font-medium text-accent">
            <ExternalLink className="h-4 w-4" />
            Open Original
          </span>
        </div>
      </a>
    </div>
  );
});

MemoizedPortfolioCard.displayName = 'MemoizedPortfolioCard';

const Portfolio = () => {
  const [selectedChannel, setSelectedChannel] = useState("All");
  const [isLoading, setIsLoading] = useState(false);
  const [visibleItems, setVisibleItems] = useState(4);
  const [isAddArticleOpen, setIsAddArticleOpen] = useState(false);
  // Facebook and Instagram open here: their plugins cannot fill a card frame
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Form state for new article
  const [newArticle, setNewArticle] = useState({
    title: "",
    publication: "",
    date: "",
    duration: "",
    description: "",
    videoUrl: "",
    tags: "",
    featured: false
  });

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(portfolioVideos);

  // Get unique channels from portfolio items
  const availableChannels = useMemo(() => {
    const channels = portfolioItems
      .map(item => item.publication)
      .filter((channel, index, self) => channel && self.indexOf(channel) === index)
      .sort();
    return ["All", ...channels];
  }, [portfolioItems]);

  // Optimized filtering
  const filteredItems = useMemo(() => {
    return selectedChannel === "All" 
      ? portfolioItems 
      : portfolioItems.filter(item => item.publication === selectedChannel);
  }, [portfolioItems, selectedChannel]);

  // Visible items for pagination
  const visiblePortfolioItems = useMemo(() => {
    return filteredItems.slice(0, visibleItems);
  }, [filteredItems, visibleItems]);

  // Instagram cards that are still below the list: their reels are fetched
  // quietly in the background, in order, before she scrolls to them.
  const pendingInstagramUrls = useMemo(() => {
    const visible = new Set(
      visiblePortfolioItems
        .filter((it) => getVideoPlatform(it.videoUrl) === "Instagram")
        .map((it) => formatVideoUrl(it.videoUrl))
    );
    return filteredItems
      .filter((it) => getVideoPlatform(it.videoUrl) === "Instagram")
      .map((it) => formatVideoUrl(it.videoUrl))
      .filter((u) => !visible.has(u))
      .slice(0, 20);
  }, [filteredItems, visiblePortfolioItems]);

  // The first Instagram card on screen warms its embed as soon as the page is
  // loaded, so the reel is ready by the time she scrolls down to it.
  const firstInstagramIndex = useMemo(
    () => visiblePortfolioItems.findIndex((item) => getVideoPlatform(item.videoUrl) === "Instagram"),
    [visiblePortfolioItems]
  );


  const hasMoreItems = visibleItems < filteredItems.length;
  
  // Optimized handlers
  const handleChannelFilter = useCallback((channel) => {
    setSelectedChannel(channel);
    setVisibleItems(4);
  }, []);
  

  const handleLoadMore = useCallback(async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setVisibleItems(prev => Math.min(prev + 4, filteredItems.length));
    setIsLoading(false);
  }, [filteredItems.length]);

  // Article management functions
  const handleAddArticle = useCallback(() => {
    setIsAddArticleOpen(true);
    setIsEditing(false);
    setEditingItem(null);
    setNewArticle({
      title: "",
      publication: "",
      date: "",
      duration: "",
      description: "",
      videoUrl: "",
      tags: "",
      featured: false
    });
  }, []);

  const handleEditArticle = useCallback((item) => {
    setEditingItem(item);
    setIsEditing(true);
    setIsAddArticleOpen(true);
    setNewArticle({
      title: item.title,
      publication: item.publication,
      date: item.date,
      duration: item.duration || "",
      description: item.description,
      videoUrl: item.videoUrl,
      tags: item.tags.join(", "),
      featured: item.featured
    });
  }, []);

  const handleSaveArticle = useCallback(() => {
    if (isEditing && editingItem) {
      setPortfolioItems(prev => prev.map(item => 
        item.id === editingItem.id 
          ? {
              ...item,
              ...newArticle,
              tags: newArticle.tags.split(",").map(tag => tag.trim()).filter(Boolean),
              id: editingItem.id
            }
          : item
      ));
    } else {
      const newId = Math.max(...portfolioItems.map(item => item.id)) + 1;
      setPortfolioItems(prev => [...prev, {
        ...newArticle,
        tags: newArticle.tags.split(",").map(tag => tag.trim()).filter(Boolean),
        id: newId
      }]);
    }
    setIsAddArticleOpen(false);
    setEditingItem(null);
    setIsEditing(false);
  }, [isEditing, editingItem, newArticle, portfolioItems]);

  const handleDeleteArticle = useCallback((itemToDelete: PortfolioItem) => {
    setPortfolioItems(prev => {
      const updated = prev.filter(item => item.id !== itemToDelete.id);
      if (visibleItems > updated.length - 1) {
        setVisibleItems(4);
      }
      return updated;
    });
  }, [visibleItems]);

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-4">
            Videos
          </h2>
          <div className="w-20 h-1 accent-gradient mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4 text-center">
            Showcasing my creative video projects
          </p>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8 text-center">
            For additional work, more links are available on request.
          </p>

        </div>

        {/* Channel Filter */}
        <div className="flex justify-center mb-12">
          <div className="w-full max-w-md">
            <Select value={selectedChannel} onValueChange={handleChannelFilter}>
              <SelectTrigger className="h-12 w-full rounded-md border-2 border-border bg-card px-4 text-base font-medium text-foreground shadow-sm transition-colors hover:border-accent/60 focus:ring-2 focus:ring-accent/40 focus:ring-offset-0 data-[state=open]:border-accent/60 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:opacity-80">
                <SelectValue placeholder="Filter by channel" />
              </SelectTrigger>
              <SelectContent>
                {availableChannels.map((channel) => (
                  <SelectItem key={channel} value={channel}>
                    {channel}
                    {channel !== "All" && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({portfolioItems.filter(item => item.publication === channel).length})
                      </span>
                    )}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center text-sm text-muted-foreground mb-8">
          {selectedChannel !== "All" ? (
            <span>
              Showing {visiblePortfolioItems.length} of {filteredItems.length} videos from {selectedChannel}
            </span>
          ) : (
            <span>Showing {visiblePortfolioItems.length} of {portfolioItems.length} videos</span>
          )}
        </div>

        {/* Player for the platforms whose embed cannot fill a card frame */}
        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 animate-fade-in"
            onClick={() => setLightbox(null)}
          >
            <div onClick={(e) => e.stopPropagation()} className="relative w-full flex justify-center">
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="اقفل الفيديو"
                className="absolute -top-12 right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              <PlayerFrame
                title={lightbox.title}
                buildSrc={(w, h) => {
                  const base = formatVideoUrl(lightbox.videoUrl);
                  if (getVideoPlatform(lightbox.videoUrl) === "Facebook") {
                    try {
                      const u = new URL(base);
                      u.searchParams.set("width", String(w));
                      u.searchParams.set("height", String(h));
                      u.searchParams.set("autoplay", "true");
                      return u.toString();
                    } catch {
                      return base;
                    }
                  }
                  return `${base}${base.includes("?") ? "&" : "?"}autoplay=1`;
                }}
                className={
                  getVideoPlatform(lightbox.videoUrl) === "Facebook"
                    ? "aspect-video max-h-[85vh] max-w-[min(100%,420px)]"
                    : "aspect-[366/600] max-h-[85vh] max-w-[min(100%,366px)]"
                }
              />
            </div>
          </div>
        )}

        <InstagramEmbedWarmer urls={pendingInstagramUrls} />

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visiblePortfolioItems.length > 0 ? (
            visiblePortfolioItems.map((item, index) => (
              <MemoizedPortfolioCard
                key={item.id}
                item={item}
                index={index}
                eager={index === firstInstagramIndex}
                onEdit={handleEditArticle}
                onDelete={handleDeleteArticle}
                onPlay={setLightbox}
              />
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <Video className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                No videos found
              </h3>
              <p className="text-muted-foreground">
                No videos from this channel
              </p>
            </div>
          )}
        </div>

        {/* Load More Button */}
        {hasMoreItems && (
          <div className="text-center mt-12">
            <Button
              onClick={handleLoadMore}
              disabled={isLoading}
              className="px-8 py-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Load More Videos
                </>
              )}
                  </Button>
          </div>
        )}

        {/* Add Article Modal */}
        {isAddArticleOpen && (
          <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm animate-fade-in"
               onClick={() => setIsAddArticleOpen(false)}>
            <div className="container mx-auto px-4 py-8 h-full flex items-center justify-center">
              <div className="w-full max-w-2xl bg-card rounded-lg shadow-editorial animate-scale-in max-h-[90vh] overflow-y-auto"
                   onClick={(e) => e.stopPropagation()}>
                
                {/* Modal Header */}
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-playfair font-bold text-primary mb-2">
                      {isEditing ? 'Edit Article' : 'Add New Article'}
                    </h3>
                    <p className="text-muted-foreground">
                      {isEditing ? 'Update your article details' : 'Create a new video article for your portfolio'}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setIsAddArticleOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Form Content */}
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        value={newArticle.title}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter article title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="publication">Channel/Publication *</Label>
                      <Input
                        id="publication"
                        value={newArticle.publication}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, publication: e.target.value }))}
                        placeholder="e.g., YouTube, Instagram, Facebook"
                      />
                    </div>
                    </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        value={newArticle.date}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, date: e.target.value }))}
                        placeholder="e.g., March 2024"
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">Duration</Label>
                      <Input
                        id="duration"
                        value={newArticle.duration}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, duration: e.target.value }))}
                        placeholder="e.g., 5:30"
                      />
                    </div>
                    </div>

                  <div>
                    <Label htmlFor="videoUrl">Video URL *</Label>
                      <Input
                        id="videoUrl"
                        value={newArticle.videoUrl}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, videoUrl: e.target.value }))}
                      placeholder="https://youtube.com/watch?v=..."
                      />
                    </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        value={newArticle.description}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe your video/article"
                        rows={3}
                      />
                    </div>

                  <div>
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                      <Input
                        id="tags"
                        value={newArticle.tags}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="Technology, Business, Innovation"
                      />
                    </div>

                  <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={newArticle.featured}
                        onChange={(e) => setNewArticle(prev => ({ ...prev, featured: e.target.checked }))}
                        className="rounded"
                      />
                    <Label htmlFor="featured">Featured article</Label>
                  </div>
                  </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-border flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddArticleOpen(false)}>
                      Cancel
                    </Button>
                  <Button onClick={handleSaveArticle} disabled={!newArticle.title || !newArticle.publication || !newArticle.videoUrl || !newArticle.description}>
                      <Save className="h-4 w-4 mr-2" />
                      {isEditing ? 'Update Article' : 'Add Article'}
                    </Button>
                  </div>
                </div>
              </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
