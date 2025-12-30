import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import FAQItem from '../components/FAQItem';

export default function Services() {
  const services = [
    {
      title: 'تأجير كلاركات (رافعات شوكية)',
      description: 'نوفر رافعات شوكية بطاقات متنوعة من 1.5 إلى 35 طن لجميع احتياجات الرفع والتحميل في المصانع والمشاريع.',
      icon: '🏗️',
      details: [
        'كلاركات ديزل وكهربائية',
        'طاقات من 1.5 حتى 35 طن',
        'صيانة دورية ومعايرة منتظمة',
        'سائقون مدربون ومرخصون',
        'أسعار تنافسية'
      ]
    },
    {
      title: 'تأجير أوناش متحركة',
      description: 'أوناش متحركة حديثة بطاقات من 5 إلى 500 طن للمشاريع الكبرى والأعمال الإنشائية.',
      icon: '🏗️',
      details: [
        'أوناش بطاقات من 5 إلى 500 طن',
        'معدات سيفتي متقدمة',
        'فنيون معتمدون',
        'تغطية جميع محافظات مصر',
        'متوفرة على مدار الساعة'
      ]
    },
    {
      title: 'أوناش تلسكوبي',
      description: 'أوناش تلسكوبية مرنة للوصول إلى أماكن صعبة ومرتفعات عالية بكفاءة وأمان.',
      icon: '📡',
      details: [
        'وصول لارتفاعات كبيرة',
        'مرونة عالية في الحركة',
        'مناسبة للمساحات الضيقة',
        'تشغيل آمن ودقيق',
        'صيانة دورية'
      ]
    },
    {
      title: 'تأجير لوادر',
      description: 'لوادر حديثة لأعمال الحفر والتحميل والنقل، من أصغر لودر حتى لودر 72.',
      icon: '🚜',
      details: [
        'لوادر بأحجام مختلفة',
        'من أصغر لودر حتى لودر 72',
        'كفاءة عالية في العمل',
        'استهلاك وقود اقتصادي',
        'صيانة منتظمة'
      ]
    },
    {
      title: 'أعمال العتالة والنقل',
      description: 'خدمات متكاملة لنقل وتحريك المعدات الثقيلة والماكينات بسرعة وأمان واحترافية.',
      icon: '⚙️',
      details: [
        'نقل الماكينات الصناعية',
        'تركيب المعدات الثقيلة',
        'فك وتركيب الخطوط الإنتاجية',
        'التحميل والتنزيل',
        'خبرة في المشاريع المعقدة'
      ]
    }
  ];

  const faqs = [
    {
      question: 'كيف يتم تحديد سعر الإيجار؟',
      answer: 'يتم تحديد السعر بناءً على نوع المعدة، مدة الإيجار، والموقع. نقدم عروض أسعار مخصصة لكل مشروع.'
    },
    {
      question: 'هل تشمل الخدمة المشغلين؟',
      answer: 'نعم، جميع المعدات تأتي مع مشغلين محترفين ومدربين تدريباً عالياً.'
    },
    {
      question: 'ما هي أقل مدة للإيجار؟',
      answer: 'نوفر خيارات إيجار مرنة تبدأ من يوم واحد حسب احتياجاتك.'
    },
    {
      question: 'هل تتوفر خدمة الصيانة الطارئة؟',
      answer: 'نعم، لدينا فريق صيانة على مدار الساعة لضمان عمل المعدات بكفاءة دائمة.'
    }
  ];

  return (
    <>
      <SEO
        title="خدماتنا"
        description="خدمات تأجير المعدات الثقيلة: كلاركات، أوناش، لوادر، وأعمال العتالة. معدات حديثة وفريق محترف بأسعار تنافسية."
        canonical="/services"
      />

      <section className="bg-gradient-to-b from-dark-400 to-dark-300 py-16">
        <div className="section-container">
          <SectionHeading
            title="خدماتنا المتخصصة"
            subtitle="حلول متكاملة لجميع احتياجات المعدات الثقيلة"
            centered
            Tag="h1"
          />
        </div>
      </section>

      <section className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </section>

      <section className="section-container bg-dark-300/50">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="أسئلة شائعة حول خدماتنا"
            centered
          />
          <div className="card p-8">
            {faqs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-container">
        <div className="bg-gradient-to-l from-primary-400 to-primary-600 rounded-xl p-12 text-center">
          <h2 className="text-3xl font-bold text-dark-400 mb-4">
            احصل على عرض سعر مخصص
          </h2>
          <p className="text-dark-300 text-lg mb-6">
            تواصل معنا الآن لمناقشة احتياجاتك والحصول على أفضل الأسعار
          </p>
          <a href="tel:01063618381" className="bg-dark-400 hover:bg-dark-500 text-primary-400 font-bold py-4 px-8 rounded-lg transition-all inline-block">
            اتصل بنا الآن
          </a>
        </div>
      </section>
    </>
  );
}
