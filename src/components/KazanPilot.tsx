import Link from 'next/link';
import { ArrowDown, ArrowLeftRight, Clock3, Luggage, MapPin, PlaneLanding, PlaneTakeoff, Users } from 'lucide-react';
import { kazanTransfers, publishedKazanTransfers, type KazanTransfer } from '@/lib/kazan-transfers';
import { getJourneyIllustration } from '@/lib/journey-illustrations';
import { kazanArtUrl } from '@/lib/kazan-art-calendar';
import { routeOffer } from '@/lib/route-seo';
import { Header } from './Header';
import { TripConstructor } from './TripConstructor';
import { PilotActions, PilotCallback, PilotShare, PilotImage } from './PilotActions';
import styles from './KazanPilot.module.css';

const origin = 'https://zakazminivena.ru';
const pilot = new Map([
  ['/routes/ulyanovsk-aeroport-kazan', {
    road: 'Один из вариантов — по Р-241 и М-12. До заказа согласуем с вами платный участок и его стоимость.',
    question: 'Во сколько выехать из Ульяновска?',
    answer: 'Назовите район и адрес подачи, дату и время вылета по Казани. В Ульяновске на час больше. Диспетчер согласует выезд по ульяновскому времени с запасом на дорогу и регистрацию.',
    detail: 'Уточните, на каком берегу Волги вас забрать. Учитываем дорогу от вашего адреса до терминала и время на регистрацию.',
  }],
  ['/routes/yoshkar-ola-aeroport-kazan', {
    road: 'Ориентир для выезда из Йошкар-Олы — А-295, далее подъезд к аэропорту со стороны Р-239. Время зависит от адресов сбора и движения под Казанью.',
    question: 'Можно собрать пассажиров по пути?',
    answer: 'Укажите первый адрес в Йошкар-Оле, остальные точки и время вылета по Казани. Диспетчер рассчитает время на заезды и заранее согласует возможную доплату.',
    detail: 'Если выезжаете с нескольких адресов, перечислите их по порядку. Согласуем стоимость заездов и время подачи с запасом на регистрацию.',
  }],
  ['/airport/kzn/saransk', {
    road: 'Расчёт включает вариант по М-12 и Р-178. До заказа обсудим платный участок, его стоимость и удобные места для остановок.',
    question: 'Как встретиться с водителем, если рейс задержится?',
    answer: 'Передайте номер рейса и время прилёта. Диспетчер согласует терминал, точку встречи и связь с водителем. При переносе рейса сообщите новое время, чтобы уточнить подачу и ожидание.',
    detail: 'Укажите рейс и адрес в Саранске. Согласуем точку встречи у терминала и остановки в пути. Если прилёт задержится, сообщите диспетчеру новое время.',
  }],
]);

export function isKazanPilot(path: string) {
  return pilot.has(path);
}

export function KazanPilot({ route }: { route: KazanTransfer }) {
  const { city, toAirport, record, price, path } = route;
  const copy = pilot.get(path)!;
  const amount = price.toLocaleString('ru-RU') + ' ₽';
  const reverse = kazanTransfers.find(r => r.city.slug === city.slug && r.toAirport !== toAirport)!;
  const nearby = publishedKazanTransfers.filter(r => r.city.slug !== city.slug);
  const from = toAirport ? city.name : 'Аэропорт Казани';
  const to = toAirport ? 'аэропорт Казани' : city.name;
  const title = toAirport ? 'Минивэн ' + from + ' — ' + to : route.title;
  const url = origin + path;
  const image = getJourneyIllustration(path);
  const art = kazanArtUrl(city.slug);
  const crumbs = [
    { name: 'Казань', path: '/cities/kazan' },
    { name: 'Аэропорт Казани', path: '/airport/kzn' },
    { name: toAirport ? city.name + ' → KZN' : 'KZN → ' + city.name, path },
  ];
  const faq = [
    { question: 'Сколько стоит поездка и что входит в цену?',
      answer: 'От ' + amount + ' за весь минивэн с водителем в одну сторону между аэропортом и центром города. Точный адрес, дополнительные заезды, ожидание, парковку и платные участки обсудим заранее. Стоимость фиксируем при подтверждении заказа.' },
    { question: copy.question, answer: copy.answer },
    { question: 'Сколько ехать и по какой дороге?',
      answer: 'Ориентир — ' + record.km + ' км, ' + record.hours + ' без остановок. ' + copy.road },
    { question: 'Поместятся ли семь пассажиров с багажом?',
      answer: 'В минивэне до семи пассажирских мест, включая детей. Водитель сидит отдельно. При полной посадке в схеме показан пример с четырьмя большими чемоданами. Укажите размеры вещей, коляски или лыж. Диспетчер проверит вместимость конкретной машины.' },
    { question: 'Как заказать детские кресла?',
      answer: 'Отметьте детей в конструкторе, а в пожеланиях напишите их возраст. Кресло по запросу предоставляем бесплатно. Если нужно несколько кресел, заранее подтвердим их количество и размещение.' },
    { question: 'Как согласовать ожидание?',
      answer: toAirport ? 'По оферте водитель ждёт на месте подачи 30 минут бесплатно. Если нужно больше времени, сообщите диспетчеру до поездки и уточните стоимость.' : 'При заказе уточните у диспетчера время подачи, с какого момента считается ожидание в аэропорту и сколько стоит дополнительное время. Условия указаны в пункте 3.4 оферты.' },
    { question: 'Можно ли отменить заказ и вернуть предоплату?',
      answer: 'По оферте отмена без штрафа возможна не позднее чем за 24 часа до подачи. Обычно оплачиваете после поездки. Если отдельно согласовали предоплату, уточните у диспетчера порядок и срок возврата.' },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': origin + '/#organization', name: 'ЗаказМинивэна.ru', url: origin + '/' },
      { '@type': 'WebPage', '@id': url + '#page', url, name: title, mainEntity: { '@id': url + '#service' }, breadcrumb: { '@id': url + '#crumbs' } },
      { '@type': 'Service', '@id': url + '#service', url, name: title, image: origin + art,
        serviceType: 'Индивидуальный трансфер на минивэне с водителем',
        description: 'Весь минивэн с водителем для группы до 7 пассажиров. Около ' + record.km + ' км, ' + record.hours + '.',
        provider: { '@id': origin + '/#organization' }, offers: { ...routeOffer(price), url } },
      { '@type': 'BreadcrumbList', '@id': url + '#crumbs',
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: origin + c.path })) },
      { '@type': 'FAQPage', '@id': url + '#faq',
        mainEntity: faq.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    ],
  };
  const Flight = toAirport ? PlaneTakeoff : PlaneLanding;
  return <div className={styles.pilot} data-airport-pilot>
    <Header airportPilot />
    <main>
      <section className={styles.hero} data-journey-hero data-route-hero>
        <div className={styles.spread}>
          <div className={styles.art}>
            <PilotImage key={path} src={art} fallback={image.src} alt={'Минивэн и пассажиры на маршруте ' + from + ' — ' + to} width={image.width} height={image.height} />
            <span><Flight aria-hidden size={17} />{toAirport ? 'К вылету из Казани' : 'Встреча в аэропорту'} · KZN</span>
          </div>
          <div className={styles.copy}>
            <nav aria-label="Хлебные крошки">{crumbs.map((c,i) => i === 2 ? <span key={c.path}>{c.name}</span> : <Link key={c.path} href={c.path}>{c.name}</Link>)}</nav>
            <h1>{toAirport ? <>Минивэн {from} <span>—</span> {to}</> : title}</h1>
            <div className={styles.metrics}><span><MapPin />≈ {record.km} км</span><span><Clock3 />{record.hours}</span></div>
            <div className={styles.price}><strong>От {amount}</strong><span>за весь минивэн<br />с водителем</span></div>
            <div className={styles.facts}>
              <p><Users /><span>До 7 пассажиров, водитель отдельно. Места по одному не продаём.</span></p>
              <p><Luggage /><span>При полной посадке ориентир — 4 больших чемодана без сумок. Уточним размеры.</span></p>
            </div>
            <p className={styles.confirm}>Итоговую сумму согласуем до заказа.</p>
            <div className={styles.actions}>
              <a href="#trip-constructor">Рассчитать поездку <ArrowDown size={17} /></a>
              <PilotActions />
            </div>
          </div>
        </div>
      </section>
      <section className={styles.guide}>
        <div><Flight aria-hidden /><h2>{toAirport ? 'Подача к вылету' : 'Встреча по прилёте'}</h2></div>
        <p>{copy.detail} {city.slug === 'ulyanovsk' && 'Время подачи указывайте по Ульяновску, вылет — по Казани.'}</p>
      </section>
      <TripConstructor routePath={path} defaultFrom={record.from} defaultTo={record.to} airportPilot />
      <div className={styles.bottom}>
        <div className={styles.questions} id="faq">
          <h2>Вопросы о поездке</h2>
          {faq.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
          <div className={styles.links}><Link href="/offer">Оферта</Link><Link href="/payment">Оплата</Link><Link href="/b2b">Для организаций</Link><Link href="/documents">Документы</Link></div>
        </div>
        <PilotCallback key={path} from={record.from} to={record.to} />
      </div>
      <section className={styles.more}>
        <h2>Другие направления</h2>
        <a className={styles.reverse} href="#trip-constructor" data-reverse-trip><ArrowLeftRight size={19} />Рассчитать обратно · {reverse.title} · от {reverse.price.toLocaleString('ru-RU')} ₽</a>
        <div className={styles.links}>{nearby.map(r => <Link key={r.path} href={r.path}>{r.toAirport ? r.city.name + ' → KZN' : 'KZN → ' + r.city.name}</Link>)}</div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replaceAll('<', '\\u003c')}} />
    </main>
    <footer className={styles.footer}>
      <Link href="/">ЗаказМинивэна.ru</Link><Link href="/airport/kzn">Аэропорт Казани</Link><Link href="/cities/kazan">Казань</Link>
      <Link href="/contacts">Контакты</Link><Link href="/privacy">Конфиденциальность</Link><PilotShare key={path} url={url} />
    </footer>
  </div>;
}
