import { MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PackagesSearchForm = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative group">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            placeholder="Origem"
            className="pl-12 h-14 bg-background/95 backdrop-blur border-2 border-border/50 rounded-xl transition-all duration-300 focus:border-primary focus:shadow-[0_0_20px_rgba(var(--primary-rgb),0.15)] hover:border-border"
          />
        </div>

        <div className="relative group">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            placeholder="Destino"
            className="pl-12 h-14 bg-background/95 backdrop-blur border-2 border-border/50 rounded-xl transition-all duration-300 focus:border-primary focus:shadow-[0_0_20px_rgba(var(--primary-rgb),0.15)] hover:border-border"
          />
        </div>
      </div>

      <Button 
        size="lg" 
        className="w-full h-14 rounded-xl text-base font-semibold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
      >
        <Search className="mr-2 h-5 w-5" />
        Ver Pacotes Disponíveis
      </Button>

      <div className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl border border-orange-200/50">
        <span className="text-2xl">🔥</span>
        <span className="text-sm font-semibold text-foreground">
          Pacotes em Promoção este mês
        </span>
        <Badge variant="secondary" className="ml-2">-40%</Badge>
      </div>
    </div>
  );
};

export default PackagesSearchForm;
