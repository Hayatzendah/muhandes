import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const services = [
    'كلاركات (رافعات شوكية)',
    'أوناش متحركة',
    'أوناش تلسكوبي',
    'لوادر',
    'أعمال العتالة',
    'أخرى'
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^(010|011|012|015)\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'رقم هاتف غير صحيح';
    }

    if (!formData.service) {
      newErrors.service = 'يرجى اختيار الخدمة';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'الرسالة مطلوبة';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log('Form submitted:', formData);
      setSubmitted(true);

      setTimeout(() => {
        setFormData({ name: '', phone: '', service: '', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (submitted) {
    return (
      <div className="bg-primary-400/10 border border-primary-400 rounded-lg p-8 text-center">
        <svg className="w-16 h-16 text-primary-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-2xl font-bold text-primary-400 mb-2">
          تم إرسال رسالتك بنجاح!
        </h3>
        <p className="text-neutral-300">
          سنتواصل معك قريباً
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-neutral-300 font-semibold mb-2">
          الاسم <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`input-field ${errors.name ? 'border-red-400' : ''}`}
          placeholder="أدخل اسمك"
        />
        {errors.name && (
          <p className="text-red-400 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-neutral-300 font-semibold mb-2">
          رقم الهاتف <span className="text-red-400">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
          placeholder="010XXXXXXXX"
          dir="ltr"
        />
        {errors.phone && (
          <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
        )}
      </div>

      <div>
        <label htmlFor="service" className="block text-neutral-300 font-semibold mb-2">
          الخدمة المطلوبة <span className="text-red-400">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className={`input-field ${errors.service ? 'border-red-400' : ''}`}
        >
          <option value="">اختر الخدمة</option>
          {services.map(service => (
            <option key={service} value={service}>{service}</option>
          ))}
        </select>
        {errors.service && (
          <p className="text-red-400 text-sm mt-1">{errors.service}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-neutral-300 font-semibold mb-2">
          الرسالة <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`}
          placeholder="أخبرنا بتفاصيل احتياجك"
        />
        {errors.message && (
          <p className="text-red-400 text-sm mt-1">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full btn-primary text-lg"
      >
        إرسال الرسالة
      </button>
    </form>
  );
}
