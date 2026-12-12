import { withPagePreview } from '@/lib/page-preview';
import { JourneyHero } from '@/components/JourneyHero';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Card } from "@/components/ui/card";
import { servicesData } from "@/lib/services-data";
import { journeySocialImage } from "@/lib/journey-illustrations";

export const metadata: Metadata = withPagePreview({
  title: "Сценарии заказа минивэна — все варианты с водителем | ЗаказМинивэна.ru",
  description:
    "Минивэн под любой сценарий: аэропорт, межгород, свадьба, корпоратив, делегации, конференции, экскурсии, почасовая, многодневная, спорткоманды, съёмочные группы.",
  alternates: { canonical: "https://zakazminivena.ru/service" },
  openGraph: { images: [journeySocialImage('/service')!] },
  twitter: { card: "summary_large_image", images: [journeySocialImage('/service')!] },
});

export default function ServiceIndexPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>

        <Breadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Сценарии" }]} />
        <JourneyHero image={getJourneyIllustration('/service')} title={<>Сценарии заказа минивэна</>}
          eyebrow="Семья и компания" directory target="#catalog" action="Подобрать услугу"
          description={<>Выберите, как хотите ехать. Подскажем, что учесть в дороге с детьми, с большим багажом или со спортивным снаряжением.</>} />
        <div className="zm-anchor" id="catalog" />
        <section className="pb-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[['luggage', 'Минивэн с большим багажом', 'Чемоданы, коляска и коробки — проверяем компоновку салона.'], ['ski-transfer', 'С лыжами и сноубордами', 'Длина чехлов, пассажиры и маршруты до зимних курортов.']].map(([slug, title, text]) => <Link key={slug} href={`/service/${slug}`}><Card className="h-full border-emerald/30 bg-emerald/5 p-5"><h2 className="mb-2 text-lg font-semibold">{title}</h2><p className="text-sm text-muted-foreground">{text}</p></Card></Link>)}
              {servicesData.map((s) => (
                <Link key={s.slug} href={`/service/${s.slug}`}>
                  <Card className="h-full p-5 transition-colors hover:border-emerald">
                    {s.isB2B && (
                      <div className="mb-2 inline-block rounded bg-emerald/10 px-2 py-0.5 text-xs font-medium uppercase text-emerald">
                        B2B
                      </div>
                    )}
                    <h3 className="mb-2 text-lg font-semibold">Минивэн на {s.scenarioGenitive}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{s.heroSubtitle}</p>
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
