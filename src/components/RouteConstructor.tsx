import { ArrowLeftRight } from 'lucide-react';
import Link from '@/components/SiteLink';
import registry from '@/lib/route-registry.json';
import { PilotCallback, PilotShare } from './PilotActions';
import { TripConstructor } from './TripConstructor';
import styles from './KazanPilot.module.css';

const routes = new Map(registry.records.flatMap(record => record.pages.map(page => [page,record] as const)));

export function RouteConstructor({routePath}: {routePath:string}) {
  const route = routes.get(routePath);
  if (!route) throw new Error('Нет маршрута для ' + routePath);
  return <>
    <TripConstructor routePath={routePath} defaultFrom={route.from} defaultTo={route.to} />
    <section className={styles.bottom}>
      <div className="zm-route-help">
        <h2>Нужна поездка обратно?</h2>
        <p>Для поездки в обе стороны выберите «Нужна обратная поездка» в конструкторе. Стоимость каждого направления рассчитывается отдельно.</p>
        <a className={styles.reverse} data-reverse-trip href="#trip-constructor"><ArrowLeftRight aria-hidden size={19} />{route.to} → {route.from}</a>
        <div className={styles.links}>
          <Link href="/payment">Оплата</Link><Link href="/documents">Документы</Link>
          <PilotShare key={routePath} url={'https://zakazminivena.ru' + routePath} />
        </div>
      </div>
      <PilotCallback key={routePath} from={route.from} to={route.to} />
    </section>
  </>;
}
