const projects = [
  {
    client: "Meridian Construction",
    type: "Brand Identity",
    year: "2024",
    bg: "#2c3540",
    accent: "#c9a96e",
  },
  {
    client: "Gulf Coast GC",
    type: "Bid Package",
    year: "2024",
    bg: "#4a3728",
    accent: "#e8e3db",
  },
  {
    client: "Ironworks Group",
    type: "Marketing Collateral",
    year: "2023",
    bg: "#1a2230",
    accent: "#c9a96e",
  },
  {
    client: "Horizon Builders",
    type: "Sales Deck",
    year: "2023",
    bg: "#3d3530",
    accent: "#f5f2ed",
  },
  {
    client: "Crestline Civil",
    type: "Brand Identity & Collateral",
    year: "2023",
    bg: "#252d25",
    accent: "#c9a96e",
  },
  {
    client: "Keystone Structures",
    type: "RFP Response Design",
    year: "2022",
    bg: "#2a2a2a",
    accent: "#e8e3db",
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="bg-[#0f0f0e] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-baseline justify-between mb-16 border-b border-[#f5f2ed]/10 pb-8">
          <div>
            <p className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase mb-3 font-sans">
              Selected Work
            </p>
            <h2
              className="text-[#f5f2ed]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
              }}
            >
              Projects
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={`${project.client}-${project.type}`}
              className="group relative aspect-[4/3] overflow-hidden cursor-pointer"
              style={{ backgroundColor: project.bg }}
            >
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `linear-gradient(45deg, ${project.accent} 25%, transparent 25%, transparent 75%, ${project.accent} 75%)`,
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs tracking-[0.15em] uppercase mb-1 font-sans" style={{ color: project.accent }}>
                  {project.type} — {project.year}
                </p>
                <p className="text-[#f5f2ed] font-sans font-medium">
                  {project.client}
                </p>
              </div>
              <div className="absolute top-6 right-6">
                <div className="w-8 h-px" style={{ backgroundColor: project.accent, opacity: 0.4 }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#f5f2ed]/30 text-sm font-sans tracking-wide">
            More work coming soon. Full case studies available upon request.
          </p>
        </div>
      </div>
    </section>
  );
}
