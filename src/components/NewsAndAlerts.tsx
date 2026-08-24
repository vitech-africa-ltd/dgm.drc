import React, { useState } from 'react';
import { 
  Newspaper, 
  Calendar, 
  Tag, 
  ArrowRight, 
  Search, 
  X, 
  Printer, 
  Share2, 
  FileText, 
  ShieldAlert, 
  ExternalLink 
} from 'lucide-react';
import { NewsArticle, Language } from '../types';
import { translations } from '../locales/translations';

interface NewsAndAlertsProps {
  news: NewsArticle[];
  currentLang: Language;
}

export const NewsAndAlerts: React.FC<NewsAndAlertsProps> = ({ news, currentLang }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const t = translations[currentLang];

  const categories = ['All', 'Directives Officielles', 'Communiqués Frontaliers', 'Technologie & E-Gates', 'Coopération'];

  const getArticleTitle = (item: NewsArticle) => {
    return (currentLang === 'en' ? item.titleEn : item.titleFr) || item.titleFr || '';
  };

  const getArticleSummary = (item: NewsArticle) => {
    return (currentLang === 'en' ? item.summaryEn : item.summaryFr) || item.summaryFr || '';
  };

  const getArticleContent = (item: NewsArticle) => {
    return (currentLang === 'en' ? item.contentEn : item.contentFr) || item.contentFr || '';
  };

  const filteredNews = news.filter(item => {
    const title = getArticleTitle(item);
    const summary = getArticleSummary(item);
    const ref = item.officialDecreeRef || '';
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      summary.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      ref.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="news" className="py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <Newspaper className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>COMMUNICATIONS DU GOUVERNEMENT</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.newsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.newsSubtitle}
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-50 p-3 rounded-lg border border-slate-200">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#002147] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-300'
                }`}
              >
                {cat === 'All' ? 'Tous les Communiqués' : cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher une directive..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
            />
          </div>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredNews.map(item => {
            const title = getArticleTitle(item);
            const summary = getArticleSummary(item);
            const ref = item.officialDecreeRef || '';

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 hover:border-[#002147] rounded-lg p-6 shadow-xs flex flex-col justify-between transition group text-left"
              >
                <div className="space-y-3">
                  {/* Meta Header */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono-code">
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-[#002147] font-bold border border-blue-200">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{item.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-[#002147] group-hover:text-[#003366] transition leading-snug">
                    {title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {summary}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono-code truncate max-w-[150px]">
                    {ref ? `Réf: ${ref}` : 'Communication Officielle'}
                  </span>

                  <button
                    onClick={() => setActiveArticle(item)}
                    className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1 transition cursor-pointer"
                  >
                    <span>Lire l'intégralité</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white border border-slate-300 rounded-lg p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-left">
            
            {/* Modal Top Bar */}
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono-code">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-[#002147] font-bold border border-blue-200">
                    {activeArticle.category}
                  </span>
                  <span className="text-slate-500">• {activeArticle.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#002147]">
                  {getArticleTitle(activeArticle)}
                </h3>
              </div>

              <button
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Decree Reference Box */}
            {activeArticle.officialDecreeRef && (
              <div className="p-3 rounded bg-slate-50 border border-slate-200 text-xs font-mono-code text-slate-700 flex items-center justify-between">
                <span className="font-semibold">Référence Officielle du Décret :</span>
                <span className="text-[#856404] font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">{activeArticle.officialDecreeRef}</span>
              </div>
            )}

            {/* Content Body */}
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-4">
              <p>{getArticleContent(activeArticle)}</p>
            </div>

            {/* Official Stamp & Bottom Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <div className="text-[10px] text-slate-500 font-mono-code">
                Direction Générale de Migration — Cabinet du Directeur Général
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold flex items-center gap-1.5 border border-slate-300 shadow-xs cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#002147]" />
                  <span>Imprimer</span>
                </button>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-1.5 rounded bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
