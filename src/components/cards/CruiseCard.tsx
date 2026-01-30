import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Ship, Calendar, Clock } from "lucide-react";
import DetailModal from "@/components/modals/DetailModal";

interface CruiseCardProps {
  image: string;
  title: string;
  route: string;
  duration: string;
  departureDate: string;
  price: string;
  ship: string;
  promotion?: boolean;
}

const CruiseCard = ({
  image,
  title,
  route,
  duration,
  departureDate,
  price,
  ship,
  promotion,
}: CruiseCardProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const modalData = {
    title,
    subtitle: ship,
    description: `Embarque nesta incrível jornada marítima a bordo do ${title}. Navegue por ${route} com todo o conforto e luxo de um cruzeiro de primeira classe. Desfrute de entretenimento a bordo, gastronomia internacional e paisagens deslumbrantes.`,
    images: [
      image,
      "https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800",
      "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=800",
      "https://images.unsplash.com/photo-1578637387939-43c525550085?w=800",
    ],
    price,
    priceNote: "Por pessoa em cabine dupla",
    duration,
    location: route,
    includes: [
      "Cabine com vista para o mar",
      "Pensão completa",
      "Entretenimento a bordo",
      "Shows e espetáculos",
      "Piscinas e spa",
      "Academia",
      "Atividades recreativas",
      "Kids club",
    ],
    highlights: [
      ship,
      duration,
      "All Inclusive",
      "Entretenimento",
      "Spa",
      "Restaurantes",
    ],
  };

  return (
    <>
      <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
        <div className="relative h-44 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {promotion && (
            <Badge className="absolute top-3 left-3 bg-destructive">
              Promoção do Mês
            </Badge>
          )}
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-xs text-white/80">{ship}</p>
            <h3 className="text-lg font-bold text-white">{title}</h3>
          </div>
        </div>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{route}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{departureDate}</span>
            </div>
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
              <Ship className="h-4 w-4 mr-1" />
              Reservar
            </Button>
          </div>
        </CardContent>
      </Card>

      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type="cruise"
        data={modalData}
      />
    </>
  );
};

export default CruiseCard;
