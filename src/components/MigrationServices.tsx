import React, { useState } from 'react';
import { 
  BookOpen, 
  Stamp, 
  CreditCard, 
  Users2, 
  MapPinned, 
  Headphones, 
  SearchCheck, 
  CalendarClock, 
  ArrowRight, 
  Check, 
  Clock, 
  DollarSign, 
  Info, 
  FileText, 
  ShieldCheck,
  X,
  ChevronRight
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../locales/translations';

interface MigrationServicesProps {
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
  onSelectServiceForApplication?: (serviceType: string) => void;
}

interface ServiceDetail {
  id: string;
  icon: any;
  titleKey: string;
  descKey: string;
  badge: string;
  processingTime: string;
  officialTariff: string;
  requirements: string[];
  actionTarget: string;
  actionLabel: string;
}

export const MigrationServices: React.FC<MigrationServicesProps> = ({
  currentLang,
  onNavigate,
  onSelectServiceForApplication
}) => {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const t = translations[currentLang];

  const servicesList: ServiceDetail[] = [
    {
      id: 'passport',
      icon: BookOpen,
      titleKey: 'servicePassportTitle',
      descKey: 'servicePassportDesc',
      badge: 'Biométrique OACI 9303',
      processingTime: '5 à 10 Jours Ouvrables',
      officialTariff: 'Tarif Réglementaire Fixé par Décret',
      requirements: [
        'Acte de naissance ou certificat de nationalité authentique',
        'Carte d’identité nationale ou ancien passeport',
        'Preuve de paiement des droits du Trésor Public',
        'Prise de rendez-vous en ligne pour capture biométrique obligatoire'
      ],
      actionTarget: 'appointments',
      actionLabel: 'Prendre Rendez-vous Passeport'
    },
    {
      id: 'visa',
      icon: Stamp,
      titleKey: 'serviceVisaTitle',
      descKey: 'serviceVisaDesc',
      badge: 'Délivrance 100% En Ligne',
      processingTime: '48h à 72h',
      officialTariff: 'De 50$ (Transit) à 300$ (Affaires)',
      requirements: [
        'Passeport valable au moins 6 mois après la date de retour',
        'Billet d’avion aller-retour confirmé',
        'Lettre d’invitation légalisée ou réservation d’hôtel certifiée',
        'Certificat international de vaccination contre la fièvre jaune'
      ],
      actionTarget: 'apply',
      actionLabel: 'Faire une Demande E-Visa'
    },
    {
      id: 'residence',
      icon: CreditCard,
      titleKey: 'serviceResidenceTitle',
      descKey: 'serviceResidenceDesc',
      badge: 'Séjours & Travail',
      processingTime: '15 à 30 Jours',
      officialTariff: 'Selon la catégorie d’établissement',
      requirements: [
        'Contrat de travail homologué ONEM ou titre de création d’entreprise',
        'Extrait de casier judiciaire du pays d’origine (-3 mois)',
        'Certificat médical d’aptitude physique et mentale',
        'Passeport revêtu du visa d’entrée valide'
      ],
      actionTarget: 'apply',
      actionLabel: 'Déposer Demande de Titre'
    },
    {
      id: 'immigration',
      icon: Users2,
      titleKey: 'serviceImmigrationTitle',
      descKey: 'serviceImmigrationDesc',
      badge: 'Police des Étrangers',
      processingTime: 'Immédiat à 48h',
      officialTariff: 'Selon acte administratif',
      requirements: [
        'Déclaration d’arrivée dans les 8 jours suivant l’entrée',
        'Justificatif d’adresse de résidence temporaire ou permanente',
        'Signalement des changements de statut ou d’employeur',
        'Permis de sortie pour certaines catégories réglementées'
      ],
      actionTarget: 'contacts',
      actionLabel: 'Contacter le Bureau d’Immigration'
    },
    {
      id: 'border-crossing',
      icon: MapPinned,
      titleKey: 'serviceBorderCrossingTitle',
      descKey: 'serviceBorderCrossingDesc',
      badge: 'Contrôle & E-Gates',
      processingTime: 'Instantané aux Portes E-Gates',
      officialTariff: 'Contrôle Réglementaire Gratuit',
      requirements: [
        'Passeport biométrique en cours de validité',
        'QR Code de visa ou autorisation de voyage électronique',
        'Déclaration douanière et sanitaire conforme',
        'Passage individuel aux sas biométriques e-Gates'
      ],
      actionTarget: 'border-posts',
      actionLabel: 'Explorer les Postes Frontières'
    },
    {
      id: 'traveler-assistance',
      icon: Headphones,
      titleKey: 'serviceTravelerAssistTitle',
      descKey: 'serviceTravelerAssistDesc',
      badge: 'Guichet 24/7',
      processingTime: 'Assistance Continue',
      officialTariff: 'Service d’Assistance Gratuit',
      requirements: [
        'Assistance pour perte ou vol de document de voyage',
        'Orientation pour mineurs voyageant seuls',
        'Régularisation en zone sous douane en cas de correspondance manquée',
        'Coordination consulaire d’urgence'
      ],
      actionTarget: 'contacts',
      actionLabel: 'Obtenir de l’Aide Immédiate'
    },
    {
      id: 'status-inquiry',
      icon: SearchCheck,
      titleKey: 'serviceStatusTitle',
      descKey: 'serviceStatusDesc',
      badge: 'Registre Centralisé',
      processingTime: 'Recherche Instantanée',
      officialTariff: 'Gratuit',
      requirements: [
        'Numéro officiel de référence du dossier (ex: DGM-2026-XXXX-CD)',
        'Numéro de passeport rattaché à la demande',
        'Adresse e-mail utilisée lors de la soumission'
      ],
      actionTarget: 'track',
      actionLabel: 'Vérifier Mon Dossier'
    },
    {
      id: 'appointments',
      icon: CalendarClock,
      titleKey: 'serviceAppointmentTitle',
      descKey: 'serviceAppointmentDesc',
      badge: 'Prise de Rendez-vous',
      processingTime: 'Créneaux Disponibles sous 24h',
      officialTariff: 'Gratuit',
      requirements: [
        'Sélection du centre DGM le plus proche de votre résidence',
        'Choix du motif : Biométrie, Retrait, Enquête, Entretien',
        'Impression obligatoire du récépissé de convocation'
      ],
      actionTarget: 'appointments',
      actionLabel: 'Prendre un Rendez-vous'
    }
  ];

  return (
    <section id="services" className="py-16 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>SERVICES PUBLICS D’AUTORITÉ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.servicesTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.servicesSubtitle}
          </p>
        </div>

        {/* 8-Grid Services Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicesList.map((svc) => {
            const Icon = svc.icon;
            const title = t[svc.titleKey as keyof typeof t] || svc.titleKey;
            const desc = t[svc.descKey as keyof typeof t] || svc.descKey;

            return (
              <div
                key={svc.id}
                className="group relative bg-white hover:bg-slate-50/50 border border-slate-200 hover:border-[#002147] rounded-lg p-5 transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md hover:-translate-y-0.5"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-[#002147] group-hover:bg-[#002147] group-hover:text-white transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold font-mono-code px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {svc.badge}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-[#002147] transition">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {desc}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="space-y-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono-code">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {svc.processingTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setSelectedService(svc)}
                      className="flex-1 py-2 px-2.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition flex items-center justify-center gap-1"
                    >
                      <Info className="w-3.5 h-3.5 text-[#002147]" />
                      <span>Détails & Tarifs</span>
                    </button>

                    <button
                      onClick={() => onNavigate(svc.actionTarget)}
                      className="py-2 px-3 rounded bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold transition flex items-center justify-center shadow-sm"
                      title={svc.actionLabel}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-lg p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#002147] flex items-center justify-center text-white">
                  <selectedService.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#002147]">
                    {t[selectedService.titleKey as keyof typeof t] || selectedService.titleKey}
                  </h3>
                  <span className="text-xs text-slate-500 font-mono-code font-bold">Procédure Administrative Officielle</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-1.5 rounded bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t[selectedService.descKey as keyof typeof t] || selectedService.descKey}
            </p>

            {/* Official Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-[11px] text-slate-500 flex items-center gap-1 font-mono-code mb-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#002147]" />
                  <span>Délai d'instruction</span>
                </div>
                <div className="text-xs font-bold text-slate-900">{selectedService.processingTime}</div>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-[11px] text-slate-500 flex items-center gap-1 font-mono-code mb-1 font-semibold">
                  <DollarSign className="w-3.5 h-3.5 text-[#856404]" />
                  <span>Frais Réglementaires</span>
                </div>
                <div className="text-xs font-bold text-[#856404]">{selectedService.officialTariff}</div>
              </div>
            </div>

            {/* Checklist of mandatory prerequisites */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#002147] uppercase tracking-wider font-mono-code flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#002147]" />
                <span>Pièces Justificatives & Conditions</span>
              </div>
              <div className="space-y-1.5">
                {selectedService.requirements.map((req, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="pt-3 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="flex-1 py-2.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition border border-slate-200"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  const target = selectedService.actionTarget;
                  setSelectedService(null);
                  onNavigate(target);
                }}
                className="flex-1 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm"
              >
                <span>{selectedService.actionLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
