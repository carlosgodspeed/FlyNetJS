import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import InternationalDestinationCard from "@/components/cards/InternationalDestinationCard";
import AnimatedCard from "@/components/cards/AnimatedCard";
import { internationalPackages } from "@/data/internationalPackages";
import "./InternationalPackages.css";

const InternationalPackages = () => {
  return (
    <div className="international-page">
      <Header />
      
      <section className="international-section">
        <div className="international-container">
          <div className="international-header">
            <h1>Pacotes Internacionais</h1>
            <p>Explore o mundo com nossos pacotes internacionais</p>
          </div>

          <div className="international-grid">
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

export default InternationalPackages;
