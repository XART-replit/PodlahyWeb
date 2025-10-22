import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[hsl(25_30%_25%)] text-[hsl(30_25%_96%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Naše služby</h3>
            <ul className="space-y-2 text-sm text-[hsl(30_15%_80%)]">
              <li>Pokládka podlah</li>
              <li>Renovace podlah</li>
              <li>Broušení a lakování</li>
              <li>Poradenství a měření</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm text-[hsl(30_15%_80%)]">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+420 777 123 456</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@podlahy-premium.cz</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                <span>Náchodská 123<br />Praha 9, 190 00</span>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">O nás</h3>
            <p className="text-sm text-[hsl(30_15%_80%)] leading-relaxed">
              Jsme rodinná firma s více než 20letou tradicí v pokládce a renovaci podlah. Specializujeme se na práci s přírodním dřevem a moderními materiály.
            </p>
          </div>
        </div>

        <div className="border-t border-[hsl(30_15%_35%)] mt-8 pt-8 text-center text-sm text-[hsl(30_15%_70%)]">
          <p>&copy; 2025 Podlahy Premium. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}
