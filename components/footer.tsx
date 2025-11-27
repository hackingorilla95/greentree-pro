import Link from "next/link";
import { TreePine, Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <TreePine className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl text-white">
                Toaletare Copaci Bucuresti
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Servicii profesionale de toaletare copaci și îngrijire spații
              verzi pentru clienți rezidențiali și comerciali.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Pagini</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Acasă
                </Link>
              </li>
              <li>
                <Link
                  href="/despre-noi"
                  className="hover:text-primary transition-colors"
                >
                  Despre Noi
                </Link>
              </li>
              <li>
                <Link
                  href="/servicii"
                  className="hover:text-primary transition-colors"
                >
                  Servicii Efectuate
                </Link>
              </li>
              <li>
                <Link
                  href="/galerie"
                  className="hover:text-primary transition-colors"
                >
                  Galerie
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">Servicii</h3>
            <ul className="space-y-2 text-sm">
              <li>Toaletare Copaci</li>
              <li>Defrisări Arbori</li>
              <li>Tuns Gazon</li>
              <li>Curățare Terenuri</li>
              <li>Tuns Gard Viu</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-primary" />
                <div>
                  <a
                    href="tel:+40725092933"
                    className="hover:text-primary transition-colors"
                  >
                    0725092933
                  </a>
                  <br />
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-primary" />
                <span>București și Ilfov</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-primary" />
                <span>Luni - Sâmbătă: 8:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center">
          <p>
            &copy; {new Date().getFullYear()} Toaletare Copaci Bucuresti. Toate
            drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
