import { CatalogSearch } from '@/components/CatalogSearch';
import { JourneyHero } from '@/components/JourneyHero';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { journeySocialImage } from "@/lib/journey-illustrations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Card } from "@/components/ui/card";
import { PlaneIcon, MapPinIcon } from "lucide-react";
import { iataAirports } from "@/lib/iata-airports";

export const metadata: Metadata = {
  title: `Минивэн в аэропорт — ${iataAirports.length} аэропортов в каталоге`,
  description:
    "Минивэн в аэропорты России: SVO, VKO, DME, LED, AER, MRV и другие. Аэропорты с подробным расчётом и маршрутами. Фикс цена, встреча с табличкой.",
  alternates: { canonical: "https://zakazminivena.ru/airport" },
  openGraph: {
    title: `Минивэн в аэропорт — ${iataAirports.length} аэропортов в каталоге`,
    description: "Минивэн в аэропорты России: SVO, VKO, DME, LED, AER, MRV и другие. Фикс цена, встреча с табличкой.",
    url: "https://zakazminivena.ru/airport",
    siteName: "ЗаказМинивэна.ru",
    images: [journeySocialImage('/airport')!],
    locale: "ru_RU",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [journeySocialImage('/airport')!] },
};

export default function AirportIndexPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>

        <Breadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Аэропорты" }]} />
        <JourneyHero image={getJourneyIllustration('/airport')} title={<>Минивэн в аэропорт и из аэропорта</>}
          eyebrow="Аэропорты России" directory target="#catalog" action="Выбрать аэропорт"
          description={<>Выберите аэропорт, затем город. Покажем цену за весь минивэн и поможем спланировать подачу к вылету или встречу после прилёта.</>} />
        <CatalogSearch hint="Аэропорт, город или код IATA" />
        <section className="pb-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {iataAirports.map((a) => (
                <Link data-directory-entry key={a.iata} href={`/airport/${a.iata}`} className="block">
                  <Card className="h-full p-5 transition-colors hover:border-emerald">
                    <div className="mb-3 flex items-center gap-2">
                      <PlaneIcon className="h-5 w-5 text-emerald" />
                      <span className="rounded bg-emerald/10 px-2 py-0.5 text-xs font-medium uppercase text-emerald">
                        {a.iata}
                      </span>
                    </div>
                    <h3 className="mb-1 text-lg font-semibold">{a.nameFull}</h3>
                    <p className="text-sm text-muted-foreground">
                      <MapPinIcon className="inline h-4 w-4" /> {a.city} · {a.kmToCenter} км
                      до центра
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
