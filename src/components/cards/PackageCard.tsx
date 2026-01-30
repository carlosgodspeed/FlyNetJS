import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Plane, Hotel, MapPin } from "lucide-react";
import DetailModal from "@/components/modals/DetailModal";

interface PackageCardProps {
  image: string;
  title: string;
  description: string;
  duration: string;
  includes: string[];
  price: string;
  recommended?: boolean;
}

const PackageCard = ({ image, title, description, duration, includes, price, recommended }: PackageCardProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const modalData = {
    title,
    subtitle: duration,
    description: `${description} Este pacote completo inclui todas as comodidades necessárias para uma viagem inesquecível. Desfrute de paisagens incríveis, gastronomia local e experiências únicas que ficarão para sempre na memória.`,
    images: [
      image,
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800",
    ],
    price,
    duration,
    location: title,
    includes: [
      ...includes,
      "Seguro viagem completo",
      "Transfer aeroporto/hotel",
      "Café da manhã incluso",
      "Guia local",
      "Suporte 24h",
    ],
    highlights: [
      "Tudo Incluso",
      "Guia em Português",
      "Cancelamento Flexível",
      "Melhor Preço",
    ],
  };

  return (
    <>
      <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
        <div className="relative overflow-hidden h-56">
          <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
          {recommended && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-accent text-accent-foreground border-0">Recomendado</Badge>
            </div>
          )}
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="space-y-2 mb-4">
            {includes.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                {item.includes("Voo") && <Plane className="h-4 w-4 text-primary" />}
                {item.includes("Hotel") && <Hotel className="h-4 w-4 text-primary" />}
                {item.includes("Passeio") && <MapPin className="h-4 w-4 text-primary" />}
                {!item.includes("Voo") && !item.includes("Hotel") && !item.includes("Passeio") && (
                  <MapPin className="h-4 w-4 text-primary" />
                )}
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4 mb-4">
            <p className="text-xs text-muted-foreground mb-1">A partir de</p>
            <p className="text-3xl font-bold text-foreground">{price}</p>
          </div>
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
            onClick={() => setModalOpen(true)}
          >
            Ver detalhes
          </Button>
        </div>
      </div>

      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type="package"
        data={modalData}
      />
    </>
  );
};

export default PackageCard;
