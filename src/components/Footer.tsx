import { personal } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-10">
      <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-white/15 text-xs">&copy; 2024 {personal.name}</span>
        <div className="flex items-center gap-6">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/15 hover:text-white/50 transition-colors text-sm">
            <i className="fab fa-linkedin" />
          </a>
          <a href={`mailto:${personal.email}`} className="text-white/15 hover:text-white/50 transition-colors text-sm">
            <i className="fas fa-envelope" />
          </a>
        </div>
      </div>
    </footer>
  );
}
