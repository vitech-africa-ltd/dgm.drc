import React, { useState } from 'react';
import { 
  FilePlus, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  UploadCloud, 
  FileText, 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  Printer, 
  QrCode, 
  AlertCircle, 
  Lock, 
  Download, 
  Eye, 
  Sparkles,
  Calendar,
  DollarSign
} from 'lucide-react';
import { OfficialQRCode } from './OfficialQRCode';
import { ApplicationRecord, Language, ServiceType } from '../types';
import { translations } from '../locales/translations';

interface OnlineApplicationWizardProps {
  currentLang: Language;
  onApplicationSubmitted: (newApp: ApplicationRecord) => void;
  onNavigate: (sectionId: string) => void;
}

export const OnlineApplicationWizard: React.FC<OnlineApplicationWizardProps> = ({
  currentLang,
  onApplicationSubmitted,
  onNavigate
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ApplicationRecord | null>(null);

  const t = translations[currentLang];

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal
    firstName: '',
    lastName: '',
    dateOfBirth: '1990-05-15',
    gender: 'Masculin',
    nationality: 'Française',
    passportNumber: '',
    passportExpiry: '2030-10-20',
    email: '',
    phone: '',
    
    // Step 2: Travel
    serviceType: 'evisa_tourist' as ServiceType,
    entryPort: "Aéroport International de N'Djili (FIH)",
    arrivalDate: '2026-09-10',
    durationDays: '30',
    accommodationAddress: 'Hôtel Memling, Boulevard du 30 Juin, Kinshasa Gombe',
    purposeDetails: 'Tourisme et visite culturelle',

    // Step 3: Uploaded Files (simulated)
    passportPhotoUploaded: true,
    photoUploaded: true,
    invitationUploaded: true,
    flightTicketUploaded: true,

    // Step 4: Security Declaration
    criminalRecord: 'Non',
    pastRefusal: 'Non',
    healthCompliance: true,
    swornAgreement: true,

    // Step 5: Payment
    paymentMethod: 'Mobile Money' as 'Mobile Money' | 'Credit Card' | 'Treasury Transfer',
    mobileOperator: 'M-Pesa (Vodacom)',
    mobileNumber: '',
    cardHolder: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const getServiceFee = (service: ServiceType): number => {
    switch (service) {
      case 'evisa_tourist': return 100;
      case 'evisa_business': return 300;
      case 'evisa_transit': return 50;
      case 'residence_temporary': return 850;
      case 'residence_permanent': return 1200;
      case 'passport_biometric': return 185;
      default: return 100;
    }
  };

  const getServiceName = (service: ServiceType): string => {
    switch (service) {
      case 'evisa_tourist': return 'E-Visa Tourisme 30 Jours Simple Entrée';
      case 'evisa_business': return 'E-Visa Affaires 90 Jours Entrées Multiples';
      case 'evisa_transit': return 'Visa de Transit Aéroportuaire 72h';
      case 'residence_temporary': return 'Titre de Séjour Temporaire (1 An)';
      case 'residence_permanent': return 'Titre de Séjour Établissement Permanent';
      case 'passport_biometric': return 'Passeport Biométrique Ordinaire';
      default: return 'Demande Migratoire Officielle';
    }
  };

  const totalFee = getServiceFee(formData.serviceType);

  const steps = [
    { num: 1, label: t.step1 },
    { num: 2, label: t.step2 },
    { num: 3, label: t.step3 },
    { num: 4, label: t.step4 },
    { num: 5, label: t.step5 },
    { num: 6, label: t.step6 },
    { num: 7, label: t.step7 }
  ];

  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.passportNumber || !formData.email) {
        alert('Veuillez renseigner les champs obligatoires (Nom, Prénom, Passeport, Email).');
        return;
      }
    }
    setCurrentStep(prev => Math.min(prev + 1, 7));
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);

    setTimeout(() => {
      const generatedRef = `DGM-2026-${Math.floor(1000 + Math.random() * 9000)}-CD`;
      const newRecord: ApplicationRecord = {
        id: `app-${Date.now()}`,
        referenceNumber: generatedRef,
        applicantName: `${formData.firstName} ${formData.lastName.toUpperCase()}`,
        nationality: formData.nationality,
        passportNumber: formData.passportNumber.toUpperCase(),
        serviceType: formData.serviceType,
        serviceName: getServiceName(formData.serviceType),
        status: 'Submitted',
        submissionDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().replace('T', ' ').slice(0, 16),
        entryPort: formData.entryPort,
        amountPaid: totalFee,
        currency: 'USD',
        paymentMethod: formData.paymentMethod,
        paymentStatus: 'Paid',
        assignedOfficer: 'Guichet Central de Réception DGM',
        notes: ['Demande déposée en ligne avec succès', 'Paiement des droits du Trésor validé'],
        validUntil: '2026-11-30'
      };

      setSubmittedRecord(newRecord);
      onApplicationSubmitted(newRecord);
      setIsProcessingPayment(false);
      setCurrentStep(7);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="apply" className="py-16 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <FilePlus className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>GUICHET NUMÉRIQUE OFFICIEL</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.onlineAppTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.onlineAppSubtitle}
          </p>
        </div>

        {/* 7-Step Progress Stepper Bar */}
        <div className="max-w-4xl mx-auto mb-10 overflow-x-auto pb-2">
          <div className="flex items-center justify-between min-w-[620px] px-2">
            {steps.map((s, idx) => {
              const isPassed = currentStep > s.num;
              const isCurrent = currentStep === s.num;

              return (
                <React.Fragment key={s.num}>
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isPassed
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : isCurrent
                          ? 'bg-[#002147] text-white ring-4 ring-blue-100 font-bold'
                          : 'bg-white border border-slate-300 text-slate-500'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                    </div>
                    <span className={`text-[10px] mt-1.5 font-mono-code whitespace-nowrap ${
                      isCurrent ? 'text-[#002147] font-bold' : isPassed ? 'text-slate-700' : 'text-slate-400'
                    }`}>
                      Étape {s.num}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 transition-colors ${
                      currentStep > s.num ? 'bg-emerald-600' : 'bg-slate-300'
                    }`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Wizard Form Container */}
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs text-left">
          
          {/* STEP 1: PERSONAL INFORMATION */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-base font-extrabold text-[#002147]">
                  01 — Données Personnelles du Demandeur
                </h3>
                <p className="text-xs text-slate-600">
                  Renseignez exactement les informations telles qu'inscrites sur votre passeport international.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Prénom(s) *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Jean-Marc"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Nom de Famille *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: TSHISEKEDI"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147] uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Date de Naissance *</label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Genre *</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    <option value="Masculin">Masculin (M)</option>
                    <option value="Féminin">Féminin (F)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Nationalité Actuelle *</label>
                  <input
                    type="text"
                    placeholder="ex: Française, Américaine, Congolaise..."
                    value={formData.nationality}
                    onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Numéro de Passeport *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: 24FA99182"
                    value={formData.passportNumber}
                    onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 uppercase font-mono-code placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Adresse Email de Notification *</label>
                  <input
                    type="email"
                    required
                    placeholder="ex: demandeur@domaine.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Numéro Téléphone / WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="ex: +33 6 12 34 56 78"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: TRAVEL DETAILS */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-base font-extrabold text-[#002147]">
                  02 — Détails du Séjour & Point d'Entrée
                </h3>
                <p className="text-xs text-slate-600">
                  Précisez le type de document sollicité et l'itinéraire prévu en République Démocratique du Congo.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Type de Service Sollicité *</label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value as ServiceType })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    <option value="evisa_tourist">E-Visa Tourisme (30 Jours) — 100 USD</option>
                    <option value="evisa_business">E-Visa Affaires Multiples (90 Jours) — 300 USD</option>
                    <option value="evisa_transit">Visa de Transit (72h) — 50 USD</option>
                    <option value="residence_temporary">Titre de Séjour Temporaire 1 An — 850 USD</option>
                    <option value="passport_biometric">Passeport Biométrique Ordinaire — 185 USD</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Poste Frontière d'Entrée Prévu *</label>
                    <select
                      value={formData.entryPort}
                      onChange={(e) => setFormData({ ...formData, entryPort: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                    >
                      <option value="Aéroport International de N'Djili (FIH)">Aéroport International de N'Djili (FIH - Kinshasa)</option>
                      <option value="Aéroport International de Goma (GOM)">Aéroport International de Goma (GOM - Nord-Kivu)</option>
                      <option value="Aéroport International de Luano (FBM)">Aéroport International de Luano (FBM - Lubumbashi)</option>
                      <option value="Poste Terrestre de Kasumbalesa">Poste Terrestre de Kasumbalesa (Haut-Katanga)</option>
                      <option value="Port Fluvial Beach Ngobila">Port Fluvial Beach Ngobila (Kinshasa)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Date d'Arrivée Estimée *</label>
                    <input
                      type="date"
                      value={formData.arrivalDate}
                      onChange={(e) => setFormData({ ...formData, arrivalDate: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Adresse Complète de Résidence en RDC *</label>
                  <input
                    type="text"
                    value={formData.accommodationAddress}
                    onChange={(e) => setFormData({ ...formData, accommodationAddress: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                    placeholder="Hôtel, quartier, avenue, numéro, ville..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: DOCUMENT UPLOADS */}
          {currentStep === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-base font-extrabold text-[#002147]">
                  03 — Téléversement des Pièces Justificatives
                </h3>
                <p className="text-xs text-slate-600">
                  Téléversez des fichiers au format PDF ou JPEG nets (Max 5 Mo / fichier).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* File 1: Passport Scan */}
                <div className="p-4 rounded bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Page Bio du Passeport *</span>
                    <span className="text-[10px] text-emerald-700 font-mono-code flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Téléversé
                    </span>
                  </div>
                  <div className="p-3 border border-dashed border-slate-300 rounded text-center text-xs text-slate-600 hover:border-[#002147] bg-white cursor-pointer">
                    <UploadCloud className="w-5 h-5 mx-auto mb-1 text-[#002147]" />
                    <span>passeport_scan_bio.pdf (1.2 Mo)</span>
                  </div>
                </div>

                {/* File 2: ID Photo */}
                <div className="p-4 rounded bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Photo d'Identité Fond Blanc *</span>
                    <span className="text-[10px] text-emerald-700 font-mono-code flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Téléversé
                    </span>
                  </div>
                  <div className="p-3 border border-dashed border-slate-300 rounded text-center text-xs text-slate-600 hover:border-[#002147] bg-white cursor-pointer">
                    <UploadCloud className="w-5 h-5 mx-auto mb-1 text-[#002147]" />
                    <span>photo_identite_icao.jpg (420 Ko)</span>
                  </div>
                </div>

                {/* File 3: Invitation/Hotel */}
                <div className="p-4 rounded bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Lettre d'Invitation / Réservation Hôtel *</span>
                    <span className="text-[10px] text-emerald-700 font-mono-code flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Téléversé
                    </span>
                  </div>
                  <div className="p-3 border border-dashed border-slate-300 rounded text-center text-xs text-slate-600 hover:border-[#002147] bg-white cursor-pointer">
                    <UploadCloud className="w-5 h-5 mx-auto mb-1 text-[#002147]" />
                    <span>reservation_hotel_memling.pdf (850 Ko)</span>
                  </div>
                </div>

                {/* File 4: Yellow Fever */}
                <div className="p-4 rounded bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Certificat Fièvre Jaune *</span>
                    <span className="text-[10px] text-emerald-700 font-mono-code flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Téléversé
                    </span>
                  </div>
                  <div className="p-3 border border-dashed border-slate-300 rounded text-center text-xs text-slate-600 hover:border-[#002147] bg-white cursor-pointer">
                    <UploadCloud className="w-5 h-5 mx-auto mb-1 text-[#002147]" />
                    <span>carnet_vaccination_oms.pdf (620 Ko)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: SECURITY DECLARATION */}
          {currentStep === 4 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-base font-extrabold text-[#002147]">
                  04 — Déclarations Réglementaires & Sécuritaires
                </h3>
                <p className="text-xs text-slate-600">
                  Déclaration sur l'honneur obligatoire soumise à vérification judiciaire.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded bg-slate-50 border border-slate-200 flex items-start justify-between gap-4">
                  <span className="text-slate-800">
                    Avez-vous déjà fait l'objet d'une condamnation pénale ou d'un mandat d'arrêt international ?
                  </span>
                  <div className="flex gap-3 shrink-0 font-mono-code font-bold">
                    <label className="flex items-center gap-1 text-slate-700">
                      <input type="radio" name="crim" checked={formData.criminalRecord === 'Non'} onChange={() => setFormData({ ...formData, criminalRecord: 'Non' })} /> Non
                    </label>
                    <label className="flex items-center gap-1 text-slate-700">
                      <input type="radio" name="crim" checked={formData.criminalRecord === 'Oui'} onChange={() => setFormData({ ...formData, criminalRecord: 'Oui' })} /> Oui
                    </label>
                  </div>
                </div>

                <div className="p-3.5 rounded bg-slate-50 border border-slate-200 flex items-start justify-between gap-4">
                  <span className="text-slate-800">
                    Avez-vous déjà été refoulé ou expulsé du territoire de la République Démocratique du Congo ?
                  </span>
                  <div className="flex gap-3 shrink-0 font-mono-code font-bold">
                    <label className="flex items-center gap-1 text-slate-700">
                      <input type="radio" name="refuse" checked={formData.pastRefusal === 'Non'} onChange={() => setFormData({ ...formData, pastRefusal: 'Non' })} /> Non
                    </label>
                    <label className="flex items-center gap-1 text-slate-700">
                      <input type="radio" name="refuse" checked={formData.pastRefusal === 'Oui'} onChange={() => setFormData({ ...formData, pastRefusal: 'Oui' })} /> Oui
                    </label>
                  </div>
                </div>

                <div className="p-3.5 rounded bg-blue-50 border border-blue-200 space-y-2">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.swornAgreement}
                      onChange={(e) => setFormData({ ...formData, swornAgreement: e.target.checked })}
                      className="mt-0.5"
                    />
                    <span className="text-blue-950 text-xs leading-relaxed font-medium">
                      Je certifie sur l'honneur l'exactitude de l'ensemble des données communiquées et m'engage à respecter les lois et règlements de la République Démocratique du Congo pendant mon séjour.
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: FEE & E-PAYMENT */}
          {currentStep === 5 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#002147]">
                    05 — Droits Réglementaires & E-Paiement Sécurisé
                  </h3>
                  <p className="text-xs text-slate-600">
                    Paiement direct au Trésor Public via Mobile Money agréé ou Carte Bancaire.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 font-mono-code font-bold">TOTAL À PAYER</div>
                  <div className="text-xl font-extrabold text-[#002147] font-mono-code">{totalFee} USD</div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'Mobile Money' })}
                  className={`p-3.5 rounded border text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                    formData.paymentMethod === 'Mobile Money'
                      ? 'bg-[#002147] text-white border-[#002147] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-[#D4AF37]" />
                  <span>Mobile Money (M-Pesa/Airtel/Orange)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'Credit Card' })}
                  className={`p-3.5 rounded border text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                    formData.paymentMethod === 'Credit Card'
                      ? 'bg-[#002147] text-white border-[#002147] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                  <span>Carte Bancaire (Visa / Mastercard)</span>
                </button>
              </div>

              {formData.paymentMethod === 'Mobile Money' ? (
                <div className="p-4 rounded bg-slate-50 border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Opérateur Mobile Money</label>
                    <select
                      value={formData.mobileOperator}
                      onChange={(e) => setFormData({ ...formData, mobileOperator: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                    >
                      <option value="M-Pesa (Vodacom)">Vodacom M-Pesa</option>
                      <option value="Airtel Money">Airtel Money</option>
                      <option value="Orange Money">Orange Money</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Numéro de Téléphone du Portefeuille (+243...)</label>
                    <input
                      type="tel"
                      placeholder="ex: +243 81 234 5678"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 font-mono-code placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded bg-slate-50 border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Nom sur la Carte</label>
                    <input
                      type="text"
                      placeholder="ex: JEAN MARC TSHISEKEDI"
                      value={formData.cardHolder}
                      onChange={(e) => setFormData({ ...formData, cardHolder: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 uppercase placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Numéro de Carte</label>
                      <input
                        type="text"
                        placeholder="•••• •••• •••• ••••"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 font-mono-code placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">CVV</label>
                      <input
                        type="password"
                        placeholder="•••"
                        maxLength={4}
                        value={formData.cardCvv}
                        onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value })}
                        className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 font-mono-code placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3 rounded bg-emerald-50 border border-emerald-300 text-[11px] text-emerald-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Transactions chiffrées selon les normes PCI-DSS et reversées directement au compte unique du Trésor Public.</span>
              </div>
            </div>
          )}

          {/* STEP 6: APPLICATION REVIEW */}
          {currentStep === 6 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-base font-extrabold text-[#002147]">
                  06 — Récapitulatif Final Avant Dépôt
                </h3>
                <p className="text-xs text-slate-600">
                  Vérifiez soigneusement l'ensemble des renseignements avant transmission irréversible à la DGM.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded border border-slate-200 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-slate-500 font-medium">Demandeur :</span> <strong className="text-slate-900">{formData.firstName} {formData.lastName.toUpperCase()}</strong></div>
                  <div><span className="text-slate-500 font-medium">Passeport :</span> <strong className="text-slate-900 font-mono-code">{formData.passportNumber.toUpperCase()}</strong></div>
                  <div><span className="text-slate-500 font-medium">Nationalité :</span> <strong className="text-slate-900">{formData.nationality}</strong></div>
                  <div><span className="text-slate-500 font-medium">Email :</span> <strong className="text-slate-900">{formData.email}</strong></div>
                  <div><span className="text-slate-500 font-medium">Service :</span> <strong className="text-[#002147]">{getServiceName(formData.serviceType)}</strong></div>
                  <div><span className="text-slate-500 font-medium">Point d'entrée :</span> <strong className="text-slate-900">{formData.entryPort}</strong></div>
                  <div><span className="text-slate-500 font-medium">Montant :</span> <strong className="text-emerald-700 font-mono-code">{totalFee} USD (Validé)</strong></div>
                  <div><span className="text-slate-500 font-medium">Mode de paiement :</span> <strong className="text-slate-900">{formData.paymentMethod}</strong></div>
                </div>
              </div>

              <form onSubmit={handleFinalSubmit}>
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full py-3.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-sm shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessingPayment ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Enregistrement et Sécurisation au Registre National DGM...</span>
                    </span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      <span>Confirmer et Transmettre Définitivement le Dossier</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* STEP 7: SUBMISSION RECEIPT & TRACKING SLIP */}
          {currentStep === 7 && submittedRecord && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              {/* Top Success Banner */}
              <div className="p-4 rounded bg-emerald-50 border border-emerald-300 flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="w-8 h-8 shrink-0 text-emerald-600" />
                <div>
                  <h4 className="font-bold text-sm uppercase font-mono-code">DEMANDE OFFICIELLEMENT DÉPOSÉE AVEC SUCCÈS</h4>
                  <p className="text-xs text-slate-600">
                    Votre dossier a été enregistré au Registre National de la DGM et transmis aux officiers d'instruction.
                  </p>
                </div>
              </div>

              {/* Printable Official Slip */}
              <div className="printable-document printable-receipt bg-slate-50 border-2 border-[#D4AF37] rounded-lg p-6 space-y-5 shadow-xs relative">
                <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-[10px] font-bold text-[#856404] font-mono-code tracking-widest uppercase">
                      RÉPUBLIQUE DÉMOCRATIQUE DU CONGO • DGM
                    </div>
                    <h3 className="text-lg font-extrabold text-[#002147] mt-0.5">
                      RÉCÉPISSÉ DE DÉPÔT NUMÉRIQUE OFFICIEL
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">RÉFÉRENCE UNIQUE</span>
                    <span className="text-sm font-bold text-[#002147] font-mono-code bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {submittedRecord.referenceNumber}
                    </span>
                  </div>
                </div>

                {/* Summary Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Demandeur :</span>
                    <span className="font-bold text-slate-900 uppercase">{submittedRecord.applicantName}</span>
                  </div>

                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Passeport / Pièce :</span>
                    <span className="font-bold text-slate-900 font-mono-code">{submittedRecord.passportNumber}</span>
                  </div>

                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Service Sollicité :</span>
                    <span className="font-bold text-[#002147]">{submittedRecord.serviceName}</span>
                  </div>

                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Poste Frontière :</span>
                    <span className="font-bold text-slate-800">{submittedRecord.entryPort}</span>
                  </div>
                </div>

                {/* QR Code & Security Stamp with Scannable Verification Payload */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg bg-white border border-slate-200 items-center">
                  <div className="md:col-span-1 flex justify-center">
                    <OfficialQRCode
                      value={JSON.stringify({
                        auth: "DGM_RDC_GOV",
                        ref: submittedRecord.referenceNumber,
                        doc: submittedRecord.passportNumber,
                        applicant: submittedRecord.applicantName,
                        service: submittedRecord.serviceName,
                        port: submittedRecord.entryPort,
                        fees: `${submittedRecord.amountPaid} USD`,
                        status: "IN_PROCESS",
                        issued: submittedRecord.submissionDate,
                        verify: `https://dgm.gouv.cd/verify?ref=${encodeURIComponent(submittedRecord.referenceNumber)}`
                      })}
                      size={110}
                      level="H"
                      title="Contrôle Frontière"
                      badgeLabel="OACI 9303 • DGM PKI"
                      description="Scannable par les agents de la DGM"
                    />
                  </div>

                  <div className="md:col-span-2 text-xs text-slate-700 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-700 font-bold font-mono-code uppercase text-xs">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>SIGNATURE ÉLECTRONIQUE SÉCURISÉE DGM</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono-code bg-slate-50 p-2.5 rounded border border-slate-200">
                      <div>
                        <span className="text-slate-500 block">Statut Instruction :</span>
                        <span className="font-bold text-amber-800">EN COURS D'EXAMEN</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Droits de Chancellerie :</span>
                        <span className="font-bold text-emerald-700">{submittedRecord.amountPaid} USD (ACQUITTÉS)</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Méthode de Paiement :</span>
                        <span className="font-bold text-slate-800">{submittedRecord.paymentMethod}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Horodatage Serveur :</span>
                        <span className="font-bold text-slate-800">{submittedRecord.submissionDate}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Ce récépissé muni d'un code QR certifié OACI 9303 tient lieu de preuve de dépôt légal auprès des autorités consulaires et des postes frontaliers de la République Démocratique du Congo.
                    </p>
                  </div>
                </div>

                {/* Printable Action */}
                <div className="flex gap-3 pt-2 no-print">
                  <button
                    onClick={handlePrint}
                    className="flex-1 py-2.5 rounded bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs transition flex items-center justify-center gap-2 border border-slate-300 shadow-xs cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#002147]" />
                    <span>Imprimer le Récépissé Officiel</span>
                  </button>

                  <button
                    onClick={() => onNavigate('track')}
                    className="flex-1 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                  >
                    <span>Suivre Mon Dossier en Direct</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* Navigation Controls (Steps 1-5) */}
          {currentStep < 6 && (
            <div className="flex justify-between items-center pt-6 border-t border-slate-200 mt-6">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="px-4 py-2.5 rounded bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 border border-slate-300 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Précédent</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span>Suivant</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
