import Link from 'next/link';

const Hero = () => {
  return (
    <div
      className="relative h-96 bg-cover bg-center text-white flex items-center justify-center"
      style={{ backgroundImage: "url('/assets/ardabil-landscape.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center">
        <h1 className="text-5xl font-bold mb-4">بهشت ایران، اردبیل</h1>
        <p className="text-xl mb-8">
          زیبایی‌های پنهان طبیعت و تاریخ را کشف کنید
        </p>
        <Link
          href="/attractions"
          className="bg-accent-sun hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg text-lg"
        >
          مشاهده جاذبه‌ها
        </Link>
      </div>
    </div>
  );
};

export default Hero;
