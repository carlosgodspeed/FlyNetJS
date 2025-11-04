import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Hotel, MapPin, Star } from "lucide-react";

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

const HotelCard = ({
  image,
  title,
  subtitle,
  details,
  price,
  recommended,
  type = "Apartamento",
  location,
  limitedOffer,
}: HotelCardProps) => {
  return (
    <div className="group bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_12px_40px_-4px_hsl(var(--primary)/0.25)] hover:-translate-y-2">
      <div className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {recommended && (
            <Badge className="bg-gradient-to-r from-purple-600 to-purple-800 text-white border-0">
              Recomendado para você
            </Badge>
          )}
          <Badge className="bg-gradient-to-r from-purple-500 to-purple-700 text-white border-0">
            {type}
          </Badge>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {recommended && (
            <Badge className="bg-accent text-accent-foreground">
              <Star className="h-3 w-3 mr-1" />
              Recomendado
            </Badge>
          )}
          {type && (
            <Badge variant="secondary">
              <Hotel className="h-3 w-3 mr-1" />
              {type}
            </Badge>
          )}
          {limitedOffer && (
            <Badge className="bg-yellow-400 text-black">
              Oferta Limitada
            </Badge>
          )}
        </div>

        <h3 className="text-xl font-bold text-foreground text-center">{title}</h3>
        
        <p className="text-sm text-muted-foreground text-center">
          {subtitle}
        </p>
        
        {location && (
          <div className="flex items-center gap-1 justify-center text-muted-foreground text-sm">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
        )}
        
        <p className="text-xs text-muted-foreground text-center">
          {details}
        </p>

        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-foreground">{price}</p>
          <p className="text-xs text-muted-foreground">por noite</p>
        </div>

        <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 font-semibold h-12">
          Alugar agora
        </Button>
      </div>
    </div>
  );
};

export default HotelCard;
