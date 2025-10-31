'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    guests: 1,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation
    if (formData.name && formData.email && formData.date) {
      console.log('Booking submitted:', formData);
      setIsSubmitted(true);
    } else {
      alert('لطفا تمام فیلدهای الزامی را پر کنید.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
        <strong className="font-bold">رزرو شما با موفقیت ثبت شد!</strong>
        <span className="block sm:inline">
          {' '}
          به زودی با شما تماس خواهیم گرفت.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="نام و نام خانوادگی"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <Input
        label="ایمیل"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <Input
        label="تاریخ"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        required
      />
      <Input
        label="تعداد نفرات"
        name="guests"
        type="number"
        value={formData.guests.toString()}
        onChange={handleChange}
        min={1}
        required
      />
      <Button type="submit" className="w-full">
        رزرو تور
      </Button>
    </form>
  );
};

export default BookingForm;
