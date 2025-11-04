import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Plane } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-[0_2px_10px_-2px_hsl(var(--primary)/0.1)]">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Plane className="h-7 w-7" />
            <span className="text-xl font-bold tracking-tight">APNAPLLLAIRE</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Início
          </Link>
          <Link to="/ofertas" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Ofertas e Destinos
          </Link>
          <Link to="/minhas-viagens" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Minhas Viagens
          </Link>
          <Link to="/ajuda" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Central de Ajuda
          </Link>
          <Link to="/status-voos" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Status de Voos
          </Link>
        </nav>

        <Link to="/login">
          <Button 
            variant="default" 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Fazer login
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
