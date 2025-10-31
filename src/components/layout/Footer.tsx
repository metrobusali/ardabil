import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-secondary-green text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">گردشگری اردبیل</h3>
            <p>راهنمای شما برای کشف زیبایی‌های استان اردبیل.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">لینک‌های سریع</h3>
            <ul>
              <li>
                <Link href="/privacy-policy" className="hover:underline">
                  سیاست حفظ حریم خصوصی
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">تماس با ما</h3>
            <p>ایمیل: info@ardabil-tourism.example.com</p>
            <p>تلفن: ۰۴۵-۱۲۳۴۵۶۷۸</p>
          </div>
        </div>
        <div className="text-center mt-8 border-t border-gray-400 pt-4">
          <p>© ۲۰۲۳ تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
