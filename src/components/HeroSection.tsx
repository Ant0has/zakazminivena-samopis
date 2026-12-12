import { JourneyHero } from './JourneyHero';
import { TripConstructor } from './TripConstructor';
import { tariff } from '@/lib/route-pricing';

export function HeroSection() {
  return <>
    <JourneyHero home eyebrow="Межгород и аэропорты"
      title={<>Заказать минивэн <span>с водителем</span></>}
      description="Заберём по вашему адресу и довезём в другой город или к рейсу. В дороге можно запланировать остановки."
      price={tariff.minimum.toLocaleString('ru-RU')}
      image={{src:'/images/heroes/family-journey-20260919.webp', width:1536, height:1024, alt:'Семья с багажом собирается в поездку на минивэне'}} />
    <TripConstructor />
  </>;
}
