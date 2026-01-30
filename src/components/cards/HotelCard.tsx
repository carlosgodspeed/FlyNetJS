import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Hotel, MapPin, Star } from "lucide-react";
import DetailModal from "@/components/modals/DetailModal";

interface HotelCardProps {
  image: string;
  title: string;
  subtitle: string;
  details: string;
  price: string;
  recommended?: boolean;
  type?: string;
  location?: string;
  limitedOffer?: boolean;
}

const HotelCard = ({ image, title, subtitle, details, price, recommended, type = "Hotel", location, limitedOffer }: HotelCardProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const modalData = {
    title,
    subtitle,
    description: `${details} Localizado em ${location || "região privilegiada"}, oferece conforto e comodidade para sua estadia. Quartos espaçosos, atendimento de qualidade e infraestrutura completa para tornar sua viagem inesquecível.`,
    images: [
      image,
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    ],
    price,
    priceNote: "Por noite",
    location,
    includes: [
      "Café da manhã incluso",
      "Wi-Fi gratuito",
      "Estacionamento",
      "Piscina",
      "Academia",
      "Room service 24h",
      "Recepção 24h",
      "Ar condicionado",
    ],
    amenities: [
      type,
      "Café da manhã",
      "Wi-Fi",
      "Piscina",
      "Academia",
      "Estacionamento",
    ],
  };

  return (
    <>
      <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
        <div className="relative overflow-hidden h-56">
          <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {recommended && <Badge className="bg-accent text-accent-foreground border-0">Recomendado</Badge>}
            <Badge variant="secondary">{type}</Badge>
          </div>
        </div>
        <div className="p-5 space-y-3">
          {limitedOffer && <Badge className="bg-yellow-400 text-yellow-900">Oferta Limitada</Badge>}
          <h3 className="text-xl font-bold text-foreground text-center">{title}</h3>
          <p className="text-sm text-muted-foreground text-center">{subtitle}</p>
          {location && (
            <div className="flex items-center gap-1 justify-center text-muted-foreground text-sm">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          )}
          <p className="text-xs text-muted-foreground text-center">{details}</p>
          <div className="text-center mb-4">
            <p className="text-2xl font-bold text-foreground">{price}</p>
            <p className="text-xs text-muted-foreground">por noite</p>
          </div>
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
            onClick={() => setModalOpen(true)}
          >
            Reservar
          </Button>
        </div>
      </div>

      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type="hotel"
        data={modalData}
      />
    </>
  );
};

export default HotelCard;
