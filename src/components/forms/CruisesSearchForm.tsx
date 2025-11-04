import { Anchor, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CruisesSearchForm = () => {
  return (
    <div className="space-y-6">
      <div className="relative group max-w-3xl mx-auto">
        <Anchor className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-cyan-600 transition-colors group-focus-within:text-cyan-700" />
        <Input
          placeholder="Digite o destino ou nome do cruzeiro"
          className="pl-14 h-16 bg-background/95 backdrop-blur border-2 border-border/50 rounded-2xl text-lg transition-all duration-300 focus:border-cyan-500 focus:shadow-[0_0_25px_rgba(6,182,212,0.2)] hover:border-border"
        />
      </div>

      <div className="max-w-md mx-auto">
        <Button 
          size="lg" 
          className="w-full h-14 rounded-xl text-base font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group"
        >
          <Anchor className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
          Buscar Cruzeiros
        </Button>
      </div>
    </div>
  );
};

export default CruisesSearchForm;
