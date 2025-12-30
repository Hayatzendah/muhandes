import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ImagePlaceholder from '../components/ImagePlaceholder';
import ServiceCard from '../components/ServiceCard';
import FAQItem from '../components/FAQItem';
import TestimonialCard from '../components/TestimonialCard';

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "شركة المهندس للمعدات الثقيلة",
    "description": "شركة رائدة في تأجير المعدات الثقيلة وتنفيذ أعمال العتالة في مصر",
    "url": "https://yourdomain.com",
    "telephone": ["+20-10-6361-8381"],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "مدينة العبور",
      "addressCountry": "EG"
    },
    "sameAs": ["https://www.facebook.com/share/1AT3ZrU7xh/"],
    "priceRange": "$$"
  };

  const services = [
    {
      title: 'تأجير كلاركات',
      description: 'رافعات شوكية بطاقات متنوعة من 1.5 إلى 35 طن',
      icon: '🏗️',
      image: '/4.jpg',
      details: ['طاقات من 1.5 إلى 35 طن', 'كلاركات ديزل وكهربائية', 'سائقون محترفون']
    },
    {
      title: 'تأجير أوناش',
      description: 'أوناش متحركة بطاقات من 5 إلى 500 طن',
      icon: '🏗️',
      image: '/winsh.jpg',
      details: ['طاقات من 5 إلى 500 طن', 'معدات سيفتي عالية', 'تغطية شاملة']
    },
    {
      title: 'تأجير لوادر',
      description: 'لوادر بأحجام مختلفة من لودر 30 حتى لودر 72',
      icon: '🚜',
      image: '/loder.jpg',
      details: ['أحجام متعددة', 'كفاءة عالية', 'سائقون ذو خبرة']
    },
    {
      title: 'أعمال العتالة',
      description: 'خدمات متكاملة لنقل وتحريك المعدات الثقيلة',
      icon: '⚙️',
      details: ['التحميل والتنزيل', 'نقل الماكينات', 'خبرة واسعة']
    }
  ];

  const faqs = [
    {
      question: 'ما هي طاقات الكلاركات المتوفرة؟',
      answer: 'نوفر كلاركات بطاقات تبدأ من 1.5 طن وحتى 35 طن لتلبية جميع احتياجاتكم.'
    },
    {
      question: 'هل تغطون جميع محافظات مصر؟',
      answer: 'نعم، نقدم خدماتنا في جميع أنحاء جمهورية مصر العربية. التأجير متاح في جميع المحافظات والمدن المصرية.'
    },
    {
      question: 'ما هي معايير السلامة المتبعة؟',
      answer: 'جميع معداتنا مزودة بأنظمة سيفتي متقدمة ويتم فحصها وصيانتها بشكل دوري لضمان أعلى مستويات الأمان.'
    },
    {
      question: 'كيف يمكنني الحصول على عرض سعر؟',
      answer: 'يمكنك التواصل معنا عبر الهاتف أو من خلال نموذج الاتصال وسنقدم لك عرض سعر مخصص خلال 24 ساعة.'
    },
    {
      question: 'هل تتوفر المعدات على مدار الساعة؟',
      answer: 'نعم، نعمل على مدار الساعة لخدمة عملائنا في أي وقت وأي مكان.'
    }
  ];

  const testimonials = [
    {
      name: 'محمد أحمد',
      role: 'مهندس مشروع',
      text: 'خدمة ممتازة ومعدات حديثة. التزام تام بالمواعيد والسلامة. أنصح بالتعامل معهم.'
    },
    {
      name: 'أحمد حسن',
      role: 'مدير موقع',
      text: 'تعاملنا معهم في عدة مشاريع والنتيجة دائماً مرضية. فريق محترف وأسعار تنافسية.'
    },
    {
      name: 'خالد محمود',
      role: 'مقاول',
      text: 'الشركة الأفضل في مجال المعدات الثقيلة. سرعة في الاستجابة واحترافية في التنفيذ.'
    }
  ];

  return (
    <>
      <SEO
        title="الرئيسية"
        description="شركة المهندس للمعدات الثقيلة - تأجير كلاركات، أوناش، لوادر وأعمال العتالة في مصر. خبرة واسعة ومعدات حديثة وأسعار تنافسية."
        canonical="/"
        structuredData={structuredData}
      />

      {/* Section 1: Hero */}
      <section className="bg-gradient-to-b from-dark-400 to-dark-300 py-0 overflow-hidden">
        <div className="section-container !py-0">
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col justify-center py-4 md:py-6">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
                <span className="text-gradient">شركة المهندس</span>
                <br />
                <span className="text-neutral-100">للمعدات الثقيلة</span>
              </h1>
              <p className="text-base md:text-lg text-neutral-300 mb-5">
                خبرة موثوقة في تأجير المعدات الثقيلة وأعمال العتالة في جمهورية مصر العربية
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:01063618381" className="btn-primary text-center py-1.5 px-5 text-sm">
                  اتصل بنا الآن
                </a>
                <a href="#services" className="btn-secondary text-center py-1.5 px-5 text-sm">
                  تصفح الخدمات
                </a>
              </div>
            </div>
            <div className="w-full flex items-center">
              <img
                src="/13.jpg"
                alt="معدات ثقيلة حديثة"
                className="w-full h-auto max-h-[70vh] object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Quick Intro */}
      <section className="section-container">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <SectionHeading
              title="من نحن"
              subtitle="رائدون في مجال المعدات الثقيلة"
            />
            <p className="text-neutral-300 text-lg leading-relaxed">
              شركة المهندس للمعدات الثقيلة هي واحدة من الشركات الرائدة في تأجير المعدات الثقيلة وتنفيذ أعمال العتالة داخل جمهورية مصر العربية. نمتلك خبرة واسعة في هذا المجال، ونحرص دائمًا على تقديم حلول عملية وآمنة تناسب مختلف احتياجات المشروعات.
            </p>
          </div>
          <div className="w-full">
            <video
              src="/who we are.mp4"
              className="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-lg"
              autoPlay
              muted
              loop
              playsInline
              controls
            />
          </div>
        </div>
      </section>

      {/* Section 3: Key Services Overview */}
      <section id="services" className="section-container bg-dark-300/50">
        <SectionHeading
          title="خدماتنا"
          subtitle="حلول متكاملة لجميع احتياجات المصانع والشركات والمواقع"
          centered
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </section>

      {/* Section 4: Equipment Ranges */}
      <section className="section-container">
        <SectionHeading
          title="طاقات المعدات"
          subtitle="نوفر معدات بطاقات متنوعة لتلبية جميع الاحتياجات"
          centered
        />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-6 text-center">
            <div className="w-32 h-32 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <img
                src="/1/klark.jpeg"
                alt="كلاركات"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">كلاركات</h3>
            <p className="text-2xl font-bold text-neutral-100 mb-2">1.5 - 35 طن</p>
            <p className="text-neutral-400">رافعات شوكية بطاقات متعددة</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-32 h-32 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <img
                src="/1/winsh.jpeg"
                alt="أوناش متحركة"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">أوناش متحركة</h3>
            <p className="text-2xl font-bold text-neutral-100 mb-2">5 - 500 طن</p>
            <p className="text-neutral-400">أوناش بطاقات عالية</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-32 h-32 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <img
                src="/1/loder.jpeg"
                alt="لوادر"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">لوادر</h3>
            <p className="text-2xl font-bold text-neutral-100 mb-2">ماكسو 30-72</p>
            <p className="text-neutral-400">لوادر بكفائة عالية</p>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Us */}
      <section className="section-container bg-dark-300/50">
        <SectionHeading
          title="لماذا تختارنا؟"
          subtitle="نقدم أفضل الخدمات في مجال المعدات الثقيلة"
          centered
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🛡️</span>
            </div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">معدات سيفتي عالية</h3>
            <p className="text-neutral-400">جميع معداتنا مزودة بأحدث أنظمة السلامة</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">👷</span>
            </div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">أطقم محترفة</h3>
            <p className="text-neutral-400">فريق عمل مدرب ومعتمد بأعلى الكفاءات</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⏰</span>
            </div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">التزام بالمواعيد</h3>
            <p className="text-neutral-400">نحرص حرصاً تاماً على الالتزام بمواعيد العميل التي يطلبها</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">💰</span>
            </div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">أسعار تنافسية</h3>
            <p className="text-neutral-400">أفضل الأسعار مع جودة عالية</p>
          </div>
        </div>
        <div className="text-center mt-8">
          <a
            href="https://wa.me/201063618381"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold py-4 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.239-.375a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            تواصل معنا على واتساب
          </a>
        </div>
      </section>

      {/* Section 6: Coverage & Location */}
      <section className="section-container">
        <SectionHeading
          title="التغطية والموقع"
          subtitle="نخدمك في أي مكان في مصر"
          centered
        />
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="card p-8 text-center">
              <h3 className="text-2xl font-bold text-primary-400 mb-3">التأجير في جميع أنحاء مصر</h3>
              <p className="text-xl text-neutral-100 mb-2">خدمة شاملة</p>
              <p className="text-neutral-400">نقدم خدماتنا في جميع محافظات ومدن جمهورية مصر العربية</p>
            </div>
            <div className="card p-8 text-center">
              <h3 className="text-2xl font-bold text-primary-400 mb-3">مقرنا الرئيسي</h3>
              <p className="text-xl text-neutral-100 mb-2">مدينة العبور</p>
              <p className="text-neutral-400">القاهرة، مصر</p>
            </div>
          </div>
          <div className="text-center mb-6">
            <p className="text-2xl font-bold text-gradient">
              معداتنا بتوصلك لأي مكان في جمهورية مصر العربية
            </p>
          </div>
          <div className="w-full h-[350px] rounded-xl overflow-hidden border-2 border-dark-200">
            <iframe
              src="https://www.google.com/maps?q=30.1964611,31.6434162&hl=ar&z=13&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="خريطة مدينة العبور - مقر الشركة"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Section 7: How It Works */}
      <section className="section-container bg-dark-300/50">
        <SectionHeading
          title="كيف نعمل؟"
          subtitle="خطوات بسيطة للحصول على خدماتنا"
          centered
        />
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-dark-400">1</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">تواصل معنا</h3>
            <p className="text-neutral-400">اتصل بنا أو أرسل طلبك عبر النموذج</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-dark-400">2</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">تحديد الاحتياج</h3>
            <p className="text-neutral-400">نناقش معك تفاصيل المشروع والمعدات المطلوبة</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-dark-400">3</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">عرض السعر</h3>
            <p className="text-neutral-400">نقدم لك عرض سعر تنافسي ومفصل</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-dark-400">4</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">التنفيذ</h3>
            <p className="text-neutral-400">نبدأ العمل بكفاءة واحترافية عالية</p>
          </div>
        </div>
      </section>

      {/* Section 8: Rigging & Moving Use Cases */}
      <section className="section-container">
        <SectionHeading
          title="أعمال العتالة والنقل"
          subtitle="خبرة واسعة في نقل وتركيب المعدات الثقيلة"
          centered
        />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-6">
            <img
              src="/14.jpg"
              alt="نقل الماكينات"
              className="w-full h-auto rounded-lg mb-4 shadow-md"
            />
            <h3 className="text-xl font-bold text-primary-400 mb-2">نقل الماكينات للطوابق العليا</h3>
            <p className="text-neutral-400">
              نمتلك الخبرة والمعدات اللازمة لنقل الماكينات الثقيلة إلى الطوابق العليا بأمان تام
            </p>
          </div>
          <div className="card p-6">
            <img
              src="/16.jpg"
              alt="التحميل والتنزيل"
              className="w-full h-auto rounded-lg mb-4 shadow-md"
            />
            <h3 className="text-xl font-bold text-primary-400 mb-2">التحميل والتنزيل</h3>
            <p className="text-neutral-400">
              خدمات تحميل وتنزيل احترافية بسرعة وأمان لجميع أنواع المعدات
            </p>
          </div>
          <div className="card p-6">
            <video
              src="/intaj.mp4"
              className="w-full h-auto rounded-lg mb-4 shadow-md"
              autoPlay
              muted
              loop
              playsInline
              controls
            />
            <h3 className="text-xl font-bold text-primary-400 mb-2">نقل خطوط الإنتاج</h3>
            <p className="text-neutral-400">
              فك وتركيب ونقل خطوط الإنتاج الكاملة بدقة واحترافية
            </p>
          </div>
        </div>
        <div className="text-center mt-8">
          <a
            href="https://wa.me/201063618381"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold py-4 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.239-.375a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            تواصل معنا على واتساب
          </a>
        </div>
      </section>

      {/* Section 9: Testimonials */}
      <section className="section-container bg-dark-300/50">
        <SectionHeading
          title="آراء عملائنا"
          subtitle="ثقة عملائنا هي أكبر إنجازاتنا"
          centered
        />
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </section>

      {/* Section 10: FAQ + Final CTA */}
      <section className="section-container">
        <SectionHeading
          title="الأسئلة الشائعة"
          subtitle="إجابات على أكثر الأسئلة شيوعاً"
          centered
        />
        <div className="max-w-3xl mx-auto mb-12">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>

        <div className="bg-gradient-to-l from-primary-400 to-primary-600 rounded-xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-400 mb-4">
            هل أنت مستعد للبدء؟
          </h2>
          <p className="text-dark-300 text-lg md:text-xl mb-6">
            تواصل معنا الآن للحصول على أفضل خدمات المعدات الثقيلة في مصر
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01063618381" className="bg-dark-400 hover:bg-dark-500 text-primary-400 font-bold py-4 px-8 rounded-lg transition-all inline-block">
              اتصل بنا الآن
            </a>
            <a href="/contact" className="bg-dark-400 hover:bg-dark-500 text-primary-400 font-bold py-4 px-8 rounded-lg transition-all inline-block">
              أرسل طلبك
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
