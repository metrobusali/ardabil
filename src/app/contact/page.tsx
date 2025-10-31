import ContactForm from '@/components/shared/ContactForm';
import MapPlaceholder from '@/components/shared/MapPlaceholder';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">تماس با ما</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">ارسال پیام</h2>
          <ContactForm />
        </div>
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">اطلاعات تماس</h2>
            <p>
              <strong>آدرس:</strong> اردبیل، خیابان امام، پلاک ۱۲۳
            </p>
            <p>
              <strong>ایمیل:</strong> info@ardabil-tourism.example.com
            </p>
            <p>
              <strong>تلفن:</strong> ۰۴۵-۱۲۳۴۵۶۷۸
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">موقعیت ما</h2>
            <MapPlaceholder />
          </div>
        </div>
      </div>
    </div>
  );
}
