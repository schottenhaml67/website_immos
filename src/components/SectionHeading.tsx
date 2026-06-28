export default function SectionHeading({
  eyebrow,
  title,
  light = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? "text-gold-300" : "text-gold-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      <div className="mt-4 h-0.5 w-16 rounded-full bg-gold-500" />
    </div>
  );
}
