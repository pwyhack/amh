const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start with your firm's positioning — what you build, who you build for, and what makes your team the right choice. This clarity drives everything that follows.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Concepts rooted in your brand, refined until they're right. You'll see the thinking behind every decision, not just the execution.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "Structured feedback rounds with clear turnaround times. No scope creep, no moving targets. We tighten until the work is ready to carry your name.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Production-ready files, organized for your team to use. Print specs, digital formats, editable templates — whatever you need to put the work to work.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-[#f5f2ed] py-28 md:py-40 border-t border-[#e8e3db]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <p className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase mb-4 font-sans">
            Process
          </p>
          <h2
            className="text-[#0f0f0e] max-w-sm"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: "1.1",
            }}
          >
            How we work
          </h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-7 left-0 right-0 h-px bg-[#e8e3db]" style={{ left: "2rem", right: "2rem" }} />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative pt-0 md:pt-14 pb-12 md:pb-0 border-b md:border-b-0 border-[#e8e3db] last:border-b-0">
                <div className="flex md:flex-col gap-6 md:gap-0">
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 border border-[#0f0f0e] bg-[#f5f2ed] flex items-center justify-center relative z-10 md:mb-8">
                      <span
                        className="text-[#0f0f0e] text-sm"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {step.number}
                      </span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className="md:hidden absolute top-7 left-14 w-6 h-px bg-[#c9a96e] opacity-40" />
                    )}
                  </div>
                  <div className="flex flex-col justify-center md:block pt-2 md:pt-0">
                    <h3
                      className="text-[#0f0f0e] text-xl mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#2c3540]/65 text-sm leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
