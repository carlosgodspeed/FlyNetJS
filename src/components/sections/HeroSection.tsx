import SearchTabs from "@/components/forms/SearchTabs";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60" />
      
      {/* Content */}
      <div className="container relative z-10 max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-background/10 backdrop-blur-sm rounded-full border border-background/20">
            <span className="text-2xl">✈️</span>
            <span className="text-sm font-medium text-background">Sua próxima aventura começa aqui</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-background mb-6 drop-shadow-2xl leading-tight">
            Descubra o mundo
            <br />
            <span className="text-accent">com a gente</span>
          </h1>
          
          <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto drop-shadow-lg font-light leading-relaxed">
            Realize seus sonhos de viagem. As melhores ofertas de voos, pacotes e hospedagem estão aqui.
          </p>
        </div>
        
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <SearchTabs />
        </div>
      </div>
      
      {/* Bottom fade effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
