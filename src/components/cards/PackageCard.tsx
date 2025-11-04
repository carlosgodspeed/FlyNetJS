import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Plane, Hotel, MapPin } from "lucide-react";

interface PackageCardProps {
  image: string;
  title: string;
  description: string;
  duration: string;
  includes: string[];
  price: string;
  recommended?: boolean;
}

const PackageCard = ({
  image,
  title,
  description,
  duration,
  includes,
  price,
  recommended,
}: PackageCardProps) => {
  return (
    <div className="group bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_12px_40px_-4px_hsl(var(--primary)/0.25)] hover:-translate-y-2">
      <div className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {recommended && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-gradient-to-r from-purple-600 to-purple-800 text-white border-0">
              Recomendado para você
            </Badge>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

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
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-4 mb-4">
          <p className="text-xs text-muted-foreground mb-1">A partir de</p>
          <p className="text-3xl font-bold text-foreground">{price}</p>
          <p className="text-xs text-muted-foreground">por pessoa</p>
        </div>

        <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 font-semibold h-12 text-base">
          Ver detalhes
        </Button>
      </div>
    </div>
  );
};

export default PackageCard;
