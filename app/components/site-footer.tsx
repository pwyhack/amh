export default function SiteFooter() {
  return (
    <footer className="bg-[#0f0f0e] border-t border-[#f5f2ed]/10 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-[#f5f2ed] font-sans text-sm font-medium tracking-[0.2em] uppercase">
              AMH
            </span>
            <p className="text-[#f5f2ed]/30 text-xs font-sans">
              Creative direction & design for the built environment.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-xs font-sans">
            <a
              href="mailto:mae@amhcreative.com"
              className="text-[#f5f2ed]/50 tracking-wide transition-colors duration-200 hover:text-[#c9a96e]"
            >
              mae@amhcreative.com
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-[#f5f2ed]/50 tracking-[0.15em] uppercase transition-colors duration-200 hover:text-[#c9a96e]"
            >
              Instagram
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-[#f5f2ed]/50 tracking-[0.15em] uppercase transition-colors duration-200 hover:text-[#c9a96e]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#f5f2ed]/5 flex flex-col md:flex-row justify-between gap-3">
          <p className="text-[#f5f2ed]/20 text-xs font-sans">
            © {new Date().getFullYear()} Mae Houston. All rights reserved.
          </p>
          <p className="text-[#f5f2ed]/20 text-xs font-sans">
            Houston, TX
          </p>
        </div>
      </div>
    </footer>
  );
}
