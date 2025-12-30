export default function SectionHeading({
  title,
  subtitle,
  centered = false,
  Tag = "h2"
}) {
  return (
    <div className={`mb-8 md:mb-12 ${centered ? 'text-center' : ''}`}>
      <Tag className="text-3xl md:text-4xl font-bold mb-3 text-gradient">
        {title}
      </Tag>
      {subtitle && (
        <p className="text-neutral-400 text-lg md:text-xl max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
