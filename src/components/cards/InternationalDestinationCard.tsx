import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface InternationalDestinationCardProps {
  image: string;
  title: string;
  departureDate: string;
  returnDate: string;
  price: string;
  recommended?: boolean;
  hasConnection?: boolean;
}

const InternationalDestinationCard = ({
  image,
  title,
  departureDate,
  returnDate,
  price,
  recommended,
  hasConnection,
}: InternationalDestinationCardProps) => {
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
          {hasConnection && (
            <Badge className="bg-gradient-to-r from-purple-500 to-purple-700 text-white border-0">
              Voo com conexão
            </Badge>
          )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-foreground mb-3 text-center">{title}</h3>
        
        <p className="text-sm text-muted-foreground text-center mb-4">
          Ida {departureDate} • Volta {returnDate}
        </p>

        <div className="flex justify-center gap-2 mb-4">
          <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 font-semibold">
            Economy
          </Badge>
          <Badge className="bg-yellow-400 hover:bg-yellow-500 text-black border-0 font-semibold">
            Acumule pontos
          </Badge>
        </div>

        <div className="text-center mb-2">
          <p className="text-3xl font-bold text-foreground">{price}</p>
          <p className="text-xs text-muted-foreground">Taxas incluídas</p>
        </div>

        <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 font-semibold h-12 text-base mt-4">
          Comprar agora
        </Button>
      </div>
    </div>
  );
};

export default InternationalDestinationCard;
