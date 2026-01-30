import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Ship, ArrowRight, Percent } from "lucide-react";
import CruiseCard from "@/components/cards/CruiseCard";
import { cruises } from "@/data/cruises";

const CruisesPromoSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Ship className="h-6 w-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">Cruzeiros</h2>
              <Badge className="bg-destructive ml-2">
                <Percent className="h-3 w-3 mr-1" />
                Promoção do Mês
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Navegue com as melhores ofertas do mês
            </p>
          </div>
          <Link to="/cruzeiros">
            <Button variant="outline" className="hidden md:flex items-center gap-2">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cruises.map((cruise) => (
            <CruiseCard key={cruise.id} {...cruise} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/cruzeiros">
            <Button className="bg-primary">
              Ver todos os cruzeiros
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CruisesPromoSection;
