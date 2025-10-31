'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      console.log('Contact form submitted:', formData);
      setIsSubmitted(true);
    } else {
      alert('لطفا تمام فیلدها را پر کنید.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
        <strong className="font-bold">پیام شما با موفقیت ارسال شد!</strong>
        <span className="block sm:inline">
          {' '}
          از اینکه با ما در تماس بودید متشکریم.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="نام شما"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <Input
        label="ایمیل شما"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          پیام شما
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-green focus:border-primary-green sm:text-sm"
          required
        ></textarea>
      </div>
      <Button type="submit" className="w-full">
        ارسال پیام
      </Button>
    </form>
  );
};

export default ContactForm;
