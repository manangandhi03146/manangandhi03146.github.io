import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading kicker="Education" title="Where I" titleAccent="study" />
      <div className="glass rounded-3xl p-7 sm:p-10 flex items-start gap-5">
        <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8702a]/15 text-[#e8702a]">
          <GraduationCap size={24} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-white text-xl sm:text-2xl font-semibold">{education.school}</h3>
          <p className="text-white/70 mt-2">{education.degree}</p>
          <p className="text-[#e8702a] text-sm font-medium mt-2">{education.graduation}</p>
        </div>
      </div>
    </section>
  );
}
