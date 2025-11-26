import Link from "next/link";
import {
  TreePine,
  Scissors,
  Leaf,
  Truck,
  Phone,
  ArrowRight,
  Shield,
  Users,
  Award,
  CheckCircle,
  Star,
} from "lucide-react";

const services = [
  {
    icon: TreePine,
    title: "Toaletare Copaci",
    description:
      "Tăiere profesională a ramurilor pentru sănătatea și estetica arborilor dumneavoastră.",
    image: "professional tree trimming service with arborist",
  },
  {
    icon: Scissors,
    title: "Tuns Gazon",
    description:
      "Întreținere regulată a peluzelor pentru un aspect verde și îngrijit tot anul.",
    image: "lawn mowing service green grass garden",
  },
  {
    icon: Leaf,
    title: "Curățare Terenuri",
    description:
      "Eliminarea vegetației spontane și pregătirea terenurilor pentru amenajare.",
    image: "land clearing yard cleanup service",
  },
  {
    icon: Truck,
    title: "Evacuare Deșeuri",
    description:
      "Transport și eliminare responsabilă a materialului vegetal rezultat.",
    image: "green waste removal truck service",
  },
];

const stats = [
  { value: "500+", label: "Lucrări Finalizate" },
  { value: "10+", label: "Ani Experiență" },
  { value: "100%", label: "Clienți Mulțumiți" },
];

const benefits = [
  "Evaluare gratuită la fața locului",
  "Echipament profesional de ultimă generație",
  "Asigurare completă pentru toate lucrările",
  "Prețuri transparente, fără costuri ascunse",
];

const steps = [
  {
    number: "01",
    title: "Contactați-ne",
    description: "Sunați pentru o evaluare gratuită a lucrării.",
  },
  {
    number: "02",
    title: "Evaluare",
    description: "Analizăm și oferim o cotație clară.",
  },
  {
    number: "03",
    title: "Execuție",
    description: "Realizăm lucrările profesional.",
  },
  {
    number: "04",
    title: "Finalizare",
    description: "Curățăm și predăm locația.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* Hero Section - Full Screen */}
      <section className="relative min-h-[100svh] flex items-center bg-gradient-to-b from-gray-50 to-white">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%2316a34a' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 text-center lg:text-left">
              {/* Badge */}
              <div className="animate-fade-in-up inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <TreePine className="h-4 w-4" />
                <span>Servicii Profesionale în București și Ilfov</span>
              </div>

              {/* Main Headline */}
              <h1 className="animate-fade-in-up animation-delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight text-balance">
                Grija Expertă pentru
                <span className="text-primary block mt-1">Spațiile Verzi</span>
              </h1>

              {/* Subheadline */}
              <p className="animate-fade-in-up animation-delay-200 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Toaletare copaci, curățare terenuri și întreținere peisagistică.
                Transformăm orice spațiu verde într-o oază de frumusețe.
              </p>

              {/* CTA Buttons */}
              <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="tel:+40725092933"
                  className="group inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-dark transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5 group-hover:animate-pulse" />
                  Sunați Acum
                </a>
                <Link
                  href="/servicii"
                  className="group inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-primary/30 hover:bg-gray-50 transition-all duration-300"
                >
                  Descoperă Serviciile
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust Badges - Mobile optimized */}
              <div className="animate-fade-in-up animation-delay-400 flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start pt-4">
                {[
                  { icon: Shield, text: "Echipament Pro" },
                  { icon: Users, text: "Echipă Expertă" },
                  { icon: Award, text: "Garantat" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <item.icon className="h-5 w-5 text-primary" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Hero Image with Stats */}
            <div className="relative animate-slide-in-right animation-delay-200">
              {/* Main Image */}
              <div className="relative aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/toaletare-copaci.webp"
                  alt="Servicii profesionale de toaletare copaci"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Stats Cards */}
              <div className="hidden sm:block absolute -left-6 top-1/4 bg-white rounded-2xl p-4 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">500+</p>
                    <p className="text-sm text-gray-500">Lucrări</p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute -right-4 bottom-1/4 bg-white rounded-2xl p-4 shadow-xl animate-float animation-delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">100%</p>
                    <p className="text-sm text-gray-500">Satisfacție</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-gray-400 rounded-full animate-pulse-soft" />
          </div>
        </div>
      </section>

      {/* Stats Bar - Mobile visible */}
      <section className="py-8 bg-primary sm:hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="inline-block text-primary font-medium mb-4">
              Ce Oferim
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Servicii Complete pentru Spații Verzi
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              De la toaletări profesionale până la curățări complete de
              terenuri, avem experiența și echipamentul necesar.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >
                {/* Service Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  {index === 0 && (
                    <img
                      src="/taie-alpin.jpg"
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  {index === 1 && (
                    <img
                      src="/tuns-gazon.jpg"
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  {index === 2 && (
                    <img
                      src="/roaba.jpg"
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  {index === 3 && (
                    <img
                      src="/evacuare-deseuri-lemnoase.jpg"
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/servicii"
              className="group inline-flex items-center gap-2 text-primary font-semibold text-lg hover:gap-3 transition-all"
            >
              Vezi toate serviciile
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Grid */}
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="/suflat-frunze.jpg"
                    alt="Arborist profesionist"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="/trimmer-tuns-gard-viu.webp"
                    alt="Echipament profesional"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="/iedera-pp.jpg"
                    alt="Gazon întreținut"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="/curatare-teren-buruieni.webp"
                    alt="Evacuare deșeuri verzi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-2xl p-6 shadow-xl text-center">
                <p className="text-4xl font-bold">10+</p>
                <p className="text-sm text-white/90">Ani Experiență</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div>
                <span className="inline-block text-primary font-medium mb-4">
                  De Ce Noi?
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
                  Profesionalism și Dedicare în Fiecare Proiect
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Cu peste un deceniu de experiență, oferim servicii de cea mai
                  înaltă calitate pentru grădinile și terenurile dumneavoastră.
                  Ne mândrim cu fiecare lucrare finalizată.
                </p>
              </div>

              {/* Benefits List */}
              <div className="space-y-4">
                {benefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <a
                href="tel:+40700000000"
                className="group inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-dark transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                <Phone className="h-5 w-5" />
                Solicitați o Evaluare Gratuită
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="inline-block text-primary font-medium mb-4">
              Proces Simplu
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cum Lucrăm?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Patru pași simpli de la primul contact până la finalizarea
              lucrării.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Connector Line - Hidden on mobile */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[calc(100%-20%)] h-0.5 bg-gray-200" />
                )}

                <div className="relative bg-white p-6 lg:p-8 rounded-2xl border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 text-center lg:text-left">
                  <span className="inline-block text-5xl lg:text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                    {step.number}
                  </span>
                  <h3 className="font-bold text-xl text-gray-900 mt-2 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Phone className="h-4 w-4" />
            Disponibili 7 zile din 7
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Pregătiți să Transformăm Spațiul Dvs. Verde?
          </h2>

          <p className="text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Contactați-ne astăzi pentru o evaluare gratuită. Oferim servicii
            rapide și profesionale în București și împrejurimi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+40700000000"
              className="group inline-flex items-center justify-center gap-3 bg-primary text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-primary-dark transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.98]"
            >
              <Phone className="h-6 w-6 group-hover:animate-pulse" />
              0725092933
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
