import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Button } from "@/components/ui/button";
import { Briefcase, TrendingUp, Users, Globe } from "lucide-react";
import "./Careers.css";

const Careers = () => {
  return (
    <div className="careers">
      <Header />
      
      <section className="careers-section">
        <div className="container">
          <div className="careers-header">
            <h1 className="careers-title">Carreiras</h1>
            <p className="careers-subtitle">
              Faça parte da nossa equipe e ajude pessoas a realizarem seus sonhos
            </p>
          </div>

          <div className="careers-grid">
            <div className="careers-card">
              <Briefcase className="careers-icon" />
              <h3 className="careers-card-title">Oportunidades</h3>
              <p className="careers-card-text">Vagas em diversas áreas</p>
            </div>

            <div className="careers-card">
              <TrendingUp className="careers-icon" />
              <h3 className="careers-card-title">Crescimento</h3>
              <p className="careers-card-text">Plano de carreira estruturado</p>
            </div>

            <div className="careers-card">
              <Users className="careers-icon" />
              <h3 className="careers-card-title">Equipe</h3>
              <p className="careers-card-text">Ambiente colaborativo</p>
            </div>

            <div className="careers-card">
              <Globe className="careers-icon" />
              <h3 className="careers-card-title">Benefícios</h3>
              <p className="careers-card-text">Descontos em viagens</p>
            </div>
          </div>

          <div className="careers-vagas">
            <h2 className="vagas-title">Vagas Disponíveis</h2>
            
            <div className="vagas-lista">
              <div className="vaga">
                <h3 className="vaga-titulo">Agente de Viagens</h3>
                <p className="vaga-info">São Paulo, SP • Tempo Integral</p>
                <Button className="vaga-btn">Candidatar-se</Button>
              </div>

              <div className="vaga">
                <h3 className="vaga-titulo">Atendimento ao Cliente</h3>
                <p className="vaga-info">Remoto • Tempo Integral</p>
                <Button className="vaga-btn">Candidatar-se</Button>
              </div>

              <div className="vaga">
                <h3 className="vaga-titulo">Desenvolvedor Full Stack</h3>
                <p className="vaga-info">Híbrido • Tempo Integral</p>
                <Button className="vaga-btn">Candidatar-se</Button>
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

export default Careers;
