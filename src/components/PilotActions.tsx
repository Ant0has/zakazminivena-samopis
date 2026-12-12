'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy, MessageCircle } from 'lucide-react';
import { submitLead } from '@/lib/lead';
import styles from './KazanPilot.module.css';

export function PilotImage({src, fallback, alt, width, height, mobile}: {mobile?:string; src:string; fallback:string; alt:string; width:number; height:number}) {
  const [failed, setFailed] = useState(0);
  if (failed > 1) return null;
  // The browser may finish an image request before React attaches onError.
  const fallbackOnce = () => setFailed(failed + 1);
  return <picture key={failed}>
    {!failed && <source media="(max-width: 720px)" srcSet={mobile ?? src + '?size=mobile'} />}
    <img src={failed ? fallback : src} width={width} height={height} alt={alt} fetchPriority="high"
      ref={node => { if (node?.complete && !node.naturalWidth) fallbackOnce(); }}
      onError={fallbackOnce} />
  </picture>;
}

export function useSiteInteractions() {
  useEffect(()=>{
    const pilot = document.body;
    const onClick = (event: MouseEvent) => {
      const node = event.target;
      if (!(node instanceof Element)) return;
      for (const menu of document.querySelectorAll('[data-contact-menu][open]')) {
        if (!menu.contains(node)) menu.removeAttribute('open');
      }
      const a = node.closest('a');
      if (!a || !pilot.contains(a)) return;
      const name = a.protocol === 'tel:' ? 'phone_click' : ['t.me','max.ru'].includes(a.hostname) ? 'messenger_click' : a.protocol === 'mailto:' ? 'email_click' : '';
      if (name) {
        const ym = (window as Window & {ym?: (...args:unknown[])=>void}).ym;
        ym?.(79701640, 'reachGoal', name, {channel: a.hostname || a.protocol.slice(0,-1)});
      }
    };
    const active = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const item of entries) {
        if (item.isIntersecting) active.add(item.target);
        else active.delete(item.target);
      }
      document.body.toggleAttribute('data-avoid-chat', active.size > 0);
    });
    pilot.querySelectorAll('[data-route-hero], #trip-constructor, form, footer').forEach(node => observer.observe(node));
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      observer.disconnect();
      document.body.removeAttribute('data-avoid-chat');
    };
  },[]);
}

export function PilotActions({callback = true}: {callback?: boolean}) {
  const menu = useRef<HTMLDetailsElement>(null);
  return <details data-contact-menu ref={menu} className={styles.menu} onKeyDown={e=>{
    if (e.key==='Escape' && menu.current) { menu.current.open=false; menu.current.querySelector('summary')?.focus(); }
  }}>
    <summary><MessageCircle size={17} /> Написать диспетчеру</summary>
    <div><a href="https://t.me/ZakazMinivena" target="_blank" rel="noopener noreferrer">Telegram ↗</a>
      <a href="https://max.ru/zakazminivena" target="_blank" rel="noopener noreferrer">MAX ↗</a>
      <a href="mailto:mini@zakazminivena.ru">Электронная почта</a>
      {callback && <a href="#callback" onClick={()=>menu.current?.removeAttribute('open')}>Заказать звонок</a>}
    </div>
  </details>;
}

export function PilotCallback({from,to}:{from:string;to:string}) {
  const [state,set] = useState<'idle'|'sending'|'sent'|'error'>('idle');
  return <form className={styles.callback} id="callback" onSubmit={async e=>{
    e.preventDefault();
    if(state==='sending'||state==='sent')return;
    const phone=String(new FormData(e.currentTarget).get('phone')??'');
    if(!/^\d{10,15}$/.test(phone.replace(/\D/g,''))){set('error');return;}
    set('sending');
    const ok=await submitLead({from,to,phone,comment:'Заказ обратного звонка. Подобрать минивэн для группы.'},true);
    set(ok?'sent':'error');
  }}>
    <h2>Перезвонить вам?</h2>
    <p>{from} → {to}</p>
    <label>Телефон<input type="tel" name="phone" autoComplete="tel" placeholder="+7 (___) ___-__-__" maxLength={25} required /></label>
    <label><input required type="checkbox" /><span>Согласен на <a href="/privacy" target="_blank" rel="noopener">обработку персональных данных</a></span></label>
    <button disabled={state==='sending'||state==='sent'}>{state==='sending'?'Отправляем…':state==='sent'?'Заявка получена':'Заказать звонок'}</button>
    <p role="status">{state==='sent'?'Диспетчер свяжется с вами для уточнения деталей.':state==='error'?<>Не удалось подтвердить заявку. Проверьте телефон или позвоните <a href="tel:+79185875454">+7 (918) 587-54-54</a>.</>:null}</p>
  </form>;
}

export function PilotShare({url}:{url:string}) {
  const [status,set]=useState('');
  return <button onClick={async()=>{try{await navigator.clipboard.writeText(url);set('Ссылка скопирована');}catch{set(url);}}}><Copy size={16} />{status || 'Скопировать ссылку'}</button>;
}
