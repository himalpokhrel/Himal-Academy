/**
 * Reusable section title component with consistent styling
 */
export default function SectionTitle({ 
  subtitle, 
  title, 
  description, 
  centered = false,
  accentLine = false 
}) {
  const alignClasses = centered ? 'text-center mx-auto' : '';
  
  return (
    <div className={`max-w-3xl ${alignClasses} mb-12`}>
      {subtitle && (
        <div className="flex items-center gap-2 mb-3">
          {accentLine && <span className="w-12 h-1 bg-[#FFD500] rounded"></span>}
          <p className="text-sm font-semibold text-[#006B2D] uppercase tracking-wider">
            {subtitle}
          </p>
        </div>
      )}
      
      {title && (
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
      )}
      
      {description && (
        <p className="text-lg text-gray-600 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
