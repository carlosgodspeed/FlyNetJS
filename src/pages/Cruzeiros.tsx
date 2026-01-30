import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Ship, MapPin, Calendar, Users, Anchor, Waves, Utensils, Music } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const cruises = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800",
    name: "MSC Fantasia",
    route: "Santos → Búzios → Ilha Grande → Santos",
    duration: "4 noites",
    departure: "15 Jan 2025",
    price: "R$ 1.890",
    cabinType: "Cabine Interna",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=800",
    name: "Costa Diadema",
    route: "Santos → Salvador → Ilhéus → Santos",
    duration: "7 noites",
    departure: "22 Jan 2025",
    price: "R$ 3.490",
    cabinType: "Cabine com Varanda",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1580541631950-7282082b53ce?w=800",
    name: "MSC Seaside",
    route: "Santos → Buenos Aires → Montevidéu → Santos",
    duration: "10 noites",
    departure: "05 Fev 2025",
    price: "R$ 5.290",
    cabinType: "Cabine Externa",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1559599746-8823b38544c6?w=800",
    name: "Royal Caribbean",
    route: "Miami → Cozumel → Jamaica → Miami",
    duration: "8 noites",
    departure: "10 Mar 2025",
    price: "R$ 7.890",
    cabinType: "Suíte Premium",
  },
];

const amenities = [
  { icon: Utensils, name: "Gastronomia", description: "Restaurantes e buffets inclusos" },
  { icon: Music, name: "Entretenimento", description: "Shows e atividades 24h" },
  { icon: Waves, name: "Piscinas", description: "Áreas aquáticas e spas" },
  { icon: Anchor, name: "Excursões", description: "Passeios em cada parada" },
];

const Cruzeiros = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                <Ship className="h-3 w-3 mr-1" />
                Cruzeiros
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Navegue em Grande <span className="text-primary">Estilo</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experiências únicas em alto-mar com todo conforto e diversão
              </p>
            </div>

            {/* Search */}
            <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Anchor className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Porto de embarque" className="pl-10 h-12" />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input type="date" className="pl-10 h-12" />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Passageiros" className="pl-10 h-12" />
                </div>
                <Button className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Buscar Cruzeiros
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {amenities.map((amenity, index) => (
                <div key={index} className="text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <amenity.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{amenity.name}</h3>
                  <p className="text-xs text-muted-foreground">{amenity.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cruises Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Próximas Partidas</h2>
              <p className="text-muted-foreground">Reserve agora e garanta as melhores cabines</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cruises.map((cruise) => (
                <div
                  key={cruise.id}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl flex flex-col md:flex-row"
                >
                  <div className="relative w-full md:w-2/5 h-56 md:h-auto overflow-hidden">
                    <img
                      src={cruise.image}
                      alt={cruise.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-foreground">{cruise.name}</h3>
                      <Badge variant="secondary">{cruise.duration}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                      <MapPin className="h-4 w-4" />
                      <span>{cruise.route}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                      <Calendar className="h-4 w-4" />
                      <span>Saída: {cruise.departure}</span>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                      {cruise.cabinType}
                    </Badge>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">A partir de</p>
                        <p className="text-2xl font-bold text-primary">{cruise.price}</p>
                        <p className="text-xs text-muted-foreground">por pessoa</p>
                      </div>
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        Reservar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
                Ver Todos os Cruzeiros
              </Button>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <Ship className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Primeira vez em um cruzeiro?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Conheça tudo sobre a experiência de viajar em um navio e tire suas dúvidas
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Guia do Primeiro Cruzeiro
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Cruzeiros;
