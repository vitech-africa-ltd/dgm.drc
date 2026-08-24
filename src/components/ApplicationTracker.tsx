import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  ShieldCheck, 
  FileText, 
  Printer, 
  Download, 
  ExternalLink, 
  RotateCcw, 
  Sparkles, 
  QrCode, 
  Lock, 
  UserCheck 
} from 'lucide-react';
import { OfficialQRCode } from './OfficialQRCode';
import { ApplicationRecord, ApplicationStatus, Language } from '../types';
import { translations } from '../locales/translations';

interface ApplicationTrackerProps {
  applications: ApplicationRecord[];
  currentLang: Language;
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({
  applications,
  currentLang
}) => {
  const [refInput, setRefInput] = useState('');
  const [passportInput, setPassportInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    app?: ApplicationRecord;
    errorMessage?: string;
  } | null>(null);

  const t = translations[currentLang];

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refInput.trim() && !passportInput.trim()) return;

    setIsSearching(true);
    setSearchResult(null);

    setTimeout(() => {
      const cleanRef = refInput.trim().toUpperCase();
      const cleanPassport = passportInput.trim().toUpperCase();

      const match = applications.find(a => 
        (cleanRef && a.referenceNumber.toUpperCase() === cleanRef) ||
        (cleanPassport && a.passportNumber.toUpperCase() === cleanPassport)
      );

      if (match) {
        setSearchResult({ found: true, app: match });
      } else {
        setSearchResult({
          found: false,
          errorMessage: "Aucun dossier ne correspond à cette référence ou ce numéro de passeport. Vérifiez votre récépissé de dépôt ou contactez le support DGM."
        });
      }
      setIsSearching(false);
    }, 600);
  };

  const handleQuickSample = (ref: string, pass: string) => {
    setRefInput(ref);
    setPassportInput(pass);
  };

  const handleReset = () => {
    setRefInput('');
    setPassportInput('');
    setSearchResult(null);
  };

  // Helper for tracking stages
  const statusStages: ApplicationStatus[] = [
    'Submitted',
    'Under Review',
    'Security Clearance',
    'Approved'
  ];

  const getStageIndex = (status: ApplicationStatus) => {
    if (status === 'Submitted') return 0;
    if (status === 'Under Review' || status === 'Additional Information Required') return 1;
    if (status === 'Security Clearance') return 2;
    if (status === 'Approved' || status === 'Completed') return 3;
    return 1;
  };

  return (
    <section id="track" className="py-16 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>CONSULTATION EN TEMPS RÉEL</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.trackAppTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.trackAppSubtitle}
          </p>
        </div>

        {/* Tracker Search Box */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-6">
            
            <form onSubmit={handleTrack} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 font-mono-code">
                    {t.appRefInput}
                  </label>
                  <input
                    type="text"
                    placeholder="ex: DGM-2026-8849-CD"
                    value={refInput}
                    onChange={(e) => setRefInput(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 uppercase font-mono-code focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 font-mono-code">
                    {t.passportInput}
                  </label>
                  <input
                    type="text"
                    placeholder="ex: 24FA99182"
                    value={passportInput}
                    onChange={(e) => setPassportInput(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 uppercase font-mono-code focus:outline-none focus:border-[#002147]"
                  />
                </div>
              </div>

              {/* Sample test shortcuts */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 font-mono-code pt-1">
                <span className="font-semibold">Dossiers de test réels :</span>
                <button
                  type="button"
                  onClick={() => handleQuickSample('DGM-2026-8849-CD', '24FA99182')}
                  className="px-2 py-0.5 rounded bg-slate-100 text-emerald-700 hover:bg-slate-200 border border-slate-300 font-bold"
                >
                  Dossier Approuvé (Jean-Marc)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickSample('DGM-2026-9104-CD', 'US66209144')}
                  className="px-2 py-0.5 rounded bg-slate-100 text-[#002147] hover:bg-slate-200 border border-slate-300 font-bold"
                >
                  En Cours d'Instruction (Sarah)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickSample('DGM-2026-5199-CD', 'UK9944120')}
                  className="px-2 py-0.5 rounded bg-slate-100 text-[#856404] hover:bg-slate-200 border border-slate-300 font-bold"
                >
                  Complément Requis (David)
                </button>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  disabled={isSearching || (!refInput.trim() && !passportInput.trim())}
                  className="flex-1 py-3 px-4 rounded bg-[#002147] hover:bg-[#003366] disabled:opacity-50 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                >
                  {isSearching ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Interrogation des Services DGM...</span>
                    </span>
                  ) : (
                    <>
                      <Search className="w-4 h-4 text-[#D4AF37]" />
                      <span>{t.btnTrack.toUpperCase()}</span>
                    </>
                  )}
                </button>

                {searchResult && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-3 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300 transition"
                    title="Réinitialiser"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            {/* Results Details */}
            {searchResult && (
              <div className="pt-4 border-t border-slate-200 animate-fadeIn text-left">
                {searchResult.found && searchResult.app ? (
                  <div className="space-y-6">
                    
                    {/* Status Box */}
                    <div className="p-4 rounded bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase font-mono-code">RÉFÉRENCE DU DOSSIER</div>
                        <div className="text-base font-bold text-[#002147] font-mono-code">{searchResult.app.referenceNumber}</div>
                        <div className="text-xs text-slate-700 font-semibold">{searchResult.app.serviceName}</div>
                      </div>

                      <div className="text-right">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold uppercase border ${
                          searchResult.app.status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : searchResult.app.status === 'Additional Information Required'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : searchResult.app.status === 'Rejected'
                            ? 'bg-rose-50 text-rose-700 border-rose-300'
                            : 'bg-blue-50 text-blue-800 border-blue-300'
                        }`}>
                          {searchResult.app.status === 'Approved' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                          {searchResult.app.status === 'Under Review' && <Clock className="w-3.5 h-3.5 text-blue-600" />}
                          {searchResult.app.status === 'Additional Information Required' && <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
                          <span>{searchResult.app.status}</span>
                        </span>
                        <div className="text-[10px] text-slate-500 font-mono-code mt-1 font-medium">
                          Mis à jour : {searchResult.app.lastUpdated}
                        </div>
                      </div>
                    </div>

                    {/* Stepper Timeline */}
                    <div className="bg-slate-50 p-5 rounded border border-slate-200 space-y-4">
                      <div className="text-xs font-bold text-[#002147] uppercase font-mono-code">
                        Progression de l'Instruction Officielle
                      </div>

                      <div className="grid grid-cols-4 gap-2 text-center text-xs">
                        {statusStages.map((st, i) => {
                          const currentIdx = getStageIndex(searchResult.app!.status);
                          const isDone = i <= currentIdx;
                          const isCurrent = i === currentIdx;

                          return (
                            <div key={st} className="space-y-1">
                              <div className={`h-2 rounded-full transition ${
                                isDone ? 'bg-emerald-600' : 'bg-slate-300'
                              }`} />
                              <div className={`text-[10px] font-mono-code ${
                                isCurrent ? 'text-[#002147] font-bold' : isDone ? 'text-slate-700 font-semibold' : 'text-slate-400'
                              }`}>
                                {st}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Applicant & Officer Notes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-slate-50 rounded border border-slate-200">
                        <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Demandeur :</span>
                        <span className="font-bold text-slate-900 uppercase">{searchResult.app.applicantName}</span>
                      </div>
                      <div className="p-3 bg-slate-50 rounded border border-slate-200">
                        <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Officier Assigné :</span>
                        <span className="font-bold text-slate-700">{searchResult.app.assignedOfficer || 'Commission Centrale DGM'}</span>
                      </div>
                    </div>

                    {/* Additional requirement warning */}
                    {searchResult.app.status === 'Additional Information Required' && searchResult.app.rejectionReason && (
                      <div className="p-4 rounded bg-amber-50 border border-amber-300 text-xs text-amber-900 space-y-1">
                        <div className="font-bold uppercase font-mono-code flex items-center gap-1.5 text-amber-800">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          <span>Action Requise de Votre Part</span>
                        </div>
                        <p>{searchResult.app.rejectionReason}</p>
                      </div>
                    )}

                    {/* Approved Voucher / Scannable QR Preview */}
                    {searchResult.app.status === 'Approved' && (
                      <div className="p-5 rounded-lg bg-emerald-50 border border-emerald-300 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase font-mono-code">
                            <ShieldCheck className="w-5 h-5 text-emerald-600" />
                            <span>AUTORISATION OFFICIELLE DÉLIVRÉE</span>
                          </div>
                          <span className="text-[10px] text-slate-600 font-mono-code font-semibold">
                            Valable jusqu'au : {searchResult.app.validUntil}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-lg border border-slate-200 items-center">
                          <div className="sm:col-span-1 flex justify-center">
                            <OfficialQRCode
                              value={JSON.stringify({
                                auth: "DGM_EVISA_OFFICIAL",
                                ref: searchResult.app.referenceNumber,
                                applicant: searchResult.app.applicantName,
                                passport: searchResult.app.passportNumber,
                                service: searchResult.app.serviceName,
                                validUntil: searchResult.app.validUntil,
                                token: searchResult.app.qrCodeToken,
                                verifyUrl: `https://dgm.gouv.cd/verify?ref=${encodeURIComponent(searchResult.app.referenceNumber)}&token=${encodeURIComponent(searchResult.app.qrCodeToken || '')}`
                              })}
                              size={110}
                              level="H"
                              title="E-Visa Biométrique"
                              badgeLabel="OACI 9303 PKI"
                              description="Contrôle PAF aux postes frontières"
                            />
                          </div>
                          <div className="sm:col-span-2 text-xs text-slate-700 space-y-2">
                            <div>
                              <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">BÉNÉFICIAIRE :</span>
                              <span className="font-bold text-slate-900 text-sm uppercase">{searchResult.app.applicantName}</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded border border-slate-200 space-y-0.5 text-[11px] font-mono-code">
                              <div><span className="text-slate-500">Passeport :</span> <strong className="text-slate-900">{searchResult.app.passportNumber}</strong></div>
                              <div><span className="text-slate-500">Jeton Sécurisé :</span> <strong className="text-emerald-700">{searchResult.app.qrCodeToken}</strong></div>
                              <div><span className="text-slate-500">Délivré le :</span> <strong className="text-slate-700">{searchResult.app.submissionDate}</strong></div>
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed">
                              Présentez ce QR code sur votre smartphone ou imprimé lors du débarquement aux frontières de la RDC.
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => window.print()}
                          className="w-full py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs cursor-pointer no-print"
                        >
                          <Printer className="w-4 h-4" />
                          <span>Imprimer / Télécharger l'Autorisation E-Visa Officielle</span>
                        </button>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="rounded bg-white border border-rose-300 p-5 space-y-2 text-left">
                    <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase font-mono-code">
                      <XCircle className="w-5 h-5" />
                      <span>Dossier Introuvable</span>
                    </div>
                    <p className="text-xs text-slate-700">
                      {searchResult.errorMessage}
                    </p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
