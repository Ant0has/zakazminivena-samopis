import { withPagePreview } from '@/lib/page-preview';
import { CatalogSearch } from '@/components/CatalogSearch';
import { JourneyHero } from '@/components/JourneyHero';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Card } from "@/components/ui/card";
import { destinationHubs } from "@/lib/destinations-data";
import { journeySocialImage } from "@/lib/journey-illustrations";
import { MapPinIcon } from "lucide-react";

export const metadata: Metadata = withPagePreview({
  title: "Туристические направления — минивэн по регионам России | ЗаказМинивэна.ru",
  description:
    "Минивэн в туристические регионы: Карелия, КМВ, Алтай, Байкал, Крым, Краснодарское побережье, Калининград, Север. Однодневные и многодневные туры.",
  alternates: { canonical: "https://zakazminivena.ru/destination" },
  openGraph: { images: [journeySocialImage('/destination')!] },
  twitter: { card: "summary_large_image", images: [journeySocialImage('/destination')!] },
});

export default function DestinationIndexPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>

        <Breadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Туристические направления" }]} />
        <JourneyHero image={getJourneyIllustration('/destination')} title={<>Туристические направления России на минивэне</>}
          eyebrow="Отдых в России" directory target="#catalog" action="Выбрать регион"
          description={<>Собираетесь к морю, в горы или на озеро? Выберите регион, чтобы посмотреть маршруты до курортов и цены за машину с водителем.</>} />
        <CatalogSearch hint="Регион или место отдыха" />
        <section className="pb-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {destinationHubs.map((h) => (
                <Link data-directory-entry key={h.slug} href={`/destination/${h.slug}`}>
                  <Card className="h-full p-5 transition-colors hover:border-emerald">
                    <div className="mb-2 flex items-center gap-2 text-xs uppercase text-emerald">
                      <MapPinIcon className="h-4 w-4" /> {h.routes.length} маршрутов
                    </div>
                    <h3 className="mb-1 text-lg font-semibold">{h.regionName}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{h.topPointsShort}</p>
                    <p className="mt-2 text-xs text-muted-foreground">из {h.hubCity}</p>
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
