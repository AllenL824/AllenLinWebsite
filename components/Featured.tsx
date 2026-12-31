import { ExternalLink } from "lucide-react"

export default function Featured() {
  return (
    <a
      href="https://media.statler.wvu.edu/news/2026/10/20/wvu-undergraduate-researcher-fighting-ai-biases-and-blindspots"
      target="_blank"
      rel="noopener noreferrer"
      className="group block mt-16 bg-slate-800 rounded-lg p-6 border border-slate-700 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-200"
    >
      <p className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-3">Featured</p>
      <h3 className="text-slate-100 font-semibold text-lg mb-1">
        WVU undergraduate researcher fighting AI biases and blindspots
      </h3>
      <p className="text-slate-400 text-sm mb-3">Statler College Media Hub · October 20, 2026</p>
      <p className="text-slate-400 mb-4">
        A profile of my research on making AI more reliable, and what drew me to it.
      </p>
      <span className="inline-flex items-center gap-2 text-cyan-400 text-sm group-hover:text-cyan-300 transition-colors">
        Read the article
        <ExternalLink size={16} aria-hidden="true" />
      </span>
    </a>
  )
}
