import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SearchForm from "./SearchForm";
import FlightCard from "@/components/cards/FlightCard";
import PackageCard from "@/components/cards/PackageCard";
import HotelCard from "@/components/cards/HotelCard";
import CruiseCard from "@/components/cards/CruiseCard";
import InternationalPromoCard from "@/components/cards/InternationalPromoCard";
import { flights } from "@/data/flights";
import { packages } from "@/data/packages";
import { hotels } from "@/data/hotels";
import { cruises } from "@/data/cruises";
import { internationalPromos } from "@/data/internationalPromos";
import { Plane, Package, Hotel, Globe, Ship } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Percent } from "lucide-react";

const SearchTabs = () => {
  return (
    <Tabs defaultValue="flights" className="w-full">
      <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 mb-8 h-auto p-1.5 bg-background/60 backdrop-blur-xl border border-border/50 rounded-2xl shadow-lg">
        <TabsTrigger
          value="flights"
          className="rounded-xl py-3 flex items-center justify-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300"
        >
          <Plane className="h-4 w-4" />
          <span className="hidden sm:inline">Voos</span>
        </TabsTrigger>
        <TabsTrigger
          value="packages"
          className="rounded-xl py-3 flex items-center justify-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300"
        >
          <Package className="h-4 w-4" />
          <span className="hidden sm:inline">Pacotes</span>
        </TabsTrigger>
        <TabsTrigger
          value="lodging"
          className="rounded-xl py-3 flex items-center justify-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300"
        >
          <Hotel className="h-4 w-4" />
          <span className="hidden sm:inline">Hospedagem</span>
        </TabsTrigger>
        <TabsTrigger
          value="international"
          className="hidden md:flex rounded-xl py-3 items-center justify-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300"
        >
          <Globe className="h-4 w-4" />
          <span>Internacional</span>
        </TabsTrigger>
        <TabsTrigger
          value="cruises"
          className="hidden md:flex rounded-xl py-3 items-center justify-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300"
        >
          <Ship className="h-4 w-4" />
          <span>Cruzeiros</span>
        </TabsTrigger>
      </TabsList>

      {/* Voos - Busca geral */}
      <TabsContent value="flights" className="mt-0 space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Plane className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Buscar Voos</h3>
            <span className="text-sm text-muted-foreground">Nacionais e Internacionais</span>
          </div>
          <SearchForm />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {flights.map((flight) => (
            <FlightCard key={flight.id} {...flight} />
          ))}
        </div>
      </TabsContent>

      {/* Pacotes - Promoção do Mês */}
      <TabsContent value="packages" className="mt-0 space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Pacotes</h3>
            <Badge className="bg-destructive">
              <Percent className="h-3 w-3 mr-1" />
              Promoção do Mês
            </Badge>
          </div>
          <SearchForm />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} {...pkg} />
          ))}
        </div>
      </TabsContent>

      {/* Hospedagem - Promoção do Mês */}
      <TabsContent value="lodging" className="mt-0 space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Hotel className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Hospedagens</h3>
            <Badge className="bg-destructive">
              <Percent className="h-3 w-3 mr-1" />
              Promoção do Mês
            </Badge>
          </div>
          <SearchForm />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} {...hotel} />
          ))}
        </div>
      </TabsContent>

      {/* Internacional - Promoção do Mês */}
      <TabsContent value="international" className="mt-0 space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Destinos Internacionais</h3>
            <Badge className="bg-destructive">
              <Percent className="h-3 w-3 mr-1" />
              Promoção do Mês
            </Badge>
          </div>
          <SearchForm />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {internationalPromos.map((promo) => (
            <InternationalPromoCard key={promo.id} {...promo} />
          ))}
        </div>
      </TabsContent>

      {/* Cruzeiros - Promoção do Mês */}
      <TabsContent value="cruises" className="mt-0 space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Ship className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Cruzeiros</h3>
            <Badge className="bg-destructive">
              <Percent className="h-3 w-3 mr-1" />
              Promoção do Mês
            </Badge>
          </div>
          <SearchForm />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cruises.map((cruise) => (
            <CruiseCard key={cruise.id} {...cruise} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default SearchTabs;
