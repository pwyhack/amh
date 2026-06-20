const services = [
  {
    number: "01",
    title: "Brand Identity",
    description:
      "Complete visual identity systems for GC firms: logotype, color, typography, and brand standards that position your company as the firm clients trust with their largest projects.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="0" />
        <path d="M3 9h18M9 3v18" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Marketing Collateral",
    description:
      "Capabilities statements, project sheets, brochures, and digital assets that communicate your firm's scope, experience, and quality with the polish that sets you apart.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16v3H4zM4 10h10v2H4zM4 15h12v2H4z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Bid Packages & Proposals",
    description:
      "RFP responses and bid packages designed to win. Clear hierarchy, compelling narrative, and professional presentation that makes your qualifications impossible to overlook.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12h6M9 16h6M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Sales Materials",
    description:
      "Presentation decks, leave-behinds, and client-facing materials built to move conversations forward — from initial outreach through final interview.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 3h20v14H2zM8 21h8M12 17v4" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#f5f2ed] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-baseline justify-between mb-20 border-b border-[#e8e3db] pb-8">
          <h2
            className="text-[#0f0f0e]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
            }}
          >
            Services
          </h2>
          <p className="text-[#2c3540]/60 text-xs tracking-[0.2em] uppercase hidden md:block">
            What we do
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {services.map((service, i) => (
            <div
              key={service.number}
              className={`p-10 border-[#e8e3db] group transition-colors duration-300 hover:bg-[#e8e3db]/50 ${
                i % 2 === 0 ? "border-r" : ""
              } ${i < 2 ? "border-b" : ""}`}
            >
              <div className="flex items-start justify-between mb-8">
                <span className="text-[#c9a96e] text-xs tracking-[0.2em] font-sans">
                  {service.number}
                </span>
                <span className="text-[#2c3540]/40 transition-colors duration-300 group-hover:text-[#c9a96e]">
                  {service.icon}
                </span>
              </div>
              <h3
                className="text-[#0f0f0e] text-2xl mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {service.title}
              </h3>
              <p className="text-[#2c3540]/70 text-sm leading-relaxed font-sans">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
