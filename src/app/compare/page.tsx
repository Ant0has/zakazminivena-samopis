import { JourneyHero } from '@/components/JourneyHero';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { journeySocialImage } from "@/lib/journey-illustrations";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon, ScaleIcon } from "lucide-react";
import { comparisons } from "@/lib/comparison-data";

export const metadata: Metadata = {
  title: "Сравнение: минивэн vs другие виды транспорта | ЗаказМинивэна.ru",
  description:
    "Честное сравнение минивэна с поездом, автобусом и BlaBlaCar. Что выбрать для семьи, группы или поездки с детьми? Комфорт, безопасность, стоимость — все параметры.",
  openGraph: {
    title: "Сравнение: минивэн vs другие виды транспорта | ЗаказМинивэна.ru",
    description: "Честное сравнение минивэна с поездом, автобусом и BlaBlaCar. Что выбрать для семьи, группы или поездки с детьми? Комфорт, безопасность, стоимость — все параметры.",
    url: "https://zakazminivena.ru/compare",
    siteName: "ЗаказМинивэна.ru",
    images: [journeySocialImage('/compare')!],
    locale: "ru_RU",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [journeySocialImage('/compare')!] },
  alternates: {
    canonical: "https://zakazminivena.ru/compare",
  },
};

export default function ComparePage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Минивэн vs другие виды транспорта",
            "description": "Честное сравнение минивэна с поездом, автобусом и BlaBlaCar. Комфорт, безопасность, стоимость — все параметры.",
            "url": "https://zakazminivena.ru/compare",
            "isPartOf": {
              "@type": "WebSite",
              "name": "ЗаказМинивэна.ru",
              "url": "https://zakazminivena.ru"
            }
          }) }}
        />
        <Breadcrumbs
              items={[
                { label: "Главная", href: "/" },
                { label: "Сравнение" },
              ]}
            />
        <JourneyHero image={getJourneyIllustration('/compare')} title={<>Минивэн vs другие виды транспорта</>}
          eyebrow="Планирование поездки" directory target="#catalog" action="Перейти к сравнениям"
          description={<>Как добраться всей семьёй, если с вами дети, коляска и несколько чемоданов? Сравните дорогу от двери до двери, пересадки и расходы всей группы.</>} />
        <div className="zm-anchor" id="catalog" />
        <section className="pb-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mt-12 grid gap-8">
              {comparisons.map((item) => (
                <Link
                  key={item.slug}
                  href={`/compare/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-emerald/40 hover:shadow-lg"
                >
                  <div className="sm:flex">
                    <div className="relative h-48 sm:h-auto sm:w-72 shrink-0">
                      <Image
                        src={item.image}
                        alt={item.h1}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <Badge className="mb-3 bg-emerald/10 text-emerald hover:bg-emerald/10">
                        <ScaleIcon className="mr-1 h-3 w-3" />
                        Сравнение
                      </Badge>
                      <h2 className="text-xl font-bold sm:text-2xl group-hover:text-emerald transition-colors">
                        Минивэн vs {item.alternativeName}
                      </h2>
                      <p className="mt-2 text-muted-foreground line-clamp-3">
                        {item.description}
                      </p>
                      <span className="mt-4 inline-flex items-center text-sm font-semibold text-emerald">
                        Читать сравнение
                        <ArrowRightIcon className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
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
