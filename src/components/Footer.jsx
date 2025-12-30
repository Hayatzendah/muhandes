import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-500 border-t border-dark-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">
              شركة المهندس للمعدات الثقيلة
            </h3>
            <p className="text-neutral-400 mb-4">
              رائدون في تأجير المعدات الثقيلة وأعمال العتالة في مصر
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/share/1AT3ZrU7xh/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-400 transition-colors"
                aria-label="فيسبوك"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-primary-400 mb-4">
              روابط سريعة
            </h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-neutral-400 hover:text-primary-400 transition-colors">الرئيسية</Link></li>
              <li><Link to="/services" className="text-neutral-400 hover:text-primary-400 transition-colors">الخدمات</Link></li>
              <li><Link to="/about" className="text-neutral-400 hover:text-primary-400 transition-colors">من نحن</Link></li>
              <li><Link to="/contact" className="text-neutral-400 hover:text-primary-400 transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-primary-400 mb-4">
              تواصل معنا
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <a href="tel:01063618381" className="hover:text-primary-400 transition-colors">
                  01063618381
                </a>
              </li>
              <li>
                <a href="https://wa.me/201063618381" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">
                  واتساب: 01063618381
                </a>
              </li>
              <li className="pt-2">
                خدمتنا في جميع أنحاء مصر
              </li>
              <li className="text-sm text-neutral-500">
                (مقرنا: مدينة العبور، القاهرة)
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-200 mt-8 pt-8 text-center text-neutral-400">
          <p>© {currentYear} شركة المهندس للمعدات الثقيلة. جميع الحقوق محفوظة.</p>
          <p className="mt-2">
            تم التطوير بواسطة{' '}
            <a
              href="https://www.brightc0de.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 transition-colors"
            >
              برايت كود
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
