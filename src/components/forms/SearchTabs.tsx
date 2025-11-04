import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SearchForm from "./SearchForm";
import PackagesSearchForm from "./PackagesSearchForm";
import LodgingSearchForm from "./LodgingSearchForm";
import CruisesSearchForm from "./CruisesSearchForm";
import PackageCard from "@/components/cards/PackageCard";
import HotelCard from "@/components/cards/HotelCard";
import { packages } from "@/data/packages";
import { hotels } from "@/data/hotels";

const SearchTabs = () => {
  return (
    <Tabs defaultValue="flights" className="w-full">
      <TabsList className="grid w-full grid-cols-5 mb-8 h-auto p-1.5 bg-background/60 backdrop-blur-xl border border-border/50 rounded-2xl shadow-lg">
        <TabsTrigger 
          value="flights" 
          className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
        >
          Voos
        </TabsTrigger>
        <TabsTrigger 
          value="packages"
          className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
        >
          Pacotes
        </TabsTrigger>
        <TabsTrigger 
          value="lodging"
          className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
        >
          Hospedagem
        </TabsTrigger>
        <TabsTrigger 
          value="international"
          className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
        >
          Internacional
        </TabsTrigger>
        <TabsTrigger 
          value="cruises"
          className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
        >
          Cruzeiros
        </TabsTrigger>
      </TabsList>

      <TabsContent value="flights" className="space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
          <SearchForm />
        </div>
      </TabsContent>

      <TabsContent value="packages" className="space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
          <PackagesSearchForm />
        </div>
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-xl border border-border/50 p-8">
          <h3 className="text-2xl font-bold mb-6">Pacotes em Destaque</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>
        </div>
      </TabsContent>

      <TabsContent value="lodging" className="space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
          <LodgingSearchForm />
        </div>
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-xl border border-border/50 p-8">
          <h3 className="text-2xl font-bold mb-6">Hospedagens Recomendadas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotels.slice(0, 3).map((hotel) => (
              <HotelCard key={hotel.id} {...hotel} />
            ))}
          </div>
        </div>
      </TabsContent>

      <TabsContent value="international" className="space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
          <SearchForm />
        </div>
      </TabsContent>

      <TabsContent value="cruises" className="space-y-6">
        <div className="bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8">
          <CruisesSearchForm />
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default SearchTabs;
