import { withPagePreview } from '@/lib/page-preview';
import { PageTitle } from '@/components/PageTitle';
import type { Metadata } from "next";

export const metadata: Metadata = withPagePreview({
  robots:{index:false,follow:false},
  alternates:{canonical:'https://zakazminivena.ru/offline'},
  description:'Контактный телефон для заказа минивэна без доступа к интернету.',
  title: "Нет подключения — ЗаказМинивэна.ru",
});

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="text-6xl">📡</div>
        <PageTitle section="help">Нет подключения к интернету</PageTitle>
        <p className="text-gray-600">
          Проверьте соединение и попробуйте снова. Или позвоните нам напрямую.
        </p>
        <a
          href="tel:+79185875454"
          className="inline-block rounded-xl bg-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-green-700 transition"
        >
          📞 +7 (918) 587-54-54
        </a>
        <p className="text-sm text-gray-400">
          Приём заказов с 08:00 до 22:00
        </p>
      </div>
    </main>
  );
}
