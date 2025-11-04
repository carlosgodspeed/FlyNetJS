import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import HotelCard from "@/components/cards/HotelCard";
import AnimatedCard from "@/components/cards/AnimatedCard";
import { hotels } from "@/data/hotels";
import "./Lodging.css";

const Lodging = () => {
  return (
    <div className="lodging-page">
      <Header />
      
      <section className="lodging-section">
        <div className="lodging-container">
          <div className="lodging-header">
            <h1>Hospedagem</h1>
            <p>Encontre a acomodação perfeita para sua viagem</p>
          </div>

          <div className="lodging-grid">
            {hotels.map((hotel, index) => (
              <AnimatedCard key={hotel.id} delay={index * 100}>
                <HotelCard {...hotel} />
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

export default Lodging;
