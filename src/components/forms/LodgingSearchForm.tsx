import { MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LodgingSearchForm = () => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative group">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-500 transition-colors group-focus-within:text-blue-600" />
          <Input
            placeholder="País"
            className="pl-12 h-14 bg-background/95 backdrop-blur border-2 border-border/50 rounded-xl transition-all duration-300 focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:border-border"
          />
        </div>

        <div className="relative group">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-500 transition-colors group-focus-within:text-blue-600" />
          <Input
            placeholder="Estado"
            className="pl-12 h-14 bg-background/95 backdrop-blur border-2 border-border/50 rounded-xl transition-all duration-300 focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:border-border"
          />
        </div>

        <div className="relative group">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-500 transition-colors group-focus-within:text-blue-600" />
          <Input
            placeholder="Cidade"
            className="pl-12 h-14 bg-background/95 backdrop-blur border-2 border-border/50 rounded-xl transition-all duration-300 focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:border-border"
          />
        </div>
      </div>

      <Button 
        size="lg" 
        className="w-full h-14 rounded-xl text-base font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
      >
        <Search className="mr-2 h-5 w-5" />
        Buscar Hospedagem
      </Button>
    </div>
  );
};

export default LodgingSearchForm;
