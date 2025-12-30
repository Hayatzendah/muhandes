export default function ServiceCard({
  title,
  description,
  icon,
  image,
  details = []
}) {
  return (
    <div className="card h-full flex flex-col overflow-hidden">
      {image ? (
        <img
          src={image}
          alt={title}
          className="w-full h-96 object-cover"
        />
      ) : icon && (
        <div className="w-16 h-16 bg-primary-400/10 rounded-lg flex items-center justify-center mb-4 p-6">
          <span className="text-3xl">{icon}</span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl md:text-2xl font-bold text-primary-400 mb-3">
          {title}
        </h3>

        <p className="text-neutral-300 mb-4 flex-grow">
          {description}
        </p>

        {details.length > 0 && (
          <ul className="space-y-2 border-t border-dark-200 pt-4 mb-4">
            {details.map((detail, index) => (
              <li key={index} className="flex items-start gap-2 text-neutral-400 text-sm">
                <svg className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {detail}
              </li>
            ))}
          </ul>
        )}
        
        <div className="mt-auto pt-4 border-t border-dark-200">
          <a
            href="tel:01063618381"
            className="w-full flex items-center justify-center gap-2 bg-primary-400/10 hover:bg-primary-400/20 text-primary-400 font-semibold py-2 px-4 rounded-lg transition-all text-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            تواصل معنا
          </a>
        </div>
      </div>
    </div>
  );
}
