import { Plane, Calendar, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SearchForm = () => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative group">
          <Plane className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            placeholder="Origem"
            className="pl-12 h-14 bg-background border-2 border-border rounded-xl transition-all duration-300 focus:border-primary hover:border-primary/50"
          />
        </div>

        <div className="relative group">
          <Plane className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground rotate-90 transition-colors group-focus-within:text-primary" />
          <Input
            placeholder="Destino"
            className="pl-12 h-14 bg-background border-2 border-border rounded-xl transition-all duration-300 focus:border-primary hover:border-primary/50"
          />
        </div>

        <div className="relative group">
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            type="date"
            placeholder="Data de Ida"
            className="pl-12 h-14 bg-background border-2 border-border rounded-xl transition-all duration-300 focus:border-primary hover:border-primary/50"
          />
        </div>

        <div className="relative group">
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            type="date"
            placeholder="Data de Volta"
            className="pl-12 h-14 bg-background border-2 border-border rounded-xl transition-all duration-300 focus:border-primary hover:border-primary/50"
          />
        </div>
      </div>

      <Button
        size="lg"
        className="w-full h-14 rounded-xl text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
      >
        <Search className="mr-2 h-5 w-5" />
        Procurar
      </Button>
    </div>
  );
};

export default SearchForm;
