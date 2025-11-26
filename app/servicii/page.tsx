import { TreePine, Scissors, Leaf, Truck, Axe, Sprout, Fence, Recycle, Phone } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Servicii Efectuate | GreenTree Pro",
  description:
    "Servicii complete de toaletare copaci, defrisări, tuns gazon, curățare terenuri și întreținere spații verzi în București.",
}

const services = [
  {
    icon: TreePine,
    title: "Toaletare Copaci",
    description:
      "Tăiere profesională a crengilor uscate, bolnave sau periculoase. Asigurăm forma corectă a coroanei pentru sănătatea arborelui și siguranța proprietății.",
    features: ["Alpiniști utilitari calificați", "Orice înălțime", "Toate speciile de arbori"],
  },
  {
    icon: Axe,
    title: "Defrisări Arbori",
    description:
      "Îndepărtarea în siguranță a copacilor periculoși, uscați sau nedoriți. Lucrări controlate cu echipament specializat pentru spații limitate.",
    features: ["Tăiere controlată", "Zone dificil accesibile", "Arbori de mari dimensiuni"],
  },
  {
    icon: Scissors,
    title: "Tuns Gazon",
    description:
      "Servicii de cosit și întreținere peluze pentru aspect îngrijit pe tot parcursul anului. Programe de întreținere personalizate.",
    features: ["Echipament profesional", "Întreținere periodică", "Fertilizare opțională"],
  },
  {
    icon: Leaf,
    title: "Curățare Terenuri",
    description:
      "Eliminarea vegetației spontane, buruienilor și pregătirea terenurilor pentru construcții sau amenajări peisagistice.",
    features: ["Defrisare ambrozie", "Vegetație densă", "Pregătire teren"],
  },
  {
    icon: Fence,
    title: "Tuns Gard Viu",
    description:
      "Modelare și întreținere garduri vii de orice tip. Asigurăm forma dorită și densitatea optimă a vegetației.",
    features: ["Toate tipurile de garduri", "Forme personalizate", "Întreținere sezonieră"],
  },
  {
    icon: Sprout,
    title: "Frezare Rădăcini",
    description:
      "Îndepărtarea cioatelor și rădăcinilor rămase după tăierea copacilor. Pregătirea terenului pentru replantare sau alte utilizări.",
    features: ["Echipament specializat", "Orice dimensiune", "Curățare completă"],
  },
  {
    icon: Recycle,
    title: "Tocare Crengi",
    description:
      "Transformarea materialului lemnos rezultat în așchii sau tocătură. Soluție ecologică pentru valorificarea deșeurilor vegetale.",
    features: ["Tocător profesional", "Mulci pentru grădină", "Reciclare responsabilă"],
  },
  {
    icon: Truck,
    title: "Evacuare Material",
    description:
      "Transport și eliminare responsabilă a întregului material vegetal rezultat din lucrări. Lăsăm locația curată.",
    features: ["Transport inclus", "Eliminare legală", "Curățenie finală"],
  },
]

export default function ServiciiPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">Servicii Efectuate</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Oferim o gamă completă de servicii pentru îngrijirea copacilor și a spațiilor verzi. Fiecare lucrare este
              realizată cu profesionalism și atenție la detalii.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 lg:p-8 bg-white rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h2>
                    <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                    <ul className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">Aveți Nevoie de Un Serviciu?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contactați-ne telefonic pentru o evaluare gratuită. Vă vom oferi o soluție adaptată nevoilor dumneavoastră.
          </p>
          <a
            href="tel:+40700000000"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            <Phone className="h-5 w-5" />
            Sunați: 0700 000 000
          </a>
        </div>
      </section>
    </div>
  )
}
