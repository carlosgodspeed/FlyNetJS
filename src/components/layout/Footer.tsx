import { Plane, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 mt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-primary mb-4">
              <Plane className="h-6 w-6" />
              <span className="text-xl font-bold">FlyNet</span>
            </div>
            <p className="text-sm text-background/70 mb-4">
              Descubra o mundo com as melhores ofertas de viagens e hospedagens.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-background">Viagens</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/voos" className="hover:text-primary transition-colors">Voos</Link></li>
              <li><Link to="/hospedagem" className="hover:text-primary transition-colors">Hotéis</Link></li>
              <li><Link to="/pacotes" className="hover:text-primary transition-colors">Pacotes</Link></li>
              <li><Link to="/cruzeiros" className="hover:text-primary transition-colors">Cruzeiros</Link></li>
              <li><Link to="/internacional" className="hover:text-primary transition-colors">Internacionais</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-background">Suporte</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/ajuda" className="hover:text-primary transition-colors">Central de Ajuda</Link></li>
              <li><Link to="/minhas-viagens" className="hover:text-primary transition-colors">Minhas Reservas</Link></li>
              <li><Link to="/cancelamentos" className="hover:text-primary transition-colors">Cancelamentos</Link></li>
              <li><Link to="/reembolsos" className="hover:text-primary transition-colors">Reembolsos</Link></li>
              <li><Link to="/contato" className="hover:text-primary transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-background">Empresa</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/sobre" className="hover:text-primary transition-colors">Sobre Nós</Link></li>
              <li><Link to="/carreiras" className="hover:text-primary transition-colors">Carreiras</Link></li>
              <li><Link to="/imprensa" className="hover:text-primary transition-colors">Imprensa</Link></li>
              <li><Link to="/termos" className="hover:text-primary transition-colors">Termos de Uso</Link></li>
              <li><Link to="/privacidade" className="hover:text-primary transition-colors">Privacidade</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6 text-center text-sm text-background/60">
          <p>© 2024 FlyNet. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
