import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-primary-green">404</h1>
      <h2 className="text-3xl font-semibold mt-4 mb-2">
        صفحه مورد نظر یافت نشد
      </h2>
      <p className="text-gray-600 mb-8">
        متاسفانه صفحه‌ای که به دنبال آن بودید وجود ندارد.
      </p>
      <Link
        href="/"
        className="bg-accent-sun hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
