import { getAirportRouteHeroImage, getDestinationRouteHeroImage } from './hero-images';
import type { Metadata } from 'next';
import { priceForDistance, publicPriceNote, pricingYear } from './route-pricing';
import { journeySocialImage } from './journey-illustrations';

export function routeMetadata({ from, to, km, pricingDistanceM, path, imageUrl }: { from: string; to: string; km: number; pricingDistanceM?: number; path: string; imageUrl?: string }): Metadata {
  const price = priceForDistance(km, pricingDistanceM).toLocaleString('ru-RU');
  const baseTitle = `Минивэн ${from} — ${to} от ${price} ₽, ≈ ${km} км`;
  const title = baseTitle.length <= 65 ? `${baseTitle} — цены ${pricingYear}` : baseTitle;
  const description = `Минивэн ${from} — ${to}: от ${price} ₽ за весь минивэн с водителем, около ${km} км. До 7 пассажиров. Цены ${pricingYear} года. Багаж и итоговую стоимость подтвердим до заказа.`;
  const canonical = 'https://zakazminivena.ru' + path;
  const originalImage = journeySocialImage(path);
  const [,kind,slug] = path.split('/');
  const fallback = kind === 'airport' ? getAirportRouteHeroImage(slug)
    : kind === 'airports' ? '/images/airports/default.webp'
    : kind === 'destination' ? getDestinationRouteHeroImage(slug)
    : '/images/heroes/family-journey-20260919.webp';
  const image = originalImage
    ? { ...originalImage, url: imageUrl ?? originalImage.url }
    : { url: imageUrl ?? 'https://zakazminivena.ru' + fallback };
  return { title, description, alternates: { canonical }, openGraph: { title, description, url: canonical, type: 'website', siteName: 'ЗаказМинивэна.ru', locale: 'ru_RU', ...(image ? { images: [image] } : {}) }, twitter: { card: 'summary_large_image', title, description, ...(image ? { images: [image.url] } : {}) } };
}
export function routeOffer(price: number) {
  return { '@type': 'Offer', name: 'Минивэн «Комфорт» — цена от', price, priceCurrency: 'RUB', description: publicPriceNote(), priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'RUB' } };
}
