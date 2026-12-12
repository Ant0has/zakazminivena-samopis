import type { Metadata } from 'next';

export function withPagePreview(meta: Metadata): Metadata {
  const url = meta.alternates?.canonical;
  if (typeof url !== 'string' || typeof meta.title !== 'string') return meta;
  const image = 'https://zakazminivena.ru/images/heroes/family-journey-20260919.webp';
  const preview = { title: meta.title, description: meta.description ?? '', images: [image] };
  return {
    ...meta,
    openGraph: { type:'website', siteName:'ЗаказМинивэна.ru', locale:'ru_RU', ...preview, ...meta.openGraph, url },
    twitter: { card:'summary_large_image', ...preview, ...meta.twitter },
  };
}
