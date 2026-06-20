export default function CtaSection() {
  return (
    <section id="contact" className="bg-[#c9a96e] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-4xl">
          <p className="text-[#0f0f0e]/60 text-xs tracking-[0.3em] uppercase mb-8 font-sans">
            Let&apos;s work together
          </p>
          <h2
            className="text-[#0f0f0e] mb-10"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              lineHeight: "1.05",
            }}
          >
            Let&apos;s win your
            <br />
            next bid.
          </h2>
          <p className="text-[#0f0f0e]/70 text-lg leading-relaxed max-w-lg mb-14 font-sans font-light">
            Whether you need a complete rebrand or a single proposal that has
            to land, reach out and we&apos;ll talk through what the project
            requires.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <a
              href="mailto:mae@amhcreative.com"
              className="inline-flex items-center gap-3 bg-[#0f0f0e] text-[#f5f2ed] text-xs tracking-[0.2em] uppercase font-medium px-10 py-4 transition-all duration-200 hover:bg-[#2c3540]"
            >
              mae@amhcreative.com
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M9 1L13 5M13 5L9 9M13 5H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="text-[#0f0f0e]/50 text-xs font-sans self-center">
              Response within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
