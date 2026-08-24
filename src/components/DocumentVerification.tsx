import React, { useState } from 'react';
import { 
  FileCheck2, 
  QrCode, 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Printer, 
  ExternalLink, 
  Lock, 
  Key, 
  ScanLine, 
  Calendar, 
  Building2, 
  UserCheck, 
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Camera,
  Upload,
  Fingerprint,
  Eye,
  Scan
} from 'lucide-react';
import { OfficialQRCode } from './OfficialQRCode';
import { BiometricVerificationModal } from './BiometricVerificationModal';
import { VerifiedDocument, Language } from '../types';
import { verifiedDocumentsDatabase } from '../data/mockData';
import { translations } from '../locales/translations';

interface DocumentVerificationProps {
  currentLang: Language;
}

export const DocumentVerification: React.FC<DocumentVerificationProps> = ({ currentLang }) => {
  const [searchMethod, setSearchMethod] = useState<'code' | 'qr'>('code');
  const [docNumber, setDocNumber] = useState('');
  const [refCode, setRefCode] = useState('');
  const [qrRawPayload, setQrRawPayload] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isScanningActive, setIsScanningActive] = useState(false);
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    found: boolean;
    doc?: VerifiedDocument;
    errorReason?: string;
    decodedPayload?: any;
  } | null>(null);

  const t = translations[currentLang];

  const handleVerify = (e?: React.FormEvent, customDoc?: string, customRef?: string) => {
    if (e) e.preventDefault();
    const targetDoc = (customDoc !== undefined ? customDoc : docNumber).trim().toUpperCase();
    const targetRef = (customRef !== undefined ? customRef : refCode).trim().toUpperCase();

    if (!targetDoc && !targetRef) return;

    setIsSearching(true);
    setVerificationResult(null);

    setTimeout(() => {
      const match = verifiedDocumentsDatabase.find(d => 
        (targetDoc && d.documentNumber.toUpperCase() === targetDoc) ||
        (targetRef && d.referenceCode.toUpperCase() === targetRef) ||
        (targetDoc && d.referenceCode.toUpperCase() === targetDoc)
      );

      if (match) {
        setVerificationResult({ found: true, doc: match });
      } else {
        setVerificationResult({
          found: false,
          errorReason: "Aucun document correspondant n'a été authentifié dans le Registre Central de la DGM. Vérifiez la saisie ou signalez une anomalie."
        });
      }
      setIsSearching(false);
    }, 600);
  };

  const handleQrPayloadDecode = (payloadStr: string) => {
    setIsSearching(true);
    setVerificationResult(null);

    setTimeout(() => {
      try {
        let extractedDoc = '';
        let extractedRef = '';
        let parsedJson: any = null;

        // Try JSON parsing
        if (payloadStr.startsWith('{')) {
          parsedJson = JSON.parse(payloadStr);
          extractedDoc = parsedJson.doc || parsedJson.passport || parsedJson.documentNumber || '';
          extractedRef = parsedJson.ref || parsedJson.reference || parsedJson.referenceCode || '';
        } else if (payloadStr.includes('dgm.gouv.cd')) {
          // Parse query params from official verification URL
          const url = new URL(payloadStr);
          extractedRef = url.searchParams.get('ref') || '';
          extractedDoc = url.searchParams.get('doc') || '';
        } else {
          // Plain reference code or document number
          extractedRef = payloadStr.trim();
        }

        const match = verifiedDocumentsDatabase.find(d => 
          (extractedDoc && d.documentNumber.toUpperCase() === extractedDoc.toUpperCase()) ||
          (extractedRef && d.referenceCode.toUpperCase() === extractedRef.toUpperCase()) ||
          (extractedRef && d.documentNumber.toUpperCase() === extractedRef.toUpperCase())
        );

        if (match) {
          setDocNumber(match.documentNumber);
          setRefCode(match.referenceCode);
          setVerificationResult({ found: true, doc: match, decodedPayload: parsedJson });
        } else {
          setVerificationResult({
            found: false,
            errorReason: `Données QR décodées : "${payloadStr.slice(0, 45)}...". Aucun titre actif correspondant dans la base centrale DGM.`,
            decodedPayload: parsedJson
          });
        }
      } catch {
        setVerificationResult({
          found: false,
          errorReason: "Format de QR Code non conforme aux spécifications OACI 9303 / DGM PKI."
        });
      }
      setIsSearching(false);
    }, 500);
  };

  const handleQuickSample = (sampleDocNum: string, sampleRef: string) => {
    setDocNumber(sampleDocNum);
    setRefCode(sampleRef);
    handleVerify(undefined, sampleDocNum, sampleRef);
  };

  const handleReset = () => {
    setDocNumber('');
    setRefCode('');
    setQrRawPayload('');
    setVerificationResult(null);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="verify" className="py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <FileCheck2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>REGISTRE NATIONAL D'AUTHENTIFICATION</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.docVerifyTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.docVerifySubtitle}
          </p>
        </div>

        {/* Verification Container */}
        <div className="max-w-3xl mx-auto">
          
          {/* Security Notice */}
          <div className="mb-6 p-4 rounded bg-blue-50/80 border border-blue-200 flex items-start gap-3 text-xs text-[#002147]">
            <Lock className="w-4 h-4 text-[#002147] shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              {t.verifyNotice}
            </p>
          </div>

          {/* Verification Form Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Mode Switcher */}
            <div className="flex gap-2 p-1 rounded bg-white border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setSearchMethod('code')}
                className={`flex-1 py-2.5 rounded font-bold transition flex items-center justify-center gap-2 ${
                  searchMethod === 'code'
                    ? 'bg-[#002147] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Search className="w-4 h-4" />
                <span>{t.verifyByCode}</span>
              </button>

              <button
                type="button"
                onClick={() => setSearchMethod('qr')}
                className={`flex-1 py-2.5 rounded font-bold transition flex items-center justify-center gap-2 ${
                  searchMethod === 'qr'
                    ? 'bg-[#002147] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>{t.verifyByQR}</span>
              </button>
            </div>

            {searchMethod === 'code' ? (
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 font-mono-code">
                      Numéro de Document Officiel
                    </label>
                    <input
                      type="text"
                      placeholder="ex: EV-2026-CD-99812"
                      value={docNumber}
                      onChange={(e) => setDocNumber(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 uppercase placeholder-slate-400 font-mono-code focus:outline-none focus:border-[#002147]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 font-mono-code">
                      Référence du Dossier DGM
                    </label>
                    <input
                      type="text"
                      placeholder="ex: DGM-2026-8849-CD"
                      value={refCode}
                      onChange={(e) => setRefCode(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 uppercase placeholder-slate-400 font-mono-code focus:outline-none focus:border-[#002147]"
                    />
                  </div>
                </div>

                {/* Sample quick buttons for testing */}
                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-500 font-mono-code">
                  <span className="font-semibold">Exemples enregistrés :</span>
                  <button
                    type="button"
                    onClick={() => handleQuickSample('EV-2026-CD-99812', 'DGM-2026-8849-CD')}
                    className="px-2 py-0.5 rounded bg-white text-[#002147] hover:bg-slate-100 border border-slate-300 font-bold"
                  >
                    E-Visa Valide (Jean-Marc)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSample('RP-2025-CD-10928', 'DGM-2025-1092-CD')}
                    className="px-2 py-0.5 rounded bg-white text-emerald-700 hover:bg-slate-100 border border-slate-300 font-bold"
                  >
                    Titre de Séjour Valide
                  </button>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="submit"
                    disabled={isSearching || (!docNumber.trim() && !refCode.trim())}
                    className="flex-1 py-3 px-4 rounded bg-[#002147] hover:bg-[#003366] disabled:opacity-50 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                  >
                    {isSearching ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Interrogation du Registre DGM...</span>
                      </span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                        <span>{t.btnVerify.toUpperCase()}</span>
                      </>
                    )}
                  </button>

                  {verificationResult && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="p-3 rounded bg-white hover:bg-slate-100 text-slate-600 border border-slate-300"
                      title="Réinitialiser"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>
            ) : (
              /* QR Code Camera / Interactive Scanner Simulator for Border Officers */
              <div className="space-y-5 text-center">
                <div className="relative mx-auto w-56 h-56 rounded-xl bg-slate-900 border-2 border-[#D4AF37] flex flex-col items-center justify-center p-4 overflow-hidden shadow-inner">
                  {/* Viewfinder crosshairs */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-yellow-400" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-yellow-400" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-yellow-400" />

                  {/* Animated laser line */}
                  <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_8px_#ef4444] animate-pulse" />
                  
                  <ScanLine className="w-16 h-16 text-yellow-400 mb-2" />
                  <span className="text-[11px] text-yellow-200 font-mono-code font-bold uppercase tracking-wider">
                    Scanner OACI 9303 Actif
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono-code mt-0.5">
                    Détection automatique de code 2D
                  </span>
                </div>

                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Positionnez le QR code officiel du récépissé, de l'autorisation E-Visa ou du titre de séjour DGM dans le viseur optique ou injectez la charge utile ci-dessous.
                </p>

                {/* Direct QR Payload / URL input */}
                <div className="max-w-md mx-auto bg-white p-3 rounded-lg border border-slate-300 space-y-2 text-left">
                  <label className="block text-[11px] font-mono-code font-bold text-slate-700">
                    Saisie / Injection directe de charge utile QR (JSON ou URL) :
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ex: https://dgm.gouv.cd/verify?ref=DGM-2026-8849-CD ou token brut"
                      value={qrRawPayload}
                      onChange={(e) => setQrRawPayload(e.target.value)}
                      className="flex-1 p-2 bg-slate-50 border border-slate-300 rounded text-xs font-mono-code focus:outline-none focus:border-[#002147]"
                    />
                    <button
                      type="button"
                      onClick={() => handleQrPayloadDecode(qrRawPayload || '{"ref":"DGM-2026-8849-CD","doc":"EV-2026-CD-99812"}')}
                      className="px-3 py-2 bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold rounded shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Décoder</span>
                    </button>
                  </div>
                </div>

                {/* Fast Preset QR Scans */}
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      handleQrPayloadDecode(JSON.stringify({
                        auth: "DGM_RDC_GOV",
                        ref: "DGM-2026-8849-CD",
                        doc: "EV-2026-CD-99812",
                        applicant: "Jean-Marc Kabangu",
                        status: "VALID"
                      }));
                    }}
                    className="px-3 py-2 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Scanner QR : E-Visa Valide (Jean-Marc)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleQrPayloadDecode(JSON.stringify({
                        auth: "DGM_RDC_GOV",
                        ref: "DGM-2025-1092-CD",
                        doc: "RP-2025-CD-10928",
                        applicant: "Mme Marie-Claire Dubois",
                        status: "VALID"
                      }));
                    }}
                    className="px-3 py-2 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Scanner QR : Titre de Séjour</span>
                  </button>
                </div>
              </div>
            )}

            {/* Live Verification Result Box */}
            {verificationResult && (
              <div className="pt-4 border-t border-slate-200 animate-fadeIn">
                {verificationResult.found && verificationResult.doc ? (
                  <div className="rounded-lg bg-white border border-emerald-500/50 p-5 space-y-4 shadow-sm">
                    {/* Status Header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2 text-emerald-700">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <div>
                          <div className="text-xs font-bold font-mono-code uppercase">DOCUMENT OFFICIELLEMENT VÉRIFIÉ</div>
                          <div className="text-[10px] text-slate-500 font-semibold">REGISTRE CENTRAL DGM — CERTIFIÉ AUTHENTIQUE</div>
                        </div>
                      </div>

                      <span className={`text-xs font-bold px-2.5 py-1 rounded border uppercase ${
                        verificationResult.doc.status === 'VALID'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-rose-50 text-rose-700 border-rose-300'
                      }`}>
                        {verificationResult.doc.status === 'VALID' ? 'DOCUMENT VALIDE' : verificationResult.doc.status}
                      </span>
                    </div>

                    {/* Content & Generated QR Code */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Titulaire du Document :</span>
                          <span className="font-bold text-slate-900 uppercase text-sm">{verificationResult.doc.holderName}</span>
                        </div>

                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Type de Document :</span>
                          <span className="font-bold text-[#002147]">{verificationResult.doc.documentType}</span>
                        </div>

                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Numéro Officiel :</span>
                          <span className="font-mono-code font-bold text-slate-900">{verificationResult.doc.documentNumber}</span>
                        </div>

                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Nationalité :</span>
                          <span className="font-bold text-slate-900">{verificationResult.doc.nationality}</span>
                        </div>

                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Date de Délivrance :</span>
                          <span className="font-mono-code text-slate-700">{verificationResult.doc.issueDate}</span>
                        </div>

                        <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Date d'Expiration :</span>
                          <span className="font-mono-code text-[#856404] font-bold">{verificationResult.doc.expiryDate}</span>
                        </div>
                      </div>

                      {/* Generated Scannable Official QR Code for this authenticated document */}
                      <div className="md:col-span-1 flex justify-center">
                        <OfficialQRCode
                          value={`https://dgm.gouv.cd/verify?doc=${encodeURIComponent(verificationResult.doc.documentNumber)}&ref=${encodeURIComponent(verificationResult.doc.referenceCode)}&seal=${encodeURIComponent(verificationResult.doc.securitySeal)}`}
                          size={110}
                          level="H"
                          title="Sceau Numérique DGM"
                          badgeLabel="OACI 9303 PKI"
                          description="Attestation scannable aux postes frontaliers"
                        />
                      </div>
                    </div>

                    {/* Cryptographic Signature Footer */}
                    <div className="bg-slate-50 p-3 rounded border border-slate-200 text-[10px] font-mono-code space-y-1 text-slate-600">
                      <div className="flex items-center justify-between text-slate-800 font-semibold">
                        <span>SCEAU SÉCURISÉ DGM :</span>
                        <span className="text-emerald-700">{verificationResult.doc.securitySeal}</span>
                      </div>
                      <div className="truncate">
                        SIGNATURE PKI : {verificationResult.doc.cryptographicSignature}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 no-print">
                      <button
                        type="button"
                        onClick={() => setIsBiometricModalOpen(true)}
                        className="px-4 py-2 rounded bg-[#002147] hover:bg-[#003366] text-[#D4AF37] text-xs font-bold font-mono-code flex items-center gap-2 border border-[#D4AF37]/50 shadow-xs cursor-pointer"
                      >
                        <Fingerprint className="w-4 h-4 text-[#D4AF37]" />
                        <span>Contrôle Biométrique (Empreintes / Rétine)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handlePrint}
                        className="px-3.5 py-2 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-300 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Imprimer le Certificat</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded bg-white border border-rose-300 p-5 space-y-3 shadow-sm text-left">
                    <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase font-mono-code">
                      <XCircle className="w-5 h-5" />
                      <span>VÉRIFICATION NON ABOUTIE / RÉFÉRENCE INTROUVABLE</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {verificationResult.errorReason}
                    </p>
                    <div className="p-3 rounded bg-rose-50 border border-rose-200 text-[11px] text-rose-800 font-medium">
                      Attention : Tout faux document de voyage ou tentative de falsification est passible de poursuites judiciaires conformément au Code Pénal.
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Direct Biometric Verification Quick Launch Banner */}
            <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-blue-50/60 p-3 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 text-[#002147]">
                <Scan className="w-4 h-4 text-[#002147] shrink-0" />
                <span className="font-semibold">Inspection dactyloscopique & pupillaire au poste d'entrée ?</span>
              </div>
              <button
                type="button"
                onClick={() => setIsBiometricModalOpen(true)}
                className="px-3.5 py-1.5 bg-[#002147] hover:bg-[#003366] text-white rounded font-bold text-xs font-mono-code flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Fingerprint className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Lancer Scan Biométrique OACI</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Biometric Verification Modal */}
      <BiometricVerificationModal
        isOpen={isBiometricModalOpen}
        onClose={() => setIsBiometricModalOpen(false)}
        targetApplicantName={verificationResult?.doc?.holderName || "KABONGO TSHILOMBO Jean-Luc"}
        targetPassportNumber={verificationResult?.doc?.documentNumber || docNumber || "OP-982341-CD"}
        targetReference={verificationResult?.doc?.referenceCode || refCode || "DGM-2026-8849-CD"}
        documentData={verificationResult?.doc || null}
        currentLang={currentLang}
      />
    </section>
  );
};
