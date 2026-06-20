export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-end pb-24 pt-40 bg-[#0f0f0e] overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #f5f2ed 1px, transparent 1px),
            linear-gradient(to bottom, #f5f2ed 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute top-0 right-0 w-px h-full bg-[#c9a96e] opacity-30" />
      <div className="absolute top-0 right-24 w-px h-1/2 bg-[#c9a96e] opacity-15" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-5xl">
          <p className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase mb-8 font-sans">
            Creative Direction & Design — Houston, TX
          </p>
          <h1
            className="text-[#f5f2ed] leading-[1.05] mb-10"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3rem, 8vw, 7rem)",
            }}
          >
            Design that wins
            <br />
            <span className="text-[#c9a96e] italic">the bid.</span>
          </h1>
          <p className="text-[#e8e3db]/70 text-lg md:text-xl leading-relaxed max-w-xl mb-14 font-sans font-light">
            Brand identity, marketing materials, and proposal design built
            specifically for general contractors and construction firms.
          </p>
          <div className="flex items-center gap-8">
            <a
              href="#work"
              className="inline-flex items-center gap-3 bg-[#c9a96e] text-[#0f0f0e] text-xs tracking-[0.2em] uppercase font-medium px-8 py-4 transition-all duration-200 hover:bg-[#f5f2ed]"
            >
              View Work
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M9 1L13 5M13 5L9 9M13 5H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#contact"
              className="text-[#e8e3db]/60 text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-200 hover:text-[#c9a96e]"
            >
              Start a project
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 right-6 md:right-12 flex items-end pb-24 gap-6">
          <div className="w-px h-16 bg-[#c9a96e] opacity-40" />
          <p
            className="text-[#e8e3db]/30 text-[10px] tracking-[0.25em] uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            Parsons School of Design
          </p>
        </div>
      </div>
    </section>
  );
}
