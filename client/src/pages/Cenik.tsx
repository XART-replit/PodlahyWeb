import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { CheckCircle2 } from "lucide-react";
import oakImage from "@assets/generated_images/Oak_wood_flooring_texture_677e6174.png";
import vinylImage from "@assets/generated_images/Vinyl_flooring_sample_c8a70666.png";
import laminateImage from "@assets/generated_images/Laminate_flooring_sample_bbfdd5e3.png";

export default function Cenik() {
  const materials = [
    {
      title: "Dřevěné podlahy",
      description: "Přírodní dřevo - dub, jasan, ořech",
      image: oakImage,
      price: "Od 1 200 Kč/m²",
      features: [
        "Masivní dřevo",
        "Třívrstvé parkety",
        "Dvouvrstvé parkety",
        "Povrchová úprava UV lak nebo olej",
      ],
    },
    {
      title: "Vinylové podlahy",
      description: "Moderní a odolné",
      image: vinylImage,
      price: "Od 400 Kč/m²",
      features: [
        "Voděodolné",
        "Snadná údržba",
        "Velký výběr dekorů",
        "Tichá chůze",
      ],
    },
    {
      title: "Laminátové podlahy",
      description: "Praktické a cenově dostupné",
      image: laminateImage,
      price: "Od 250 Kč/m²",
      features: [
        "Odolné proti poškrábání",
        "Snadná instalace",
        "Různé třídy zatížení",
        "Realistický vzhled dřeva",
      ],
    },
  ];

  const services = [
    { name: "Pokládka dřevěných podlah", price: "Od 350 Kč/m²" },
    { name: "Pokládka vinylových podlah", price: "Od 200 Kč/m²" },
    { name: "Pokládka laminátových podlah", price: "Od 150 Kč/m²" },
    { name: "Broušení parkety (3 fáze)", price: "Od 280 Kč/m²" },
    { name: "Lakování podlahy", price: "Od 180 Kč/m²" },
    { name: "Olejování podlahy", price: "Od 200 Kč/m²" },
    { name: "Kompletní renovace parkety", price: "Od 450 Kč/m²" },
    { name: "Opravy poškozených míst", price: "Dle rozsahu" },
    { name: "Zaměření a konzultace", price: "Zdarma" },
  ];

  return (
    <>
      <SEO
        title="Ceník"
        description="Přehledný ceník pokládky a renovace podlah. Dřevěné podlahy od 1200 Kč/m², vinylové od 400 Kč/m², laminátové od 250 Kč/m². Získejte nezávaznou nabídku."
        path="/cenik"
      />

      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">
              Ceník služeb
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Transparentní ceny za kvalitní práci. Všechny ceny jsou orientační a zahrnují práci.
              Materiál se účtuje dle skutečné spotřeby.
            </p>
          </div>
        </section>

        {/* Materials Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-materials-title">
                Materiály
              </h2>
              <p className="text-lg text-muted-foreground">
                Pracujeme pouze s kvalitními materiály od ověřených dodavatelů
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {materials.map((material, index) => (
                <Card key={index} data-testid={`card-material-${index}`} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={material.image}
                      alt={material.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl">{material.title}</CardTitle>
                    <CardDescription className="text-base">{material.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-primary">{material.price}</span>
                      <span className="text-sm text-muted-foreground ml-2">+ pokládka</span>
                    </div>
                    <ul className="space-y-2">
                      {material.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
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

        {/* Services Pricing Table */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-services-title">
                Ceník prací
              </h2>
              <p className="text-lg text-muted-foreground">
                Profesionální pokládka a renovace s garancí kvality
              </p>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-card rounded-xl overflow-hidden shadow-md">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="text-left py-4 px-6 font-semibold">Služba</th>
                    <th className="text-right py-4 px-6 font-semibold">Cena</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service, index) => (
                    <tr
                      key={index}
                      data-testid={`row-service-${index}`}
                      className={`border-b border-border last:border-0 ${
                        index % 2 === 0 ? "bg-card" : "bg-background"
                      }`}
                    >
                      <td className="py-4 px-6 text-foreground">{service.name}</td>
                      <td className="py-4 px-6 text-right font-medium text-primary">
                        {service.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {services.map((service, index) => (
                <Card key={index} data-testid={`card-service-mobile-${index}`}>
                  <CardContent className="p-4 flex justify-between items-center">
                    <span className="text-foreground font-medium">{service.name}</span>
                    <span className="text-primary font-bold">{service.price}</span>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 p-6 bg-accent rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Poznámka:</strong> Všechny ceny jsou orientační a mohou se lišit v závislosti na konkrétních podmínkách (stav podkladu, přístupnost, rozsah prací). Po nezávazném zaměření vám zašleme přesnou cenovou nabídku.
              </p>
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Proč si vybrat nás
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Garance kvality", desc: "5 let záruka na veškeré práce" },
                { title: "Zkušenosti", desc: "Více než 20 let v oboru" },
                { title: "Férové ceny", desc: "Bez skrytých poplatků" },
                { title: "Rychlost", desc: "Termíny dle vašich požadavků" },
              ].map((advantage, index) => (
                <Card key={index} data-testid={`card-advantage-${index}`}>
                  <CardContent className="p-6 text-center">
                    <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">{advantage.title}</h3>
                    <p className="text-sm text-muted-foreground">{advantage.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
