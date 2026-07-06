import { Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading kicker="Experience" title="Where I've" titleAccent="worked" />
      <div className="space-y-8">
        {experience.map((job) => (
          <article
            key={`${job.company}-${job.role}`}
            className="glass rounded-3xl p-7 sm:p-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                  <Briefcase size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-white text-xl sm:text-2xl font-semibold">{job.role}</h3>
                  <p className="text-white/60 text-sm mt-1">
                    {job.company} · {job.location}
                  </p>
                </div>
              </div>
              <p className="text-[#e8702a] text-sm font-medium whitespace-nowrap sm:pt-1">{job.period}</p>
            </div>
            <ul className="space-y-2.5">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-white/70 text-[15px] leading-relaxed">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8702a]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
