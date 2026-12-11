import {quoteFor} from './trip-engine.mjs';

const money = amount => amount == null ? 'по запросу' : 'от ' + amount.toLocaleString('ru-RU') + ' ₽';

export function airportQuote(draft,routes,time) {
  const selection = draft.selection;
  const unplaced = draft.cargo.unplaced.length > 0;
  if (unplaced) {
    draft.quote.amount = null;
    draft.quote.note = 'По эскизу часть багажа не помещается. Диспетчер уточнит размеры, машину и цену.';
  }
  const price = [selection.returnTrip ? 'Туда ' + money(draft.quote.amount) : draft.quote.amount == null ? 'Цена по запросу' : 'От ' + draft.quote.amount.toLocaleString('ru-RU') + ' ₽'];
  if (selection.returnTrip) {
    const back = quoteFor({...selection, from:selection.to, to:selection.from}, routes);
    price.push('обратно ' + money(unplaced ? null : back.amount));
  }
  draft.time = time;
  draft.airportSummary = price.join(' · ') + ' за весь минивэн.' +
    (unplaced ? ' ' + draft.quote.note : ' Итог по адресам и багажу подтвердит диспетчер.');
  return draft;
}

export function mountAirportPanel() {
  const route = document.querySelector('.route-panel');
  document.querySelector('main').prepend(route);
  route.querySelector('h2').textContent='Ваша поездка';
  document.querySelector('#draftDialog h2').textContent='Проверьте поездку';
  document.getElementById('orderFlight').placeholder='Рейс, адреса, возраст детей, размеры багажа';
  document.getElementById('orderForm').insertAdjacentHTML('beforebegin','<a class="airport-phone" href="tel:+79185875454">Уточнить по телефону</a>');
  route.querySelector('.dates label').insertAdjacentHTML('afterend',
    '<label>Подача по местному времени<input type="time" id="airportTime"></label>');
  route.querySelector('#swap').setAttribute('aria-label','Поменять направление');
  route.querySelector('#swap').title='Поменять направление';
  route.querySelector('#routeNote').insertAdjacentHTML('beforebegin',
    '<p id="airportPrice" aria-live="polite"></p><p id="airportError" role="status"></p>');
  document.getElementById('orderForm').insertAdjacentHTML('beforebegin','<p id="airportReview"></p>');
  const started=()=>parent.postMessage({type:'zm:constructor-start'}, location.origin);
  document.addEventListener('pointerdown',started,{once:true});
  document.addEventListener('keydown',started,{once:true});
  const errors=document.getElementById('errors');
  new MutationObserver(()=>{document.getElementById('airportError').textContent=errors.textContent;})
    .observe(errors,{childList:true,characterData:true,subtree:true});
}

export function reviewAirport(draft) {
  const s=draft.selection;
  const dateText = date => date?.split('-').reverse().join('.') || 'дата не выбрана';
  return s.from + ' → ' + s.to + ' · ' + dateText(s.date) +
    (draft.time ? ' в ' + draft.time + ' по месту подачи' : ' · время уточним') +
    (s.returnTrip ? ' · обратно ' + dateText(s.returnDate) : '') +
    '. Пассажиров ' + s.passengers + ', из них детей ' + s.children + ', чемоданов ' + s.bags +
    (s.stroller ? ', коляска' : '') + '. ' + draft.airportSummary;
}
