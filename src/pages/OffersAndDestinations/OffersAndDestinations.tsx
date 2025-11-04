import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import InternationalDestinationCard from "@/components/cards/InternationalDestinationCard";
import AnimatedCard from "@/components/cards/AnimatedCard";
import { specialOffers } from "@/data/specialOffers";
import { destinations } from "@/data/destinations";
import "./OffersAndDestinations.css";

const OffersAndDestinations = () => {
  return (
    <div className="offers-page">
      <Header />
      
      <section className="offers-section">
        <div className="offers-container">
          <div className="offers-header">
            <h1>Ofertas e Destinos</h1>
            <p>Descubra as melhores ofertas para seus destinos favoritos</p>
          </div>

          <div className="offers-block">
            <h2>Ofertas Especiais</h2>
            <div className="offers-grid">
              {specialOffers.map((offer, index) => (
                <AnimatedCard key={offer.id} delay={index * 100}>
                  <InternationalDestinationCard {...offer} />
                </AnimatedCard>
              ))}
            </div>
          </div>

          <div className="offers-block">
            <h2>Destinos Populares</h2>
            <div className="offers-grid">
              {destinations.map((destination, index) => (
                <AnimatedCard key={destination.id} delay={index * 100}>
                  <InternationalDestinationCard {...destination} />
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default OffersAndDestinations;
