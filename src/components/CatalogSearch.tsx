'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import Link from '@/components/SiteLink';

const normalize = (value:string) => value.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();

export function CatalogSearch({hint,categories=false}:{hint:string;categories?:boolean}) {
  const [category,choose] = useState('');
  const [value,setValue] = useState('');
  const [count,setCount] = useState<number>();
  function apply(value:string, category:string) {
    setValue(value);
    choose(category);
    const terms = normalize(value).split(' ');
    const items = [...document.querySelectorAll<HTMLElement>('[data-directory-entry]')];
    let total = 0;
    for (const item of items) {
      const text = normalize((item.textContent ?? '') + ' ' + (item.dataset.code ?? ''));
      const kind = item.closest<HTMLElement>('[data-directory-group]')?.dataset.directoryGroup;
      item.hidden = (!!category && kind !== category) || !terms.every(term => text.includes(term));
      if (!item.hidden) total++;
    }
    for (const group of document.querySelectorAll<HTMLElement>('[data-directory-group]')) {
      group.hidden = !group.querySelector('[data-directory-entry]:not([hidden])');
    }
    setCount(total);
  }
  return <div id="catalog" className="zm-search" role="search">
    <label><Search size={20} aria-hidden />
      <input aria-label={hint} placeholder={hint} value={value} maxLength={90} onChange={event=>apply(event.target.value,category)} />
    </label>
    {value && <button type="button" aria-label="Очистить поиск" onClick={()=>apply('',category)}><X size={18}/></button>}
    {categories && <div className="zm-filter" role="group" aria-label="Тип поездки">
      {[['','Все'],['intercity','Межгород'],['airport','Аэропорты'],['holiday','Отдых']].map(([id,label])=>
        <button type="button" key={id} aria-pressed={category===id} onClick={()=>apply(value,id)}>{label}</button>)}
    </div>}
    <div role="status">{(value || category) && (count === 0
      ? <>Совпадений нет. <Link href="/constructor">Рассчитать свой маршрут</Link></>
      : <>Найдено {count}</>)}</div>
  </div>;
}
