import { withPagePreview } from '@/lib/page-preview';
import { PageTitle } from '@/components/PageTitle';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TripConstructor } from '@/components/TripConstructor';

export const metadata: Metadata = withPagePreview({
  title: 'Конструктор поездки на минивэне — Комфорт | ЗаказМинивэна.ru',
  description: 'Выберите маршрут, пассажиров и багаж. Посмотрите варианты салона и рассчитайте стоимость от 3 000 ₽ за минивэн «Комфорт». Итоговую цену подтвердим до заказа.',
  alternates: { canonical: 'https://zakazminivena.ru/constructor' },
});
export default function ConstructorPage() {
  return <><Header /><main className="pt-20"><div className="mx-auto max-w-7xl px-5 py-8"><PageTitle section="trip">Конструктор поездки на минивэне</PageTitle></div><TripConstructor /></main><Footer /></>;
}
