import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import InternationalDestinationCard from "@/components/cards/InternationalDestinationCard";
import { specialOffers } from "@/data/specialOffers";

const SpecialOffers = () => {
  return (
    <section 
      className="relative py-16 px-4"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.88)), url(/images/plane-pattern-bg.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="mb-12 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-accent/10 rounded-full">
            <span className="text-2xl">💎</span>
            <span className="text-sm font-semibold text-accent">Ofertas Exclusivas</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Ofertas Especiais da Semana
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aproveite descontos incríveis por tempo limitado
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {specialOffers.map((offer, index) => (
              <CarouselItem key={offer.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <InternationalDestinationCard {...offer} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default SpecialOffers;
