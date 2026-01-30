import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HotelCard from "@/components/cards/HotelCard";
import { hotels } from "@/data/hotels";
import { Hotel, MapPin, Calendar, Users, Star, Wifi, Car, Coffee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const amenities = [
  { icon: Wifi, name: "Wi-Fi Grátis" },
  { icon: Car, name: "Estacionamento" },
  { icon: Coffee, name: "Café da Manhã" },
  { icon: Star, name: "Piscina" },
];

const Hospedagens = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                <Hotel className="h-3 w-3 mr-1" />
                Hospedagens
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                As Melhores <span className="text-primary">Hospedagens</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Hotéis, pousadas, resorts e muito mais para sua estadia perfeita
              </p>
            </div>

            {/* Search */}
            <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Cidade ou região" className="pl-10 h-12" />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input type="date" placeholder="Check-in" className="pl-10 h-12" />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Hóspedes" className="pl-10 h-12" />
                </div>
                <Button className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Buscar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities Filter */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {amenities.map((amenity) => (
                <Button
                  key={amenity.name}
                  variant="outline"
                  className="rounded-full border-border hover:border-primary hover:bg-primary/10"
                >
                  <amenity.icon className="h-4 w-4 mr-2" />
                  {amenity.name}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Hotels Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Hospedagens em Destaque</h2>
              <p className="text-muted-foreground">Selecionamos as melhores opções para você</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hotels.map((hotel) => (
                <HotelCard key={hotel.id} {...hotel} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
                Ver Todas as Hospedagens
              </Button>
            </div>
          </div>
        </section>

        {/* Types of Accommodation */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Tipos de Hospedagem</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {["Hotéis", "Pousadas", "Resorts", "Hostels"].map((type) => (
                <div
                  key={type}
                  className="bg-card rounded-xl p-6 text-center border border-border hover:border-primary/50 transition-all cursor-pointer hover:shadow-lg"
                >
                  <Hotel className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground">{type}</h3>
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

export default Hospedagens;
