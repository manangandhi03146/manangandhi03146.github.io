interface SectionHeadingProps {
  kicker: string;
  title: string;
  titleAccent?: string;
}

export default function SectionHeading({ kicker, title, titleAccent }: SectionHeadingProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <p className="text-[#e8702a] text-sm font-semibold uppercase tracking-[0.2em] mb-3">{kicker}</p>
      <h2 className="text-white text-4xl sm:text-5xl font-normal tracking-tight leading-tight">
        {title}
        {titleAccent && <span className="font-playfair italic text-white/90"> {titleAccent}</span>}
      </h2>
    </div>
  );
}
