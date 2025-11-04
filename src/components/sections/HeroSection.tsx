import SearchTabs from "@/components/forms/SearchTabs";

const HeroSection = () => {
  return (
    <section 
      className="relative overflow-hidden py-20 md:py-28 px-4"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(/images/hero-bg.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/20"></div>
      
      <div className="container relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Descubra o mundo com a gente
          </h1>
          <p className="text-lg md:text-2xl text-white/95 max-w-3xl mx-auto drop-shadow-md font-light">
            Realize seus sonhos de viagem. As melhores ofertas de voos, pacotes e hospedagem estão aqui.
          </p>
        </div>
        
        <div className="animate-slide-up">
          <SearchTabs />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
