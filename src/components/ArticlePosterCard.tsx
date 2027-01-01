import { Layers } from 'lucide-react'
import type { Article } from '../data/articles'

interface ArticlePosterCardProps {
  article: Article
  aspectClass?: string
}

export function ArticlePosterCard({
  article,
  aspectClass = 'aspect-[4/5]',
}: ArticlePosterCardProps) {
  const isDarkTheme = article.posterTheme === 'emerald' || article.posterTheme === 'botanical'
  const slideCount = article.images?.length ?? 1

  if (article.isPosterImage) {
    return (
      <div className={`relative ${aspectClass} overflow-hidden bg-emerald-deep/5 group`}>
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
        />
        {slideCount > 1 && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-deep/85 backdrop-blur-sm border border-gold/40 text-cream font-body text-[11px] font-semibold shadow-sm">
            <Layers className="w-3.5 h-3.5 text-gold" />
            1/{slideCount}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className={`relative ${aspectClass} overflow-hidden bg-emerald-deep/5 group`}>
      <img
        src={article.image}
        alt={article.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />

      {/* Editorial overlay matching deep navy & gold branding */}
      <div
        className={`absolute inset-0 ${
          isDarkTheme
            ? 'bg-gradient-to-t from-[#061426]/95 via-[#0b223d]/65 to-[#061426]/45'
            : 'bg-gradient-to-t from-[#061426]/95 via-[#0b223d]/40 to-transparent'
        }`}
      />

      {/* Top Tag Badge */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-deep/90 border border-gold/40 text-cream font-body text-[10px] font-semibold uppercase tracking-[0.16em]">
          {article.posterTag}
        </span>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-cream/90 text-emerald-deep font-body text-[10px] font-semibold">
          REVIVE #3
        </span>
      </div>

      {/* Bottom Editorial Title Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-left">
        <p className="font-body text-[11px] uppercase tracking-[0.2em] text-gold mb-1.5 font-semibold">
          {article.category}
        </p>
        <p className="font-display text-lg md:text-xl text-cream font-bold leading-snug drop-shadow-sm line-clamp-3">
          {article.title}
        </p>
        <div className="mt-3 flex items-center gap-2 text-cream/70 font-body text-[11px]">
          <span>Bertahan · Berbenah · Bertumbuh</span>
          <span className="text-gold">✦</span>
          <span>30 Jan 2027</span>
        </div>
      </div>
    </div>
  )
}

