import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plane, ArrowRight } from "lucide-react";
import FlightCard from "@/components/cards/FlightCard";
import { flights } from "@/data/flights";

const FlightsSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Plane className="h-6 w-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">Voos</h2>
            </div>
            <p className="text-muted-foreground">
              Encontre os melhores voos nacionais e internacionais
            </p>
          </div>
          <Link to="/voos">
            <Button variant="outline" className="hidden md:flex items-center gap-2">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flights.slice(0, 6).map((flight) => (
            <FlightCard key={flight.id} {...flight} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/voos">
            <Button className="bg-primary">
              Ver todos os voos
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlightsSection;
