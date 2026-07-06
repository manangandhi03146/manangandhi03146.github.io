import SectionHeading from './SectionHeading';
import { about } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading kicker="About" title="Building useful" titleAccent="software" />
      <div className="grid md:grid-cols-[1.6fr_1fr] gap-10 md:gap-16 items-start">
        <div className="space-y-5">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-white/70 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3">
          {about.focusAreas.map((area) => (
            <div
              key={area}
              className="glass rounded-2xl px-5 py-4 text-white/90 text-sm font-medium"
            >
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
