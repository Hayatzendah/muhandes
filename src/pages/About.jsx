import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ImagePlaceholder from '../components/ImagePlaceholder';

export default function About() {
  return (
    <>
      <SEO
        title="من نحن"
        description="تعرف على شركة المهندس للمعدات الثقيلة - قصتنا، رؤيتنا، وقيمنا في خدمة عملائنا بأعلى معايير الجودة والسلامة."
        canonical="/about"
      />

      <section className="bg-gradient-to-b from-dark-400 to-dark-300 py-16">
        <div className="section-container">
          <SectionHeading
            title="من نحن"
            subtitle="قصة نجاح في عالم المعدات الثقيلة"
            centered
            Tag="h1"
          />
        </div>
      </section>

      <section className="section-container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gradient mb-4">قصتنا</h2>
            <p className="text-neutral-300 text-lg leading-relaxed mb-4">
              شركة المهندس للمعدات الثقيلة هي واحدة من الشركات الرائدة في تأجير المعدات الثقيلة وتنفيذ أعمال العتالة داخل جمهورية مصر العربية.
            </p>
            <p className="text-neutral-300 text-lg leading-relaxed mb-4">
              نمتلك خبرة واسعة في هذا المجال، ونحرص دائمًا على تقديم حلول عملية وآمنة تناسب مختلف احتياجات المشروعات.
            </p>
            <p className="text-neutral-300 text-lg leading-relaxed">
              نفخر بأسطولنا المتنوع من المعدات الحديثة وفريق العمل المحترف الذي يخدم مختلف القطاعات الصناعية والإنشائية في مصر.
            </p>
          </div>
          <img
            src="/11.jpg"
            alt="تاريخ الشركة"
            className="w-full h-[350px] object-cover rounded-lg"
            style={{ minHeight: '350px' }}
          />
        </div>
      </section>

      <section className="section-container bg-dark-300/50">
        <SectionHeading title="السلامة أولاً" centered />
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🛡️</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">معدات سيفتي عالية</h3>
            <p className="text-neutral-400">جميع معداتنا مزودة بأحدث أنظمة السلامة والأمان</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">👷</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">فريق مدرب</h3>
            <p className="text-neutral-400">مشغلون معتمدون بأعلى الكفاءات والتراخيص</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📋</span>
            </div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">صيانة دورية</h3>
            <p className="text-neutral-400">فحص وصيانة منتظمة لضمان الأداء الأمثل</p>
          </div>
        </div>
      </section>

      <section className="section-container">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-primary-400 mb-4">رؤيتنا</h2>
            <p className="text-neutral-300 leading-relaxed">
              أن نكون الخيار الأول والأكثر موثوقية في مجال تأجير المعدات الثقيلة وأعمال العتالة في مصر والشرق الأوسط، من خلال تقديم خدمات متميزة تفوق توقعات عملائنا.
            </p>
          </div>
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-primary-400 mb-4">رسالتنا</h2>
            <p className="text-neutral-300 leading-relaxed">
              تقديم خدمات متميزة بأعلى معايير الجودة والسلامة، مع الالتزام التام بالمواعيد وتقديم أفضل قيمة لعملائنا من خلال فريق محترف ومعدات حديثة.
            </p>
          </div>
        </div>
      </section>

      <section className="section-container bg-dark-300/50">
        <SectionHeading title="قيمنا الأساسية" centered />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">الجودة</h3>
            <p className="text-neutral-400 text-sm">التميز في كل ما نقدمه</p>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">الثقة</h3>
            <p className="text-neutral-400 text-sm">بناء علاقات طويلة الأمد</p>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">💡</div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">الابتكار</h3>
            <p className="text-neutral-400 text-sm">حلول عصرية ومبتكرة</p>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-lg font-bold text-primary-400 mb-2">الاحترافية</h3>
            <p className="text-neutral-400 text-sm">أعلى معايير العمل</p>
          </div>
        </div>
      </section>

      <section className="section-container">
        <SectionHeading title="موقعنا" centered />
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-neutral-300 text-lg mb-4">
            نقدم خدمات التأجير في جميع أنحاء جمهورية مصر العربية
          </p>
          <p className="text-primary-400 text-xl font-bold mb-8">
            خدمة شاملة تغطي جميع المحافظات والمدن المصرية
          </p>
          <div className="w-full h-[300px] rounded-xl overflow-hidden border-2 border-dark-200 mb-8">
            <iframe
              src="https://www.google.com/maps?ll=30.196461,31.643416&z=13&t=m&hl=ar&gl=US&mapclient=embed&q=30.196461,+31.643416&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="خريطة مدينة العبور - مقر الشركة"
            ></iframe>
          </div>
          <div className="card p-8">
            <h3 className="text-2xl font-bold text-primary-400 mb-4">اتصل بنا</h3>
            <div className="space-y-2 text-neutral-300">
              <p><a href="tel:01063618381" className="hover:text-primary-400 transition-colors">01063618381</a></p>
              <p><a href="https://wa.me/201063618381" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">واتساب: 01063618381</a></p>
              <p className="pt-4">مدينة العبور، القاهرة، مصر</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
