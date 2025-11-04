import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import SearchForm from "@/components/forms/SearchForm";
import "./Flights.css";

const Flights = () => {
  return (
    <div className="flights">
      <Header />

      <section className="flights-section">
        <div className="container">
          <div className="flights-header">
            <h1 className="flights-title">Buscar Voos</h1>
            <p className="flights-subtitle">
              Encontre as melhores ofertas de passagens aéreas
            </p>
          </div>

          <div className="flights-card">
            <SearchForm />
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Flights;
