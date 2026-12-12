// Run after npm run build. Check static responses before client hydration.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path,'utf8');
const {routes} = JSON.parse(read('.next/prerender-manifest.json'));
const {byPath} = JSON.parse(read('src/lib/route-registry.json'));
const pages = new Set(Object.keys(routes).filter(path => !/^\/(?:_|sitemap\.xml|robots\.txt)/.test(path)));
const summary = {pages:pages.size, calculated:0, routes:0, cards:0};
for (const path of pages) {
  const html = read('.next/server/app' + (path === '/' ? '/index' : path) + '.html');
  const count = re => (html.match(re) ?? []).length;
  assert.equal(count(/<h1\b/g),1,path);
  assert.match(html,/<title>[^<]+<\/title>/,path);
  assert.match(html,/<meta name="description" content="[^"]+"/,path);
  for (const [attr,key] of [['link rel="canonical"','href'],['meta property="og:url"','content']]) {
    const url = html.match(new RegExp('<'+attr+' '+key+'="([^"]+)"'))?.[1];
    assert(url && new URL(url).pathname===path, path+' '+attr);
  }
  assert.match(html,/<meta property="og:image"/,path);
  for (const [,value] of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) JSON.parse(value);
  for (const [,url] of html.matchAll(/<a\b[^>]*?href="(\/[^"?#]*)/g)) {
    if (!/^\/(?:api|work|images|docs)\//.test(url)) assert(pages.has(url),path+' → '+url);
  }
  const frames = [...html.matchAll(/<iframe [^>]*src="\/trip-constructor\/constructor.html\?([^"]+)"/g)];
  assert(frames.length<=1,path+' duplicate trip editor');
  if (frames.length) {
    summary.calculated++;
    const args = new URLSearchParams(frames[0][1].replaceAll('&amp;','&'));
    assert.equal(args.get('layout'),'airport',path);
    if(byPath[path]) assert.equal(args.get('route'),path,path);
  }
  if (byPath[path]) {
    summary.routes++;
    const hero = html.match(/<section [^>]*data-journey-hero[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    const text = hero.replace(/<[^>]*>|\s/g,'');
    assert(text.includes('От'+byPath[path].price+'₽') && text.includes(byPath[path].km+'км'),path);
    assert(text.includes('завесьминивэн') && text.includes('водительотдельно'),path);
    assert.equal(frames.length,1,path);
    assert(html.includes('data-reverse-trip') && html.includes('id="callback"'),path);
  }
  if (path==='/routes') {
    const entries = [...html.matchAll(/<a\b[^>]*data-directory-entry[^>]*>/g)].map(([tag])=>tag.match(/href="(.*?)"/)[1]);
    const ids = new Set(entries.map(url => byPath[url].routeId));
    assert.equal(ids.size,entries.length,'duplicate route');
    for (const [url,entry] of Object.entries(byPath)) {
      if(pages.has(url) && !url.startsWith('/airports/')) assert(ids.has(entry.routeId),'not listed: '+url);
    }
    summary.cards = ids.size;
  }
}
console.log(JSON.stringify(summary));
