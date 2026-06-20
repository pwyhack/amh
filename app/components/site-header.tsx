export default function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f5f2ed]/95 backdrop-blur-sm border-b border-[#e8e3db]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-[#0f0f0e] font-sans text-sm font-medium tracking-[0.2em] uppercase"
        >
          AMH
        </a>
        <nav className="hidden md:flex items-center gap-10">
          {["Work", "Services", "About", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[#2c3540] text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-200 hover:text-[#c9a96e]"
            >
              {link}
            </a>
          ))}
        </nav>
        <button className="md:hidden flex flex-col gap-1.5 p-1" aria-label="Menu">
          <span className="block w-5 h-px bg-[#0f0f0e]" />
          <span className="block w-5 h-px bg-[#0f0f0e]" />
        </button>
      </div>
    </header>
  );
}
