import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, Calendar, Video, Plus, X, Save, Loader2, Play } from "lucide-react";
import { useState, useEffect, useMemo, useCallback, memo } from "react";
import { 
  portfolioVideos, 
  formatVideoUrl, 
  getVideoPlatform, 
  getFallbackThumbnail,
  getPosterUrl,
  type PortfolioItem 
} from "@/data/videos";

// Memoized Portfolio Card Component
const MemoizedPortfolioCard = memo(({ item, index, onEdit, onDelete }: { 
  item: PortfolioItem, 
  index: number, 
  onEdit: (item: PortfolioItem) => void, 
  onDelete: (item: PortfolioItem) => void 
}) => {
  const formattedVideoUrl = useMemo(() => formatVideoUrl(item.videoUrl), [item.videoUrl]);
  const platform = useMemo(() => getVideoPlatform(item.videoUrl), [item.videoUrl]);
  const posterUrl = useMemo(() => getPosterUrl(item.videoUrl), [item.videoUrl]);
  // Instagram's embed draws its own header strip; crop it away by shifting the frame up
  const isInstagramEmbed = platform === "Instagram";
  const fallbackColor = useMemo(() => getFallbackThumbnail(), []);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // If the embed never loads, swap in a deliberate poster instead of a grey box
  useEffect(() => {
    if (videoReady) return;
    const timer = setTimeout(() => setVideoFailed(true), 9000);
    return () => clearTimeout(timer);
  }, [videoReady]);

  // Category = what was made; client = the account she writes for. Both are
  // read off the item itself: the platform comes from the video URL.
  const category =
    platform === "Instagram" ? "ريلز" : platform === "YouTube" ? "فيديو يوتيوب" : platform === "Facebook" ? "فيديو فيسبوك" : "فيديو";

  // Her craft chip stays on every video except دولاب's, plus the series when
  // the title says so, plus the length.
  const cardTags = [
    ...(item.publication === "Dolab" ? [] : ["سكريبت"]),
    ...(item.publication === "Dolab" ? ["سلسلة Draft"] : []),
    ...(item.duration ? [item.duration] : []),
  ];

  return (
    <div
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-editorial animate-fade-in"
      style={{animationDelay: `${index * 0.1}s`}}
    >
      {/* Thumbnail: the live player, so the work still plays on the card */}
      <div className="relative aspect-video bg-primary overflow-hidden">
        <div className={`absolute inset-0 flex items-center justify-center ${fallbackColor}`}>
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

        {!videoFailed && (
          <iframe
            src={formattedVideoUrl}
            title={item.title}
            className={`z-10 w-full transition-all duration-500 group-hover:scale-105 ${
              isInstagramEmbed
                ? 'absolute inset-x-0 -top-14 h-[calc(100%+3.5rem)]'
                : 'relative h-full'
            } ${videoReady ? 'opacity-100' : 'opacity-0'}`}
            frameBorder="0"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
            loading="lazy"
            onLoad={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          />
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
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            {category}
          </p>
          <h3 className="mt-1.5 font-playfair text-xl font-semibold text-primary transition-colors group-hover:text-accent">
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

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visiblePortfolioItems.length > 0 ? (
            visiblePortfolioItems.map((item, index) => (
              <MemoizedPortfolioCard
                key={item.id}
                item={item}
                index={index}
                onEdit={handleEditArticle}
                onDelete={handleDeleteArticle}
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
