import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Plane, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Plane className="h-7 w-7" />
            <span className="text-xl font-bold tracking-tight">FlyNet</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Início
          </Link>
          <Link to="/voos" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Voos
          </Link>
          <Link to="/pacotes" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Pacotes
          </Link>
          <Link to="/hospedagens" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Hospedagens
          </Link>
          <Link to="/internacional" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Internacional
          </Link>
          <Link to="/cruzeiros" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Cruzeiros
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/auth" className="hidden md:block">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              Fazer login
            </Button>
          </Link>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container py-4 flex flex-col gap-3">
            <Link to="/" className="text-sm font-medium py-2 text-foreground/80 hover:text-foreground">
              Início
            </Link>
            <Link to="/voos" className="text-sm font-medium py-2 text-foreground/80 hover:text-foreground">
              Voos
            </Link>
            <Link to="/pacotes" className="text-sm font-medium py-2 text-foreground/80 hover:text-foreground">
              Pacotes
            </Link>
            <Link to="/hospedagens" className="text-sm font-medium py-2 text-foreground/80 hover:text-foreground">
              Hospedagens
            </Link>
            <Link to="/internacional" className="text-sm font-medium py-2 text-foreground/80 hover:text-foreground">
              Internacional
            </Link>
            <Link to="/cruzeiros" className="text-sm font-medium py-2 text-foreground/80 hover:text-foreground">
              Cruzeiros
            </Link>
            <Link to="/auth">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mt-2">
                Fazer login
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
