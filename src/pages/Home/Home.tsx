import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import SpecialOffers from "@/components/sections/SpecialOffers";
import AnimatedCard from "@/components/cards/AnimatedCard";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Footer from "@/components/layout/Footer";
import InternationalDestinationCard from "@/components/cards/InternationalDestinationCard";
import { destinations } from "@/data/destinations";
import { internationalPackages } from "@/data/internationalPackages";

import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <Header />
      <HeroSection />

      {/* Destinos nacionais */}
      <section className="destinations-section">
        <div className="container section-inner">
          <div className="section-header animate-fade-in">
            <h2 className="section-title">Descubra sua próxima viagem</h2>
            <p className="section-subtitle">
              Ofertas de pacotes saindo de São Paulo
            </p>
          </div>

          <div className="card-grid">
            {destinations.map((destination, index) => (
              <AnimatedCard key={destination.id} delay={index * 100}>
                <InternationalDestinationCard {...destination} />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Ofertas especiais */}
      <SpecialOffers />

      {/* Destinos internacionais */}
      <section className="international-section">
        <div className="container section-inner">
          <div className="section-header animate-fade-in">
            <h2 className="section-title">Destinos Internacionais</h2>
            <p className="section-subtitle">
              Explore o mundo com ofertas especiais saindo de São Paulo
            </p>
          </div>

          <div className="card-grid">
            {internationalPackages.map((pkg, index) => (
              <AnimatedCard key={pkg.id} delay={index * 100}>
                <InternationalDestinationCard {...pkg} />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home;
