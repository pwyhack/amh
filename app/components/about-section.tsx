export default function AboutSection() {
  return (
    <section id="about" className="bg-[#2c3540] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <p className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase mb-8 font-sans">
              About
            </p>
            <h2
              className="text-[#f5f2ed] mb-8"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: "1.1",
              }}
            >
              Design trained.
              <br />
              <span className="italic text-[#c9a96e]">
                Construction-fluent.
              </span>
            </h2>
            <div className="space-y-5 text-[#e8e3db]/75 text-base leading-relaxed font-sans font-light">
              <p>
                Mae Houston is a creative director with a Parsons School of
                Design education and a decade of focused work in the
                construction industry. She understands the business of building
                — the competitive pressures, the procurement processes, the
                relationships that turn proposals into contracts.
              </p>
              <p>
                That combination is rare. Most designers don't speak GC.
                Mae does. She brings editorial rigor to every project: tight
                typography, strong grid systems, and copy that earns its place
                on the page.
              </p>
              <p>
                Based in Houston — where the projects are large and the
                competition is real.
              </p>
            </div>
            <div className="mt-12 flex gap-12 border-t border-[#f5f2ed]/10 pt-10">
              <div>
                <p
                  className="text-[#c9a96e] text-3xl mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  10+
                </p>
                <p className="text-[#e8e3db]/50 text-xs tracking-[0.15em] uppercase font-sans">
                  Years in construction
                </p>
              </div>
              <div>
                <p
                  className="text-[#c9a96e] text-3xl mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  80+
                </p>
                <p className="text-[#e8e3db]/50 text-xs tracking-[0.15em] uppercase font-sans">
                  Projects delivered
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] bg-[#0f0f0e] relative overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-4 grid-rows-5 gap-px opacity-10">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="bg-[#f5f2ed]" />
                ))}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#c9a96e]/10 to-transparent" />
              <div className="absolute top-8 left-8 right-8 bottom-8 border border-[#c9a96e]/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p
                  className="text-[#f5f2ed]/10 text-[7rem] leading-none select-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  AMH
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#c9a96e]" />
          </div>
        </div>
      </div>
    </section>
  );
}
