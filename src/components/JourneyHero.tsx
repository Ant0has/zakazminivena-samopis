import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowDown, Clock3, Luggage, MapPin, Route, Users } from 'lucide-react';
import type { JourneyIllustration } from '@/lib/journey-illustrations';
import { PilotActions, PilotImage } from './PilotActions';
import styles from './KazanPilot.module.css';

interface JourneyHeroProps {
  image: JourneyIllustration;
  mobileImageSrc?: string;
  title: ReactNode;
  description: ReactNode;
  eyebrow: string;
  price?: string;
  distance?: number;
  duration?: string;
  guide?: string;
  callback?: boolean;
  target?: string;
  action?: string;
  directory?: boolean;
  home?: boolean;
  capacity?: string;
}

export function JourneyHero({
  image, mobileImageSrc, title, description, eyebrow, price, distance, duration,
  guide, callback = false, target = '#trip-constructor', action = 'Рассчитать поездку',
  directory = false, home = false, capacity,
}: JourneyHeroProps) {
  return <>
    <section data-route-hero data-journey-hero data-home-hero={home || undefined} className={styles.hero}>
      <div className={styles.spread}>
        <div className={styles.art}>
          {mobileImageSrc
            ? <PilotImage key={image.src} {...image} mobile={mobileImageSrc} fallback="/images/heroes/family-journey-20260919.webp" />
            : <Image {...image} alt={image.alt} sizes="(max-width: 720px) 100vw, (max-width: 1280px) 52vw, 650px" priority />}
          <span><Route aria-hidden size={17} />{eyebrow}</span>
        </div>
        <div className={styles.copy}>
          <h1>{title}</h1>
          {(distance || duration) && <div className={styles.metrics}>
            {distance && <span><MapPin aria-hidden />≈ {distance} км</span>}
            {duration && <span><Clock3 aria-hidden />{duration}</span>}
          </div>}
          {!guide && <div className="zm-intro">{description}</div>}
          {price && <div className={styles.price}>
            <strong>От {price} ₽</strong><span>за весь минивэн<br />с водителем</span>
          </div>}
          {!directory && <>
            <div className={styles.facts}>
              <p><Users aria-hidden /><span>До 7 пассажиров, водитель отдельно. Места по одному не продаём.</span></p>
              <p><Luggage aria-hidden /><span>{capacity ?? 'При полной посадке ориентир — 4 больших чемодана без сумок. Уточним размеры.'}</span></p>
            </div>
            <p className={styles.confirm}>Итоговую сумму согласуем до заказа.</p>
          </>}
          <div className={styles.actions}>
            <a href={target}>{action} <ArrowDown size={17} aria-hidden /></a>
            <PilotActions callback={callback} />
          </div>
        </div>
      </div>
    </section>
    {guide && <section className={styles.guide}>
      <div><Route aria-hidden /><h2>{guide}</h2></div><p>{description}</p>
    </section>}
  </>;
}
