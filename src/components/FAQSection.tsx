import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  PhoneCall, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { FAQItem, Language } from '../types';
import { translations } from '../locales/translations';

interface FAQSectionProps {
  faqs: FAQItem[];
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faqs, currentLang, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<string[]>([faqs[0]?.id || 'faq-1']);

  const t = translations[currentLang];

  const categories = ['All', 'Visas & E-Visa', 'Titres de Séjour', 'Passeports Biométriques', 'Frontières & Douanes', 'Paiements'];

  const toggleAccordion = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const getQuestion = (faq: FAQItem) => {
    return (currentLang === 'en' ? faq.questionEn : faq.questionFr) || faq.questionFr || '';
  };

  const getAnswer = (faq: FAQItem) => {
    return (currentLang === 'en' ? faq.answerEn : faq.answerFr) || faq.answerFr || '';
  };

  const filteredFaqs = faqs.filter(item => {
    const q = getQuestion(item);
    const a = getAnswer(item);
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery = 
      q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section id="faq" className="py-16 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>ASSISTANCE ADMINISTRATIVE & RÉGLEMENTAIRE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.faqTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.faqSubtitle}
          </p>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="max-w-4xl mx-auto space-y-4 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Posez votre question ou tapez un mot-clé (ex: délai visa, passeport, enfants, devise)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147] shadow-xs"
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-3.5 py-1.5 rounded text-xs font-bold transition cursor-pointer ${
                  selectedCategory === c
                    ? 'bg-[#002147] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-50 border border-slate-300'
                }`}
              >
                {c === 'All' ? 'Toutes les Thématiques' : c}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-4xl mx-auto space-y-3">
          {filteredFaqs.map(faq => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className="rounded-lg bg-white border border-slate-200 overflow-hidden transition shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-blue-50 text-[#002147] border border-blue-200 shrink-0">
                      {faq.category}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#002147] leading-snug">
                      {getQuestion(faq)}
                    </span>
                  </div>

                  <div className={`p-1.5 rounded bg-slate-50 border border-slate-200 text-slate-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-[#002147] border-[#002147]' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3 animate-fadeIn">
                    <p>{getAnswer(faq)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still need help callout */}
        <div className="max-w-4xl mx-auto mt-10 p-6 rounded-lg bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3 text-left">
            <div className="p-3 rounded bg-blue-50 border border-blue-200 text-[#002147]">
              <PhoneCall className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#002147]">Vous n'avez pas trouvé réponse à votre situation ?</h4>
              <p className="text-xs text-slate-600">Le Centre d'Assistance Téléphonique DGM et les délégations provinciales vous accompagnent 24h/24.</p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="px-4 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shrink-0 transition shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <span>Contacter un Officier DGM</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          </button>
        </div>

      </div>
    </section>
  );
};
