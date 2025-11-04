import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Plane, Heart, Award, Users } from "lucide-react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about">
      <Header />

      <section className="about-section">
        <div className="container">
          <div className="about-header">
            <h1 className="about-title">Sobre Nós</h1>
            <p className="about-subtitle">
              Conectando pessoas aos seus sonhos de viagem
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <Plane className="icon" />
              <h3 className="card-title">Nossa Missão</h3>
              <p className="card-text">
                Proporcionar experiências de viagem inesquecíveis com as melhores
                ofertas e o melhor atendimento do mercado. Nosso compromisso é
                tornar cada viagem especial e acessível.
              </p>
            </div>

            <div className="about-card">
              <Heart className="icon" />
              <h3 className="card-title">Nossos Valores</h3>
              <p className="card-text">
                Transparência, qualidade e satisfação do cliente são os pilares
                que guiam todas as nossas ações. Acreditamos em criar
                relacionamentos duradouros baseados na confiança.
              </p>
            </div>

            <div className="about-card">
              <Award className="icon" />
              <h3 className="card-title">Nossa História</h3>
              <p className="card-text">
                Desde 2024, ajudamos milhares de pessoas a realizar seus sonhos
                de viagem. Com uma equipe dedicada e parcerias estratégicas, nos
                tornamos referência no mercado.
              </p>
            </div>

            <div className="about-card">
              <Users className="icon" />
              <h3 className="card-title">Nossa Equipe</h3>
              <p className="card-text">
                Profissionais apaixonados por viagens, prontos para ajudar você
                a encontrar o destino perfeito. Nossa equipe está disponível
                24/7 para garantir sua tranquilidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default AboutUs;
