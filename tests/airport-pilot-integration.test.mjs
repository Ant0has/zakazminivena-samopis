import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { airportQuote, reviewAirport } from '../public/trip-constructor/airport.mjs';
import { snapshot, initialState, updateState } from '../public/trip-constructor/trip-engine.mjs';
import { buildOrderPayload } from '../public/trip-constructor/order.mjs';

const {records}=JSON.parse(readFileSync(new URL('../src/lib/route-registry.json',import.meta.url)));
const examples=[
  ['/routes/ulyanovsk-aeroport-kazan',13000,13500],
  ['/routes/yoshkar-ola-aeroport-kazan',12000,12000],
  ['/airport/kzn/saransk',24000,24500]
];
for (const [path,price,back] of examples) {
  test('Airport pilot prices, return and luggage • '+path,()=>{
    const {from,to}=records.find(r=>r.id===path);
    const make=(patch={})=>{
      const state=updateState(initialState(),{from,to,date:'2027-01-01',passengers:7,children:1,bags:4,carry:0,returnTrip:true,returnDate:'2027-01-04',...patch});
      return airportQuote(snapshot(state,records,'2026-12-11'),records,'08:25');
    };
    const draft=make();
    assert.equal(draft.quote.amount,price);
    assert.equal(make({from:to,to:from}).quote.amount,back);
    assert.equal(make({date:'2026-12-18'}).quote.amount,price);
    assert.match(reviewAirport(draft),/08:25/);
    assert.ok(draft.airportSummary.replace(/\s/g,'').includes('обратноот'+back+'₽'));
    const order=buildOrderPayload(draft,{consent:true,phone:'+70000000000',pageUrl:'https://zakazminivena.ru'+path});
    assert.equal(order.time,'08:25');
    assert.ok(order.comment.includes(draft.airportSummary));
    const overflow=make({bags:5});
    assert.equal(overflow.quote.amount,null);
    assert.doesNotMatch(reviewAirport(overflow),/₽/);
    const unknown=make({to:'Другой адрес'});
    assert.equal(unknown.quote.amount,null);
    assert.doesNotMatch(unknown.airportSummary,/\b0 ₽/);
    assert.doesNotMatch(make({returnTrip:false}).airportSummary,/обратно/);
  });
}
