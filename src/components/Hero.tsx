import RevealLayer from './RevealLayer';
import { hero } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden h-screen bg-black" style={{ height: '100dvh' }}>
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat hero-zoom z-10"
        style={{ backgroundImage: `url(${hero.baseImage})` }}
      />

      <RevealLayer image={hero.revealImage} />

      <div className="absolute top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
        <h1 className="text-white leading-[0.95]">
          <span
            className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
            style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
          >
            {hero.nameLine}
          </span>
          <span
            className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
            style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
          >
            {hero.roleLine}
          </span>
        </h1>
      </div>

      <p
        className="hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[280px] hero-anim hero-fade z-50 text-white/80 text-sm leading-relaxed"
        style={{ animationDelay: '0.7s' }}
      >
        {hero.bottomLeftText}
      </p>

      <div
        className="absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[300px] flex flex-col items-start gap-4 sm:gap-5 hero-anim hero-fade z-50 glass-dark rounded-3xl p-6"
        style={{ animationDelay: '0.85s' }}
      >
        <p className="text-white/80 text-sm leading-relaxed">{hero.bottomRightText}</p>
        <a
          href="#projects"
          aria-label="View my projects"
          className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30"
        >
          {hero.ctaLabel}
        </a>
      </div>
    </section>
  );
}
