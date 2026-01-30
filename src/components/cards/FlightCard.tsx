import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plane, ArrowRight } from "lucide-react";
import DetailModal from "@/components/modals/DetailModal";

interface FlightCardProps {
  image: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  price: string;
  airline: string;
  type: "nacional" | "internacional";
  direct: boolean;
}

const FlightCard = ({
  image,
  origin,
  destination,
  departureDate,
  returnDate,
  price,
  airline,
  type,
  direct,
}: FlightCardProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const modalData = {
    title: `${origin} → ${destination}`,
    subtitle: airline,
    description: `Voo ${direct ? "direto" : "com conexão"} de ${origin} para ${destination}. ${type === "internacional" ? "Documentação internacional necessária (passaporte válido)." : "Apenas documento de identidade necessário."} Bagagem de mão inclusa, com opção de despacho adicional.`,
    images: [
      image,
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800",
      "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800",
      "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?w=800",
    ],
    price,
    priceNote: "Por pessoa, ida e volta",
    duration: `Ida: ${departureDate} | Volta: ${returnDate}`,
    includes: [
      "Bagagem de mão (10kg)",
      "Escolha do assento",
      "Check-in online",
      direct ? "Voo direto" : "1 conexão",
      "Milhas aéreas",
      "Suporte 24h",
    ],
    highlights: [
      airline,
      type === "internacional" ? "Internacional" : "Nacional",
      direct ? "Voo Direto" : "Com Conexão",
      "Flexível",
    ],
  };

  return (
    <>
      <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
        <div className="relative h-40 overflow-hidden">
          <img
            src={image}
            alt={`${origin} para ${destination}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={type === "internacional" ? "default" : "secondary"}>
              {type === "internacional" ? "Internacional" : "Nacional"}
            </Badge>
            {direct && (
              <Badge variant="outline" className="bg-background/80">
                Direto
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-sm text-white/80">{airline}</p>
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="text-sm font-medium truncate">{origin}</div>
            <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
            <div className="text-sm font-medium truncate">{destination}</div>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
            <span>Ida: {departureDate}</span>
            <span>Volta: {returnDate}</span>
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
              <Plane className="h-4 w-4 mr-1" />
              Ver
            </Button>
          </div>
        </CardContent>
      </Card>

      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type="flight"
        data={modalData}
      />
    </>
  );
};

export default FlightCard;
