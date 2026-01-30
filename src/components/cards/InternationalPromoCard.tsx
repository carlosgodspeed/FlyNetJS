import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, Check } from "lucide-react";
import DetailModal from "@/components/modals/DetailModal";

interface InternationalPromoCardProps {
  image: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  includes: string[];
  promotion?: boolean;
}

const InternationalPromoCard = ({
  image,
  title,
  description,
  duration,
  price,
  includes,
  promotion,
}: InternationalPromoCardProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const modalData = {
    title,
    subtitle: description,
    description: `Descubra ${title} com este pacote exclusivo! ${description} Uma experiência única que combina cultura, gastronomia e paisagens incríveis. Nossos pacotes internacionais incluem toda a assistência necessária para uma viagem tranquila e inesquecível.`,
    images: [
      image,
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800",
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=800",
    ],
    price,
    duration,
    location: title,
    includes: [
      ...includes,
      "Seguro viagem internacional",
      "Assistência de documentação",
      "Transfer aeroporto/hotel",
      "Guia local bilíngue",
      "Café da manhã diário",
      "Suporte 24h em português",
    ],
    highlights: [
      "Internacional",
      "Guia Bilíngue",
      "Seguro Incluso",
      "Transfer Incluso",
      "Suporte 24h",
    ],
  };

  return (
    <>
      <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          {promotion && (
            <Badge className="absolute top-3 left-3 bg-destructive">
              Promoção do Mês
            </Badge>
          )}
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-xs text-white/80">{duration}</p>
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
        </div>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="space-y-1 mb-4">
            {includes.slice(0, 3).map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                <Check className="h-3 w-3 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs text-muted-foreground">A partir de</span>
              <p className="text-xl font-bold text-primary">{price}</p>
            </div>
            <Button 
              size="sm" 
              className="bg-primary hover:bg-primary/90"
              onClick={() => setModalOpen(true)}
            >
              <Globe className="h-4 w-4 mr-1" />
              Ver mais
            </Button>
          </div>
        </CardContent>
      </Card>

      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type="international"
        data={modalData}
      />
    </>
  );
};

export default InternationalPromoCard;
