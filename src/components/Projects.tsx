import { Bike, LineChart } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';

const projectIcons = [Bike, LineChart];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading kicker="Projects" title="Selected" titleAccent="work" />
      <div className="grid lg:grid-cols-2 gap-8">
        {projects.map((project, index) => {
          const Icon = projectIcons[index % projectIcons.length];
          return (
            <article
              key={project.title}
              className="group relative glass glass-hover rounded-3xl p-7 sm:p-10 overflow-hidden"
            >
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#e8702a]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />
              <div className="flex items-center gap-4 mb-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8702a]/15 text-[#e8702a]">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="text-white text-xl sm:text-2xl font-semibold">{project.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-white/70 text-[15px] leading-relaxed mb-6">{project.description}</p>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8702a]" aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
