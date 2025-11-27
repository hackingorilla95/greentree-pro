import { Shield, Target, Heart, Clock, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Despre Noi | Toaletare Copaci Bucuresti",
  description:
    "Echipa Toaletare Copaci Bucuresti - profesioniști cu experiență în toaletare copaci și îngrijire spații verzi. Aflați povestea noastră.",
};

const values = [
  {
    icon: Shield,
    title: "Siguranță",
    description:
      "Prioritizăm siguranța echipei și a proprietății dumneavoastră în fiecare lucrare.",
  },
  {
    icon: Target,
    title: "Calitate",
    description:
      "Standarde înalte de execuție și atenție la detalii în tot ceea ce facem.",
  },
  {
    icon: Heart,
    title: "Respect",
    description: "Respectăm natura, clienții și comunitatea în care activăm.",
  },
  {
    icon: Clock,
    title: "Punctualitate",
    description:
      "Respectăm termenele stabilite și comunicăm transparent pe tot parcursul.",
  },
];

const stats = [
  { value: "10+", label: "Ani Experiență" },
  { value: "500+", label: "Lucrări Finalizate" },
  { value: "100%", label: "Clienți Mulțumiți" },
  { value: "24h", label: "Răspuns Rapid" },
];

const reasons = [
  "Echipament profesional de ultimă generație",
  "Personal calificat și cu experiență",
  "Asigurare completă pentru toate lucrările",
  "Prețuri transparente, fără costuri ascunse",
  "Curățenie completă după finalizare",
  "Consultanță gratuită pentru proiecte",
];

export default function DespreNoiPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Despre Toaletare Copaci Bucuresti
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Suntem o echipă dedicată îngrijirii spațiilor verzi, cu peste 15
              ani de experiență în domeniul toaletării copacilor și amenajării
              terenurilor.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Povestea Noastră
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Cu o pasiune autentică pentru natură și dorința de a oferi
                  servicii de calitate în domeniul arboricol. Am crescut
                  constant, investind în echipamente moderne și în pregătirea
                  echipei.
                </p>
                <p>
                  Deservim atât clienți rezidențiali cât și instituționali în
                  București și județul Ilfov. De la toaletări simple până la
                  defrisări complexe, abordăm fiecare proiect cu același nivel
                  de profesionalism și dedicare.
                </p>
                <p>
                  Credem că un mediu verde îngrijit contribuie la calitatea
                  vieții, de aceea ne străduim să oferim servicii care să facă
                  diferența pentru clienții noștri.
                </p>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
              <img
                src="/copac-galben.jpg"
                alt="Echipa Toaletare Copaci Bucuresti"
                className="rounded-2xl object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Valorile Noastre
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Principiile care ne ghidează în fiecare zi și în fiecare proiect.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden order-2 lg:order-1">
              <img
                src="/drujba-br.webp"
                alt="Echipament profesional"
                className="rounded-2xl object-cover w-full h-full"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                De Ce Să Ne Alegeți?
              </h2>
              <ul className="space-y-4">
                {reasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
