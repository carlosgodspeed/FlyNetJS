import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SearchForm from "@/components/forms/SearchForm";
import { Plane, Clock, Shield, CreditCard, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const featuredFlights = [
  {
    id: 1,
    origin: "São Paulo (GRU)",
    destination: "Rio de Janeiro (GIG)",
    airline: "LATAM",
    departureTime: "08:00",
    arrivalTime: "09:10",
    duration: "1h 10min",
    price: "R$ 289",
    stops: "Direto",
  },
  {
    id: 2,
    origin: "São Paulo (GRU)",
    destination: "Salvador (SSA)",
    airline: "GOL",
    departureTime: "10:30",
    arrivalTime: "12:45",
    duration: "2h 15min",
    price: "R$ 459",
    stops: "Direto",
  },
  {
    id: 3,
    origin: "Rio de Janeiro (GIG)",
    destination: "Recife (REC)",
    airline: "Azul",
    departureTime: "14:00",
    arrivalTime: "17:30",
    duration: "3h 30min",
    price: "R$ 520",
    stops: "1 parada",
  },
  {
    id: 4,
    origin: "Belo Horizonte (CNF)",
    destination: "Fortaleza (FOR)",
    airline: "LATAM",
    departureTime: "06:45",
    arrivalTime: "09:15",
    duration: "2h 30min",
    price: "R$ 399",
    stops: "Direto",
  },
];

const benefits = [
  {
    icon: Clock,
    title: "Reserva Rápida",
    description: "Encontre e reserve voos em menos de 5 minutos",
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description: "Suas informações protegidas com criptografia avançada",
  },
  {
    icon: CreditCard,
    title: "Pagamento Flexível",
    description: "Parcele em até 12x sem juros no cartão",
  },
  {
    icon: Star,
    title: "Melhor Preço",
    description: "Garantimos o menor preço ou devolvemos a diferença",
  },
];

const Voos = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                <Plane className="h-3 w-3 mr-1" />
                Passagens Aéreas
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Encontre os Melhores <span className="text-primary">Voos</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Compare preços de diversas companhias aéreas e encontre a passagem ideal para sua viagem
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
              <SearchForm />
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                >
                  <benefit.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Flights */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Voos em Destaque</h2>
              <p className="text-muted-foreground">As melhores ofertas para os destinos mais procurados</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredFlights.map((flight) => (
                <div
                  key={flight.id}
                  className="bg-card rounded-2xl border border-border p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary">{flight.airline}</Badge>
                    <Badge className="bg-primary/10 text-primary border-primary/20">{flight.stops}</Badge>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{flight.departureTime}</p>
                      <p className="text-sm text-muted-foreground">{flight.origin}</p>
                    </div>

                    <div className="flex-1 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-px flex-1 bg-border"></div>
                        <Plane className="h-5 w-5 text-primary" />
                        <div className="h-px flex-1 bg-border"></div>
                      </div>
                      <p className="text-xs text-center text-muted-foreground mt-1">{flight.duration}</p>
                    </div>

                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{flight.arrivalTime}</p>
                      <p className="text-sm text-muted-foreground">{flight.destination}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">A partir de</p>
                      <p className="text-2xl font-bold text-primary">{flight.price}</p>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Selecionar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Voos;
