import { publishedKazanTransfers, kazanTransferAt } from '@/lib/kazan-transfers';
import { KazanTransferPage, kazanTransferMeta } from '@/components/KazanTransfers';
import { TripConstructor } from '@/components/TripConstructor';
import { JourneyHero } from '@/components/JourneyHero';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import { routeMetadata, routeOffer } from '@/lib/route-seo';
import type { Metadata } from "next";
import Link from "next/link";
import { HeroBackground } from "@/components/HeroBackground";
import { AirportHeroForm } from "@/components/AirportHeroForm";
import { AirportPhotoCard } from "@/components/AirportPhotoCard";
import { AirportFeaturesGrid } from "@/components/AirportFeaturesGrid";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AirportConsultationForm } from "@/components/AirportConsultationForm";
import { B2bCtaBlock } from "@/components/B2bCtaBlock";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  airportRoutes,
  getAirportRoute,
  getAirportRoutesByIata,
} from "@/lib/airport-routes-data";
import { getIataAirport } from "@/lib/iata-airports";
import { calcPrice, formatPrice } from "@/lib/routes-data";
import { getAirportRouteHeroImage } from "@/lib/hero-images";
import { FleetTariffCards } from "@/components/FleetTariffCards";
import { TariffTable, defaultBaseFare, defaultExtras } from "@/components/TariffTable";
import { RouteFactsLongread } from "@/components/RouteFactsLongread";
import { HowItWorks3Steps } from "@/components/HowItWorks3Steps";
import { PaymentMethods } from "@/components/PaymentMethods";
import { RouteFaq } from "@/components/RouteFaq";
import { metaAirportRoute } from "@/lib/content-engine/meta";
import { generateAirportRouteContent } from "@/lib/content-engine/copy-airport";
import { iconFor } from "@/lib/content-engine/icon-map";
import {
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  RulerIcon,
  PlaneIcon,
  ShieldCheckIcon,
  UsersIcon,
  BabyIcon,
  WalletIcon,
  Clock,
  Backpack,
  Sparkles,
} from "lucide-react";

export function generateStaticParams() {
  return [...airportRoutes.map((r) => ({iata:r.iata, destination:r.destinationSlug})), ...publishedKazanTransfers.filter(r => !r.toAirport).map(r => ({iata:'kzn',destination:r.slug}))];
}

type Props = { params: Promise<{ iata: string; destination: string }> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {iata,destination}=await params;
  const regional = kazanTransferAt('/airport/'+iata+'/'+destination);
  if (regional) return kazanTransferMeta(regional);
  const airport=getIataAirport(iata),route=getAirportRoute(iata,destination);if(!airport||!route)return {};return routeMetadata({from:'Аэропорт '+airport.name,to:route.destinationName,km:route.km,pricingDistanceM:route.pricingDistanceM,path:'/airport/'+iata+'/'+destination});
}

export default async function AirportRoutePage({ params }: Props) {
  const { iata, destination } = await params;
  const regional = kazanTransferAt('/airport/'+iata+'/'+destination);
  if (regional) return <KazanTransferPage route={regional} />;
  const airport = getIataAirport(iata);
  const route = getAirportRoute(iata, destination);
  if (!airport || !route) notFound();

  const price = formatPrice(calcPrice(route.km, route.pricingDistanceM));
  const sameHubRoutes = getAirportRoutesByIata(iata)
    .filter((r) => r.destinationSlug !== destination)
    .slice(0, 6);
  const heroImage = getAirportRouteHeroImage(iata);
  const illustration = getJourneyIllustration('/airport/' + iata + '/' + destination);

  // Уникальные тексты от content-engine с подстановкой данных маршрута.
  const content = generateAirportRouteContent({
    iata,
    airportName: airport.name,
    airportNameFull: airport.nameFull,
    destinationName: route.destinationName,
    destinationCity: airport.city,
    km: route.km,
    pricingDistanceM: route.pricingDistanceM,
    hours: route.hours,
    uniqueIntro: route.uniqueIntro,
    uniqueRouteDesc: route.uniqueRouteDesc,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: `Минивэн ${airport.name} → ${route.destinationName}`,
    description: `Минивэн на до 7 мест из аэропорта ${airport.nameFull} в ${route.destinationName}. Цена от ${price} ₽ за машину.`,
    image: illustration
      ? `https://zakazminivena.ru${illustration.src}`
      : `https://zakazminivena.ru/images/heroes/${iata}.webp`,
    provider: {
      "@type": "Organization",
      name: "ЗаказМинивэна.ru",
      url: "https://zakazminivena.ru",
      telephone: "+79185875454",
      email: "mini@zakazminivena.ru",
      logo: "https://zakazminivena.ru/icon-512.png",
    },
    areaServed: [{ "@type": "City", name: airport.city }],
    priceRange: `от ${price} ₽`,
    offers: routeOffer(calcPrice(route.km,route.pricingDistanceM)),
  };

  const advantages = [
    { icon: ShieldCheckIcon, title: "Фикс цена", desc: "Цена за машину, не зависит от пробок" },
    { icon: UsersIcon, title: "До 7 пассажиров", desc: "Просторный салон с местом для багажа" },
    { icon: BabyIcon, title: "Дет.кресла бесплатно", desc: "Бустер, 9–18 кг, 18–36 кг" },
    { icon: ClockIcon, title: "Ожидание 60 мин", desc: "Бесплатно при задержке рейса" },
    { icon: WalletIcon, title: "Безнал и онлайн", desc: "Карта, СБП, по реквизитам для юрлиц" },
    { icon: PlaneIcon, title: "Встреча с табличкой", desc: "В зоне прилёта по фамилии" },
  ];

  return (
    <div className="relative min-h-screen">
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="pt-16">
        <Breadcrumbs
          items={[
            { label: "Главная", href: "/" },
            { label: "Аэропорты", href: "/airport" },
            { label: airport.name, href: `/airport/${iata}` },
            { label: route.destinationName },
          ]}
        />

        {/* ===== HERO (airport route) ===== */}
        {illustration ? <JourneyHero image={illustration} title={'Минивэн ' + airport.name + ' → ' + route.destinationName} description="После прилёта — сразу к вашему адресу. Встретим вашу компанию, поможем с багажом и заранее согласуем детали поездки." price={price} distance={route.km} duration={route.hours} eyebrow="От самолёта — к вашей поездке" /> : <section data-route-hero className="relative overflow-hidden">
          <HeroBackground mobilePosition="top" />
          <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20">
            {/* Бейджи-чеклист */}
            <div className="mb-6 flex flex-wrap justify-center gap-2 sm:justify-start">
              {["Фиксированная цена", "До 7 пассажиров", "Дет.кресло бесплатно", "Без предоплаты"].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald/20 px-3 py-1 text-xs font-medium text-emerald-100 ring-1 ring-emerald-300/30"
                >
                  <CheckIcon className="h-3 w-3" /> {b}
                </span>
              ))}
            </div>

            {/* H1 */}
            <h1 className="mx-auto max-w-3xl text-center text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl sm:text-left lg:text-5xl">
              Минивэн в{" "}
              <span className="underline decoration-emerald-300 decoration-4 underline-offset-4">
                {airport.name} ({iata.toUpperCase()})
              </span>{" "}
              → {route.destinationName} — встретим с табличкой, ждём при задержке рейса
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-center text-base text-white/85 sm:text-left sm:text-lg">
              {content.heroSubtitle}
            </p>
            <p className="sr-only">{content.h1}</p>

            {/* Сетка: форма слева, справа — фото + фичи; низ выравнен. */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <AirportHeroForm
                iata={iata}
                airportShort={airport.name}
                defaultDestination={route.destinationName}
              />
              <div className="flex flex-col gap-4">
                <AirportPhotoCard
                  imageSrc={heroImage}
                  imageAlt={`Минивэн ${airport.name} → ${route.destinationName}`}
                />
                <div className="grow">
                  <AirportFeaturesGrid airportShort={airport.name} />
                </div>
              </div>
            </div>

            {/* Метрики маршрута */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/85 sm:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <RulerIcon className="h-4 w-4 text-emerald-300" />
                Расстояние: <strong className="text-white">{route.km} км</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="h-4 w-4 text-emerald-300" />
                Время в пути: <strong className="text-white">{route.hours}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <WalletIcon className="h-4 w-4 text-emerald-300" />
                Цена: <strong className="text-white">от {price} ₽</strong>
              </span>
            </div>
          </div>
        </section>}

        <TripConstructor routePath={'/airport/'+iata+'/'+destination} />

        {/* ===== CTA / КОМПАКТНАЯ КОНСУЛЬТАЦИЯ ===== */}
        <section id="booking" className="border-t bg-emerald/5 py-16 sm:py-20 scroll-mt-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Заказать минивэн
              </h2>
              <p className="mt-3 text-base text-muted-foreground sm:text-lg">
                Оставьте имя и телефон — перезвоним в течение 7 минут.
              </p>
            </div>
            <AirportConsultationForm
              context={`${airport.name} → ${route.destinationName}`}
            />
          </div>
        </section>

        {/* ===== ЛОНГРИД «ВСЁ, ЧТО НУЖНО ЗНАТЬ» ===== */}
        <RouteFactsLongread
          title={`Всё, что нужно знать о поездке ${airport.name} → ${route.destinationName}`}
          intro={content.intro}
          sections={[
            {
              icon: Clock,
              title: "Маршрут и время в пути",
              paragraph: content.routeDescription,
              callout: content.longreadCallout,
            },
            ...content.sections.map((s) => ({
              icon: iconFor(s.iconKey),
              title: s.title,
              paragraph: s.body,
            })),
          ]}
        />

        {/* ===== ТАРИФНАЯ ТАБЛИЦА ===== */}
        <TariffTable
          modelName="Минивэн до 7 мест"
          title="Тариф и дополнительные услуги"
          baseFare={[
            { label: "В одну сторону", value: `от ${price} ₽`, highlight: true },
            { label: "Туда-обратно за день", value: "по согласованию" },
            ...defaultBaseFare(),
          ]}
          extras={defaultExtras()}
        />

        {/* ===== КАК ЗАКАЗАТЬ ===== */}
        <HowItWorks3Steps bg="muted" />

        {/* ===== ДРУГИЕ НАПРАВЛЕНИЯ ===== */}
        {sameHubRoutes.length > 0 && (
          <section className="border-t bg-emerald/5 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Другие направления из {airport.name}
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Минивэн в любую точку Подмосковья и соседних регионов
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sameHubRoutes.map((r) => (
                  <Link key={r.destinationSlug} href={`/airport/${iata}/${r.destinationSlug}`}>
                    <Card className="h-full p-5 transition-all hover:border-emerald hover:shadow-md">
                      <div className="text-xs uppercase tracking-wide text-emerald">
                        {airport.name} →
                      </div>
                      <div className="mt-1 text-lg font-semibold">{r.destinationName}</div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        {r.km} км · {r.hours}
                      </div>
                      <div className="mt-3 text-base font-bold">
                        от {formatPrice(calcPrice(r.km, r.pricingDistanceM))} ₽
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ===== ДРУГИЕ АЭРОПОРТЫ В ТУ ЖЕ ТОЧКУ ===== */}
        {route.relatedToSamePoint && route.relatedToSamePoint.length > 0 && (
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Из других аэропортов в {route.destinationName}
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {route.relatedToSamePoint.map((pair) => {
                  const [otherIata, otherDest] = pair.split("/");
                  const otherAirport = getIataAirport(otherIata);
                  if (!otherAirport) return null;
                  return (
                    <Link
                      key={pair}
                      href={`/airport/${otherIata}/${otherDest}`}
                      className="rounded-md border px-4 py-2 text-sm transition-colors hover:border-emerald hover:text-emerald"
                    >
                      {otherAirport.name} ({otherIata.toUpperCase()}) → {route.destinationName}
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ===== FAQ ===== */}
        <RouteFaq
          title={`Частые вопросы про маршрут ${airport.name} → ${route.destinationName}`}
          items={content.faq}
          bg="muted"
        />

        {/* ===== ВИДЫ ОПЛАТЫ ===== */}
        <PaymentMethods
          title="Как оплатить заказ"
          intro="Все основные способы оплаты — наличные, карта, безналичный для юрлиц. После 3 поездок открываем постоплату в течение 5 рабочих дней."
        />

        <B2bCtaBlock />
      </main>
      <Footer />
    </div>
  );
}
