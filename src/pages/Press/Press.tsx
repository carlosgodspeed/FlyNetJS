import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Newspaper, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./Press.css";

const Press = () => {
  return (
    <div className="press-page">
      <Header />
      
      <section className="press-section">
        <div className="press-container">
          <div className="press-header">
            <h1>Imprensa</h1>
            <p>Informações para a mídia e assessoria de imprensa</p>
          </div>

          <div className="press-grid">
            <div className="press-card">
              <Newspaper className="press-icon" />
              <h3>Notícias</h3>
              <p>Últimas novidades da empresa</p>
            </div>

            <div className="press-card">
              <Download className="press-icon" />
              <h3>Kit de Imprensa</h3>
              <p>Logos e materiais para download</p>
            </div>

            <div className="press-card">
              <Mail className="press-icon" />
              <h3>Contato</h3>
              <p>imprensa@apnaplllaire.com</p>
            </div>
          </div>

          <div className="press-news">
            <h2>Comunicados Recentes</h2>
            
            <div className="press-news-list">
              <div className="press-news-item">
                <p className="press-date">15 de Janeiro, 2025</p>
                <h3>APNAPLLLAIRE anuncia expansão de rotas internacionais</h3>
                <p>Novos destinos na Europa e Ásia com preços promocionais de lançamento.</p>
                <Button variant="outline">Ler mais</Button>
              </div>

              <div className="press-news-item">
                <p className="press-date">03 de Janeiro, 2025</p>
                <h3>Prêmio de Melhor Agência de Viagens Online 2024</h3>
                <p>Reconhecimento pela excelência no atendimento e inovação tecnológica.</p>
                <Button variant="outline">Ler mais</Button>
              </div>

              <div className="press-news-item no-border">
                <p className="press-date">20 de Dezembro, 2024</p>
                <h3>Parceria com principais companhias aéreas mundiais</h3>
                <p>Acordo garante melhores preços e mais opções de voos para clientes.</p>
                <Button variant="outline">Ler mais</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Press;
