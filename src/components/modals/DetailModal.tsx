import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Calendar,
  Users,
  Plane,
  Hotel,
  Ship,
  Globe,
  Heart,
  Share2,
  MessageCircle
} from "lucide-react";

interface Review {
  name: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
}

interface DetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "flight" | "package" | "hotel" | "cruise" | "international";
  data: {
    title: string;
    subtitle?: string;
    description?: string;
    images: string[];
    price: string;
    priceNote?: string;
    duration?: string;
    location?: string;
    rating?: number;
    reviewCount?: number;
    includes?: string[];
    amenities?: string[];
    highlights?: string[];
    reviews?: Review[];
  };
}

const mockReviews: Review[] = [
  {
    name: "Maria Silva",
    rating: 5,
    date: "Janeiro 2024",
    comment: "Experiência incrível! Superou todas as expectativas. O atendimento foi impecável e as instalações são maravilhosas.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
  },
  {
    name: "João Santos",
    rating: 4,
    date: "Dezembro 2023",
    comment: "Muito bom! Recomendo para toda a família. Apenas alguns detalhes poderiam ser melhorados, mas no geral foi excelente.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
  },
  {
    name: "Ana Costa",
    rating: 5,
    date: "Novembro 2023",
    comment: "Perfeito! Voltarei com certeza. A localização é privilegiada e o custo-benefício é ótimo.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
  },
];

const DetailModal = ({ open, onOpenChange, type, data }: DetailModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const reviews = data.reviews || mockReviews;
  const rating = data.rating || 4.5;
  const reviewCount = data.reviewCount || reviews.length;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === data.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? data.images.length - 1 : prev - 1
    );
  };

  const getTypeIcon = () => {
    switch (type) {
      case "flight": return <Plane className="h-5 w-5" />;
      case "package": return <MapPin className="h-5 w-5" />;
      case "hotel": return <Hotel className="h-5 w-5" />;
      case "cruise": return <Ship className="h-5 w-5" />;
      case "international": return <Globe className="h-5 w-5" />;
    }
  };

  const getTypeLabel = () => {
    switch (type) {
      case "flight": return "Voo";
      case "package": return "Pacote";
      case "hotel": return "Hospedagem";
      case "cruise": return "Cruzeiro";
      case "international": return "Internacional";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 bg-background/95 backdrop-blur-xl border-border/50 overflow-hidden">
        <ScrollArea className="max-h-[90vh]">
          <div className="relative">
            {/* Image Gallery */}
            <div className="relative h-72 md:h-96 overflow-hidden">
              <img
                src={data.images[currentImageIndex]}
                alt={data.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              
              {/* Navigation Arrows */}
              {data.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              {/* Image Indicators */}
              {data.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {data.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex 
                          ? "bg-white w-6" 
                          : "bg-white/50 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Top Actions */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? "fill-destructive text-destructive" : ""}`} />
                </button>
                <button className="p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>

              {/* Type Badge */}
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary text-primary-foreground gap-1">
                  {getTypeIcon()}
                  {getTypeLabel()}
                </Badge>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">{data.title}</h2>
                {data.subtitle && (
                  <p className="text-white/80">{data.subtitle}</p>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {data.images.length > 1 && (
              <div className="flex gap-2 p-4 overflow-x-auto">
                {data.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex 
                        ? "border-primary" 
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Rating & Location */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({reviewCount} avaliações)</span>
                </div>
                {data.location && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{data.location}</span>
                  </div>
                )}
                {data.duration && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{data.duration}</span>
                  </div>
                )}
              </div>

              <Separator />

              {/* Description */}
              {data.description && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Descrição</h3>
                  <p className="text-muted-foreground leading-relaxed">{data.description}</p>
                </div>
              )}

              {/* What's Included */}
              {data.includes && data.includes.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">O que está incluso</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {data.includes.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="p-1 bg-primary/10 rounded-full">
                          <Check className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Amenities/Highlights */}
              {(data.amenities || data.highlights) && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Destaques</h3>
                  <div className="flex flex-wrap gap-2">
                    {(data.amenities || data.highlights)?.map((item, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              {/* Reviews Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Avaliações dos clientes
                  </h3>
                  <Badge variant="outline" className="gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {rating.toFixed(1)} / 5
                  </Badge>
                </div>
                <div className="space-y-4">
                  {reviews.map((review, index) => (
                    <div key={index} className="bg-muted/30 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                          {review.avatar ? (
                            <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-lg font-semibold">
                              {review.name[0]}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-medium">{review.name}</span>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="flex gap-0.5 mb-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < review.rating 
                                    ? "fill-yellow-400 text-yellow-400" 
                                    : "text-muted"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Price & CTA */}
              <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm -mx-6 -mb-6 p-6 border-t border-border">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {data.priceNote || "A partir de"}
                    </p>
                    <p className="text-3xl font-bold text-primary">{data.price}</p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" size="lg">
                      Falar com consultor
                    </Button>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
                      Reservar agora
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default DetailModal;
