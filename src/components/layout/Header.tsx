import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary-green">
          <Link href="/">گردشگری اردبیل</Link>
        </div>
        <nav>
          <ul className="flex space-x-4 space-x-reverse">
            <li>
              <Link
                href="/attractions"
                className="text-text-main hover:text-primary-green"
              >
                جاذبه‌ها
              </Link>
            </li>
            <li>
              <Link
                href="/tours"
                className="text-text-main hover:text-primary-green"
              >
                تورها
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="text-text-main hover:text-primary-green"
              >
                وبلاگ
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-text-main hover:text-primary-green"
              >
                درباره ما
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-text-main hover:text-primary-green"
              >
                تماس با ما
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <button className="text-sm text-text-main hover:text-primary-green">
            EN
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
