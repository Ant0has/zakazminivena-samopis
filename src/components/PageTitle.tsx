import type { ReactNode } from 'react';
import { BriefcaseBusiness, BusFront, FileText, Headphones, MapPinned, Users } from 'lucide-react';

const sections = {
  company: [Users, 'О сервисе'],
  help: [Headphones, 'Помощь пассажирам'],
  policy: [FileText, 'Условия поездки'],
  fleet: [BusFront, 'Автопарк'],
  business: [BriefcaseBusiness, 'Деловые поездки'],
  trip: [MapPinned, 'Планирование поездки'],
} as const;

export function PageTitle({section,children}: {section:keyof typeof sections;children:ReactNode}) {
  const [Icon,label] = sections[section];
  return <div className="zm-title" data-section={section}>
    <div><Icon size={18} aria-hidden />{label}</div>
    <h1>{children}</h1>
  </div>;
}
