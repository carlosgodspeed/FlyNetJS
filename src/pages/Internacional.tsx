import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Globe, MapPin, Plane, Calendar, DollarSign, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const destinations = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800",
    city: "Paris",
    country: "França",
    price: "R$ 5.890",
    duration: "7 noites",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800",
    city: "Nova York",
    country: "Estados Unidos",
    price: "R$ 4.590",
    duration: "5 noites",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
    city: "Londres",
    country: "Reino Unido",
    price: "R$ 6.290",
    duration: "6 noites",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800",
    city: "Veneza",
    country: "Itália",
    price: "R$ 5.490",
    duration: "5 noites",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800",
    city: "Sydney",
    country: "Austrália",
    price: "R$ 9.890",
    duration: "10 noites",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800",
    city: "Tóquio",
    country: "Japão",
    price: "R$ 8.290",
    duration: "8 noites",
  },
];

const tips = [
  {
    icon: FileText,
    title: "Documentação",
    description: "Verifique se seu passaporte está válido e se precisa de visto",
  },
  {
    icon: DollarSign,
    title: "Câmbio",
    description: "Acompanhe as cotações e compre moeda estrangeira com antecedência",
  },
  {
    icon: Plane,
    title: "Voos",
    description: "Reserve com antecedência para melhores preços",
  },
];

const Internacional = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                <Globe className="h-3 w-3 mr-1" />
                Viagens Internacionais
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Explore o <span className="text-primary">Mundo</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Descubra destinos incríveis ao redor do mundo com pacotes exclusivos
              </p>
            </div>

            {/* Search */}
            <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="De onde você sai?" className="pl-10 h-12" />
                </div>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Para onde vai?" className="pl-10 h-12" />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input type="date" className="pl-10 h-12" />
                </div>
                <Button className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Pesquisar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tips.map((tip, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-card rounded-xl p-6 border border-border"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <tip.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Destinos Populares</h2>
              <p className="text-muted-foreground">Os lugares mais desejados pelos brasileiros</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((dest) => (
                <div
                  key={dest.id}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.city}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-2xl font-bold text-white">{dest.city}</h3>
                      <p className="text-white/80">{dest.country}</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">A partir de</p>
                        <p className="text-2xl font-bold text-primary">{dest.price}</p>
                      </div>
                      <Badge variant="secondary">{dest.duration}</Badge>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Não encontrou seu destino?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Fale com nossos especialistas e monte o roteiro dos seus sonhos
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Falar com Especialista
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Internacional;
