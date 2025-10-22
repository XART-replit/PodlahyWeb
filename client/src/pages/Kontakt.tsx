import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { SEO } from "@/components/SEO";

const contactFormSchema = z.object({
  name: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string().email("Neplatná e-mailová adresa"),
  phone: z.string().min(9, "Neplatné telefonní číslo"),
  message: z.string().min(10, "Zpráva musí mít alespoň 10 znaků"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Kontakt() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Form submitted:", data);
    
    toast({
      title: "Zpráva odeslána",
      description: "Děkujeme za vaši zprávu. Ozveme se vám co nejdříve.",
    });
    
    form.reset();
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      content: "+420 777 123 456",
      link: "tel:+420777123456",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "info@podlahy-premium.cz",
      link: "mailto:info@podlahy-premium.cz",
    },
    {
      icon: MapPin,
      title: "Adresa",
      content: "Náchodská 123, Praha 9, 190 00",
      link: "https://maps.google.com/?q=Náchodská+123+Praha+9",
    },
    {
      icon: Clock,
      title: "Otevírací doba",
      content: "Po-Pá: 8:00 - 17:00",
      link: null,
    },
  ];

  return (
    <>
      <SEO
        title="Kontakt"
        description="Kontaktujte Podlahy Premium pro nezávaznou cenovou nabídku. Telefon: +420 777 123 456, Email: info@podlahy-premium.cz. Jsme tu pro vás Po-Pá 8:00-17:00."
        path="/kontakt"
      />

      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">
              Kontaktujte nás
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Rádi zodpovíme vaše dotazy a připravíme nezávaznou cenovou nabídku
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Poptávkový formulář</CardTitle>
                    <CardDescription>
                      Vyplňte formulář a my se vám ozveme do 24 hodin
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Jméno a příjmení *</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  data-testid="input-name"
                                  placeholder="Jan Novák"
                                  className="bg-background"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>E-mail *</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  data-testid="input-email"
                                  type="email"
                                  placeholder="jan.novak@email.cz"
                                  className="bg-background"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Telefon *</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  data-testid="input-phone"
                                  type="tel"
                                  placeholder="+420 777 123 456"
                                  className="bg-background"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Zpráva *</FormLabel>
                              <FormControl>
                                <Textarea
                                  {...field}
                                  data-testid="input-message"
                                  placeholder="Popište nám váš projekt - typ podlahy, rozměry místnosti, termín realizace..."
                                  rows={6}
                                  className="bg-background resize-none"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          data-testid="button-submit"
                          className="w-full bg-primary text-primary-foreground hover-elevate active-elevate-2"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            "Odesílám..."
                          ) : (
                            <>
                              <Send className="mr-2 h-4 w-4" />
                              Odeslat poptávku
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-foreground mb-6" data-testid="text-contact-info-title">
                    Kontaktní informace
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Jsme rodinná firma s více než 20letou tradicí. Naší prioritou je kvalita a spokojenost našich zákazníků. Neváhejte nás kontaktovat s jakýmkoliv dotazem.
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <Card key={index} data-testid={`card-contact-${index}`} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <info.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                            {info.link ? (
                              <a
                                href={info.link}
                                data-testid={`link-contact-${index}`}
                                className="text-muted-foreground hover:text-primary transition-colors"
                                target={info.link.startsWith("http") ? "_blank" : undefined}
                                rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                              >
                                {info.content}
                              </a>
                            ) : (
                              <p className="text-muted-foreground">{info.content}</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Map */}
                <Card>
                  <CardContent className="p-0">
                    <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2558.4494447371696!2d14.435760076704614!3d50.07550071542784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470b94c6c3f3e3e3%3A0x400af0f66164090!2zUHJhaGEgOSwgQ3plY2hpYQ!5e0!3m2!1sen!2scz!4v1234567890123"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mapa - Podlahy Premium"
                        data-testid="map-location"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
