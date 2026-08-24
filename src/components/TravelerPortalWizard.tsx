import React, { useState } from 'react';
import { 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  HeartPulse, 
  Coins, 
  Plane, 
  RotateCcw, 
  ShieldCheck, 
  Globe2, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../locales/translations';

interface TravelerPortalWizardProps {
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
}

export const TravelerPortalWizard: React.FC<TravelerPortalWizardProps> = ({
  currentLang,
  onNavigate
}) => {
  const t = translations[currentLang];

  const [fromCountry, setFromCountry] = useState('France');
  const [toDestination, setToDestination] = useState("Aéroport International de N'Djili (Kinshasa)");
  const [nationality, setNationality] = useState('Française');
  const [purpose, setPurpose] = useState('Tourisme / Découverte');
  const [passportType, setPassportType] = useState('Passeport Ordinaire');
  const [hasCalculated, setHasCalculated] = useState(false);

  const countriesList = [
    'France', 'Belgique', 'États-Unis', 'Royaume-Uni', 'Canada', 'Chine', 'Afrique du Sud', 
    'Zambie', 'Angola', 'Congo-Brazzaville', 'Rwanda', 'Ouganda', 'Burundi', 'Kenya', 
    'Tanzanie', 'Allemagne', 'Suisse', 'Nigeria', 'Sénégal', 'Côte d’Ivoire', 'Autre pays'
  ];

  const destinationsList = [
    "Aéroport International de N'Djili (Kinshasa)",
    'Aéroport International de Goma (Nord-Kivu)',
    'Aéroport International de Luano (Lubumbashi)',
    'Poste Terrestre de Kasumbalesa (Haut-Katanga)',
    'Poste Terrestre Grande Barrière (Goma / Gisenyi)',
    'Port Fluvial Beach Ngobila (Kinshasa)',
    'Poste Terrestre de Ruzizi (Bukavu)',
    'Port Maritime de Matadi (Kongo-Central)'
  ];

  const nationalitiesList = [
    'Française', 'Belge', 'Américaine', 'Britannique', 'Canadienne', 'Chinoise', 
    'Sud-Africaine', 'Zambienne', 'Angolaise', 'Brazza-Congolaise', 'Rwandaise', 
    'Ougandaise', 'Burundaise', 'Kényane', 'Tanzanienne', 'Allemande', 'Suisse', 
    'Nigériane', 'Sénégalaise', 'Ivoirienne', 'Autre nationalité'
  ];

  const purposesList = [
    'Tourisme / Découverte (Parcs & Culture)',
    'Affaires & Investissements',
    'Mission Officielle / Diplomatique',
    'Transit Aéroportuaire (< 72h)',
    'Études / Stage Académique',
    'Regroupement Familial & Visite Privée',
    'Emploi Salarié / Résidence Temporaire'
  ];

  const passportTypesList = [
    'Passeport Ordinaire',
    'Passeport Diplomatique',
    'Passeport de Service / Officiel',
    'Laissez-Passer des Nations Unies (LP-UN)',
    'Titre de Voyage Régional (CEPGL / SADC)'
  ];

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setHasCalculated(true);
  };

  const handleReset = () => {
    setHasCalculated(false);
  };

  // Official Determination Logic
  const isVisaExempt = passportType.includes('Diplomatique') || passportType.includes('Nations Unies');
  const isRegionalPass = passportType.includes('Régional');
  const isTransit = purpose.includes('Transit');

  return (
    <section id="traveler-portal" className="py-16 bg-slate-50 border-b border-slate-200 relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <Globe2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>GUIDE RÉGLEMENTAIRE DU VOYAGEUR</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.travelerPortalTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.travelerPortalSubtitle}
          </p>
        </div>

        {/* 2-Column Interface: Wizard Form vs Dynamic Official Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form: Step-by-Step Selection */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 shadow-xs">
            <form onSubmit={handleCalculate} className="space-y-4">
              
              {/* Step 1: Origin */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                  1. {t.stepFrom}
                </label>
                <select
                  value={fromCountry}
                  onChange={(e) => setFromCountry(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                >
                  {countriesList.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Step 2: Destination Port */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                  2. {t.stepTo}
                </label>
                <select
                  value={toDestination}
                  onChange={(e) => setToDestination(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                >
                  {destinationsList.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Step 3: Nationality */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                  3. {t.stepNationality}
                </label>
                <select
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                >
                  {nationalitiesList.map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              {/* Step 4: Purpose */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                  4. {t.stepPurpose}
                </label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                >
                  {purposesList.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Step 5: Document Category */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                  5. {t.stepPassportType}
                </label>
                <select
                  value={passportType}
                  onChange={(e) => setPassportType(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                >
                  {passportTypesList.map(pt => (
                    <option key={pt} value={pt}>{pt}</option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.checkRequirementsBtn}</span>
                </button>

                {hasCalculated && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-3 rounded bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 transition cursor-pointer"
                    title="Réinitialiser"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

            </form>
          </div>

          {/* Right Results: Official Directives Panel */}
          <div className="lg:col-span-6">
            {!hasCalculated ? (
              <div className="h-full min-h-[420px] rounded-lg bg-white border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-[#002147]">
                  <Compass className="w-8 h-8 text-[#002147]" />
                </div>
                <div className="max-w-sm space-y-1">
                  <h3 className="text-base font-extrabold text-[#002147]">
                    Calculateur Officiel d'Entrée
                  </h3>
                  <p className="text-xs text-slate-600">
                    Complétez les 5 étapes à gauche pour afficher instantanément les exigences d'e-visa, sanitaires et douanières configurées par l'administration.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-lg bg-white border border-slate-200 p-6 shadow-xs space-y-5 animate-fadeIn">
                
                {/* Result Status Header */}
                <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono-code">
                      STATUT OFFICIEL POUR : {nationality.toUpperCase()}
                    </div>
                    <div className="text-lg font-extrabold text-[#002147] mt-0.5">
                      {isVisaExempt ? 'Exemption / Visa Diplomatique Gratuit' : isTransit ? 'Visa de Transit Requis (72h)' : 'E-Visa Obligatoire Avant Embarquement'}
                    </div>
                  </div>

                  <span className={`text-xs px-2.5 py-1 rounded font-bold uppercase border ${
                    isVisaExempt 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                      : 'bg-amber-50 text-[#856404] border-amber-300'
                  }`}>
                    {isVisaExempt ? 'Exempté' : 'E-Visa Requis'}
                  </span>
                </div>

                {/* Requirements Cards */}
                <div className="space-y-3 text-xs">
                  {/* 1. Document Requirements */}
                  <div className="p-3.5 rounded bg-slate-50 border border-slate-200 space-y-2">
                    <div className="font-bold text-[#002147] flex items-center gap-1.5 text-xs font-mono-code uppercase">
                      <FileText className="w-4 h-4 text-[#002147]" />
                      <span>1. Documents de Voyage Exigés</span>
                    </div>
                    <ul className="space-y-1.5 text-slate-700 text-xs pl-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Passeport valide au moins 6 mois après la date d'arrivée</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Autorisation E-Visa numérique émise par la DGM</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Billet d'avion retour ou de continuation de voyage</span>
                      </li>
                    </ul>
                  </div>

                  {/* 2. Health Protocol */}
                  <div className="p-3.5 rounded bg-slate-50 border border-slate-200 space-y-2">
                    <div className="font-bold text-[#856404] flex items-center gap-1.5 text-xs font-mono-code uppercase">
                      <HeartPulse className="w-4 h-4 text-[#856404]" />
                      <span>2. Protocole Sanitaire International</span>
                    </div>
                    <p className="text-slate-700">
                      <strong>Vaccination Fièvre Jaune :</strong> Carnet international de vaccination jaune obligatoire dès l'âge de 9 mois. Contrôle systématique au débarquement.
                    </p>
                  </div>

                  {/* 3. Customs & Currency */}
                  <div className="p-3.5 rounded bg-slate-50 border border-slate-200 space-y-2">
                    <div className="font-bold text-[#002147] flex items-center gap-1.5 text-xs font-mono-code uppercase">
                      <Coins className="w-4 h-4 text-emerald-600" />
                      <span>3. Douanes & Devises</span>
                    </div>
                    <p className="text-slate-700">
                      Déclaration obligatoire pour tout montant en espèces supérieur ou égal à <strong>10 000 USD</strong> ou équivalent en devises étrangères.
                    </p>
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-2 border-t border-slate-200 flex gap-3">
                  <button
                    onClick={() => onNavigate('apply')}
                    className="flex-1 py-3 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Déposer ma Demande d'E-Visa</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
