import { Mail, Linkedin, Github } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { contact } from '../data/portfolio';

const links = [
  {
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: Mail,
    ariaLabel: 'Send me an email',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/manan-gandhi0',
    href: contact.linkedin,
    icon: Linkedin,
    ariaLabel: 'Visit my LinkedIn profile',
  },
  {
    label: 'GitHub',
    value: 'github.com/manangandhi03146',
    href: contact.github,
    icon: Github,
    ariaLabel: 'Visit my GitHub profile',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading kicker="Contact" title="Let's" titleAccent="connect" />
      <p className="text-white/70 text-lg leading-relaxed max-w-2xl mb-12">
        I'm open to internships, collaborations, and conversations about software engineering, AI
        automation, and data work. The fastest way to reach me is email.
      </p>
      <div className="grid sm:grid-cols-3 gap-5">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={link.ariaLabel}
            className="group glass glass-hover rounded-3xl p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a] mb-4 transition-transform group-hover:scale-110">
              <link.icon size={20} aria-hidden="true" />
            </div>
            <p className="text-white font-semibold">{link.label}</p>
            <p className="text-white/60 text-sm mt-1 break-all">{link.value}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
