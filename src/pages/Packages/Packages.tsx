import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import PackageCard from "@/components/cards/PackageCard";
import AnimatedCard from "@/components/cards/AnimatedCard";
import { packages } from "@/data/packages";
import "./Packages.css";

const Packages = () => {
  return (
    <div className="packages-page">
      <Header />
      
      <section className="packages-section">
        <div className="packages-container">
          <div className="packages-header">
            <h1>Pacotes de Viagem</h1>
            <p>Pacotes completos com voo, hotel e passeios inclusos</p>
          </div>

          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <AnimatedCard key={pkg.id} delay={index * 100}>
                <PackageCard {...pkg} />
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

export default Packages;
