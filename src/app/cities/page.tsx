import { CatalogSearch } from '@/components/CatalogSearch';
import { JourneyHero } from '@/components/JourneyHero';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { Header } from "@/components/Header";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { journeySocialImage } from "@/lib/journey-illustrations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { allCities, allRoutes } from "@/lib/routes-data";
import { MapPinIcon, ArrowRightIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Минивэн с водителем — города России | ЗаказМинивэна.ru",
  description:
    "Заказать минивэн с водителем в городах России. Межгородние поездки и трансферы в аэропорт на комфортном минивэне 7 мест. Фиксированная цена.",
  alternates: {
    canonical: "https://zakazminivena.ru/cities",
  },
  openGraph: {
    title: "Минивэн с водителем — города России | ЗаказМинивэна.ru",
    description:
      "Заказать минивэн с водителем в городах России. Межгородние поездки и трансферы в аэропорт на комфортном минивэне 7 мест.",
    url: "https://zakazminivena.ru/cities",
    siteName: "ЗаказМинивэна.ru",
    images: [journeySocialImage('/cities')!],
    locale: "ru_RU",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [journeySocialImage('/cities')!] },
};

export default function CitiesPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Минивэн с водителем — города России",
            "description": "Заказать минивэн с водителем в городах России. Межгородние поездки и трансферы в аэропорт на комфортном минивэне 7 мест.",
            "url": "https://zakazminivena.ru/cities",
            "isPartOf": {
              "@type": "WebSite",
              "name": "ЗаказМинивэна.ru",
              "url": "https://zakazminivena.ru"
            }
          }) }}
        />
        <Breadcrumbs items={[
          { label: "Главная", href: "/" },
          { label: "Города" },
        ]} />
        <JourneyHero image={getJourneyIllustration('/cities')} title={<>Минивэн с водителем — города России</>}
          eyebrow="Города России" directory target="#catalog" action="Выбрать город"
          description={<>Начните с города отправления. Внутри — поездки в аэропорт и соседние города, ориентиры по стоимости и расчёт по вашему адресу.</>} />
        <CatalogSearch hint="Название города" />
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allCities.map((city) => {
            const routeCount = allRoutes.filter(
              (r) => r.fromSlug === city.slug
            ).length;

            return (
              <Link data-directory-entry key={city.slug} href={`/cities/${city.slug}`}>
                <Card className="h-full transition-shadow hover:shadow-md hover:border-emerald/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MapPinIcon className="h-5 w-5 shrink-0 text-emerald" />
                      {city.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {city.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <Badge variant="secondary">
                        {routeCount}{" "}
                        {routeCount === 1
                          ? "маршрут"
                          : routeCount >= 2 && routeCount <= 4
                            ? "маршрута"
                            : "маршрутов"}
                      </Badge>
                      <span className="flex items-center text-sm font-medium text-emerald">
                        Подробнее
                        <ArrowRightIcon className="ml-1 h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div></main>
      <Footer />
    </div>
  );
}
