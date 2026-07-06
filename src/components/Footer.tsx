import { contact } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 sm:px-8 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/50 text-sm">
          © {new Date().getFullYear()} Manan Gandhi
        </p>
        <div className="flex items-center gap-6 text-sm">
          {/* py-3/-my-3 grows the tap target to 44px without moving the layout. */}
          <a
            href={`mailto:${contact.email}`}
            className="py-3 -my-3 text-white/60 hover:text-white transition-colors"
          >
            Email
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 -my-3 text-white/60 hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 -my-3 text-white/60 hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
