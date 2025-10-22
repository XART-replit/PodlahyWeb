import { Link } from "wouter";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import heroImage from "@assets/generated_images/Modern_living_room_hardwood_floor_b6ba359d.png";
import oakImage from "@assets/generated_images/Oak_wood_flooring_texture_677e6174.png";
import vinylImage from "@assets/generated_images/Vinyl_flooring_sample_c8a70666.png";
import laminateImage from "@assets/generated_images/Laminate_flooring_sample_bbfdd5e3.png";
import diningImage from "@assets/generated_images/Dining_room_walnut_flooring_444a769a.png";
import bedroomImage from "@assets/generated_images/Bedroom_ash_wood_floor_98f8ef9b.png";

export default function Home() {
  const services = [
    {
      title: "Pokládka podlah",
      description: "Profesionální pokládka dřevěných, vinylových a laminátových podlah s garancí kvality.",
      features: ["Přesné měření", "Odborná montáž", "5 let záruka"],
    },
    {
      title: "Renovace podlah",
      description: "Oživíme vaše staré podlahy. Broušení, lakování a opravy s důrazem na detail.",
      features: ["Broušení parkety", "Nové lakování", "Opravy poškození"],
    },
    {
      title: "Poradenství",
      description: "Poradíme vám s výběrem materiálu a designu podlah přesně podle vašich potřeb.",
      features: ["Návrh designu", "Výběr materiálů", "Cenová kalkulace"],
    },
  ];

  const gallery = [
    { image: oakImage, title: "Dubová podlaha" },
    { image: vinylImage, title: "Vinylová podlaha" },
    { image: laminateImage, title: "Laminátová podlaha" },
    { image: diningImage, title: "Ořechová podlaha - jídelna" },
    { image: bedroomImage, title: "Jasanová podlaha - ložnice" },
  ];

  return (
    <>
      <SEO
        title="Domů"
        description="Profesionální pokládka a renovace podlah v Praze. Více než 20 let zkušeností s dřevěnými, vinylovými a laminátovými podlahami. Garancovaná kvalita."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg" data-testid="text-hero-title">
            Kvalitní podlahy<br />pro váš domov
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-md text-white/95" data-testid="text-hero-subtitle">
            Více než 20 let zkušeností s pokládkou a renovací podlah.<br />
            Řemeslná kvalita s garancí spokojenosti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt">
              <Button
                size="lg"
                data-testid="button-hero-contact"
                className="bg-primary text-primary-foreground hover-elevate active-elevate-2 text-lg px-8 py-6"
              >
                Nezávazná poptávka
              </Button>
            </Link>
            <Link href="/cenik">
              <Button
                size="lg"
                variant="outline"
                data-testid="button-hero-pricing"
                className="bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white/30 text-lg px-8 py-6"
              >
                Zobrazit ceník
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-services-title">
              Naše služby
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kompletní péče o vaše podlahy od návrhu přes realizaci až po pravidelnou údržbu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card key={index} data-testid={`card-service-${index}`} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-2xl font-semibold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-gallery-title">
              Naše realizace
            </h2>
            <p className="text-lg text-muted-foreground">
              Podívejte se na ukázky našich dokončených projektů
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item, index) => (
              <div
                key={index}
                data-testid={`gallery-item-${index}`}
                className="group relative aspect-video overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-medium">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">
            Připraveni realizovat váš projekt?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Kontaktujte nás ještě dnes a získejte nezávaznou cenovou nabídku zdarma
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt">
              <Button
                size="lg"
                data-testid="button-cta-contact"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
              >
                Kontaktovat nás
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              data-testid="button-cta-phone"
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6"
              asChild
            >
              <a href="tel:+420777123456">
                <Phone className="mr-2 h-5 w-5" />
                +420 777 123 456
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Podlahy Premium",
            "description": "Profesionální pokládka a renovace podlah v Praze",
            "telephone": "+420777123456",
            "email": "info@podlahy-premium.cz",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Náchodská 123",
              "addressLocality": "Praha 9",
              "postalCode": "190 00",
              "addressCountry": "CZ"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "50.0755",
              "longitude": "14.4378"
            },
            "openingHours": "Mo-Fr 08:00-17:00",
            "priceRange": "$$",
            "areaServed": {
              "@type": "City",
              "name": "Praha"
            }
          })
        }}
      />
    </>
  );
}
