import { Code2, Wrench, Network } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/portfolio';

const groupIcons = [Code2, Wrench, Network];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading kicker="Skills" title="What I work" titleAccent="with" />
      <div className="grid md:grid-cols-3 gap-6">
        {skillGroups.map((group, index) => {
          const Icon = groupIcons[index % groupIcons.length];
          return (
            <div
              key={group.title}
              className="glass rounded-3xl p-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-white text-lg font-semibold">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
