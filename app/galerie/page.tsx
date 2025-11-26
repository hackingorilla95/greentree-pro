import type { Metadata } from "next";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Galerie | GreenTree Pro",
  description:
    "Galerie foto cu lucrări de toaletare copaci, defrisări și amenajări realizate de echipa GreenTree Pro.",
};

const galleryItems = [
  {
    src: "/copac-inalt.jpg",
    alt: "Toaletare copac înalt",
    category: "Toaletări",
  },
  {
    src: "/taie-earba.jpg",
    alt: "Gazon proaspăt tuns",
    category: "Tuns Gazon",
  },
  {
    src: "/copac-periculos.jpg",
    alt: "Defrisare copac periculos",
    category: "Defrisări",
  },
  {
    src: "/curatare-terenus.webp",
    alt: "Teren curățat",
    category: "Curățare Teren",
  },
  {
    src: "/tuns-foarfeca-mare.jpg",
    alt: "Gard viu tuns",
    category: "Gard Viu",
  },
  {
    src: "/taiat-gard-viu.jpg",
    alt: "Coroană modelată",
    category: "Toaletări",
  },
  {
    src: "/buturuga.jpg",
    alt: "Frezare ciot",
    category: "Frezare",
  },
  {
    src: "/vegetatie-spontana.jpg",
    alt: "Vegetație spontană înainte",
    category: "Curățare Teren",
  },
  {
    src: "/gradina-frumix.jpg",
    alt: "Grădină întreținută",
    category: "Întreținere",
  },
];

export default function GaleriePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Galerie Lucrări
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Vizualizați o selecție din proiectele noastre recente. Fiecare
              imagine reflectă dedicarea și profesionalismul echipei noastre.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl aspect-[4/3]"
              >
                <img
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-xs text-white/80 uppercase tracking-wide">
                      {item.category}
                    </span>
                    <p className="text-white font-medium">{item.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
            Proiectul Dvs. Poate Fi Următorul
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contactați-ne pentru o evaluare gratuită și transformați spațiul
            verde în realitate.
          </p>
          <a
            href="tel:+40725092933"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <Phone className="h-5 w-5" />
            Sunați: 0725092933
          </a>
        </div>
      </section>
    </div>
  );
}
