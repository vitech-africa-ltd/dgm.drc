import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  ShieldAlert, 
  PhoneCall, 
  HelpCircle, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  UserCheck, 
  FileText, 
  AlertTriangle, 
  Lock,
  Headphones,
  Check,
  ChevronDown,
  Volume2,
  VolumeX,
  ExternalLink,
  Bot
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../locales/translations';

interface Message {
  id: string;
  sender: 'user' | 'officer' | 'system';
  text: string;
  timestamp: string;
  badge?: string;
  actions?: { label: string; action: () => void }[];
}

interface InstantClientServiceProps {
  currentLang: Language;
  onNavigate?: (sectionId: string) => void;
}

export const InstantClientService: React.FC<InstantClientServiceProps> = ({ currentLang, onNavigate }) => {
  const t = translations[currentLang];
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'whistleblower' | 'hotlines'>('chat');
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [whistleReport, setWhistleReport] = useState({
    borderPost: 'Kasumbalesa',
    incidentType: 'Tentative d’extorsion ou pot-de-vin',
    description: '',
    anonymous: true,
    contactInfo: '',
    submitted: false,
    ticketNumber: ''
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'officer',
      text: currentLang === 'en' 
        ? "Hello, I am Officer Mukendi from the DGM 24/7 Digital Operations Desk. How may I assist you with your migration procedures, visa tracking, or border security concerns today?"
        : "Bonjour, je suis l'Officier Mukendi de permanence au Guichet Numérique 24/7 de la DGM. Comment puis-je vous assister concernant vos démarches de visa, vos formalités de frontière ou toute question sécuritaire ?",
      timestamp: 'À l’instant',
      badge: 'OFFICIER DGM EN LIGNE'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    {
      label: currentLang === 'en' ? 'Check E-Visa status' : 'Suivre mon E-Visa',
      query: currentLang === 'en' ? 'How can I check my E-Visa status?' : 'Comment suivre l’avancement de ma demande de E-Visa ?',
      response: currentLang === 'en'
        ? "To check your application status instantly, enter your reference number (e.g. DGM-2026-8849-CD) and passport number in our 'Track Application' section. You can also view biometric QR vouchers upon approval."
        : "Pour suivre votre dossier en temps réel, rendez-vous dans la section 'Suivi de Dossier' muni de votre référence (ex: DGM-2026-8849-CD) et de votre numéro de passeport. Votre autorisation sera téléchargeable dès validation par l'officier instructeur.",
      actionTarget: 'tracking'
    },
    {
      label: currentLang === 'en' ? 'Report border fraud' : 'Signaler une fraude frontière',
      query: currentLang === 'en' ? 'I want to report an irregular practice or fraud at a border post.' : 'Je souhaite signaler une irrégularité ou une fraude à un poste frontière.',
      response: currentLang === 'en'
        ? "DGM strictly enforces a Zero-Tolerance policy against extortion, illicit facilitation, and fraud. You can use our encrypted Whistleblower tab to file a confidential report, or call the National Anti-Fraud Hotline at +243 81 500 0000."
        : "La DGM applique une politique de Tolérance Zéro contre la fraude et le rançonnement. Vous pouvez déposer un rapport 100% confidentiel via notre onglet 'Signalement Fraude' ou joindre la Ligne Rouge Anti-Fraude au +243 81 500 0000.",
      actionTarget: 'whistleblower'
    },
    {
      label: currentLang === 'en' ? 'Kasumbalesa & N’Djili wait times' : 'Temps d’attente aux frontières',
      query: currentLang === 'en' ? 'What are the current border clearance wait times?' : 'Quels sont les temps d’attente actuels aux postes frontières ?',
      response: currentLang === 'en'
        ? "Current average clearance times: N’Djili Airport e-Gates: < 45 seconds; Kasumbalesa Freight Corridor: 18 minutes; Goma Grande Barrière: 4 minutes; Beach Ngobila: 6 minutes. All radar and biometric systems are operating at 100% capacity."
        : "Temps moyens actuels : Sas E-Gates N’Djili : < 45 secondes ; Couloir Fret Kasumbalesa : 18 min ; Grande Barrière Goma : 4 min ; Beach Ngobila : 6 min. Tous les radars et scanners opèrent à 100% de disponibilité.",
      actionTarget: 'smart-border'
    },
    {
      label: currentLang === 'en' ? 'Lost passport abroad' : 'Perte de passeport à l’étranger',
      query: currentLang === 'en' ? 'I lost my Congolese passport abroad. What should I do?' : 'J’ai perdu mon passeport congolais à l’étranger. Quelle est la procédure ?',
      response: currentLang === 'en'
        ? "Immediately request a police loss declaration in the country where you reside, then contact the nearest DRC Embassy/Consulate to obtain a biometric Emergency Travel Certificate (Laissez-Passer) interconnected with DGM central databases."
        : "Effectuez immédiatement une déclaration de perte auprès de la police locale du pays de séjour, puis sollicitez auprès de l'Ambassade ou du Consulat de RDC le plus proche un Tenant-Lieu de Passeport (Laissez-Passer biométrique d'urgence) vérifié par la DGM.",
      actionTarget: 'contacts'
    }
  ];

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'À l’instant'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let botAnswer = currentLang === 'en'
        ? "Your query has been logged by the DGM 24/7 Operations Desk. For immediate assistance with consular fees, biometric bookings, or document verification, use our dedicated portal tools."
        : "Votre requête a été prise en compte par la cellule d'assistance DGM. Pour toute démarche officielle, nos officiers vous recommandent d'utiliser les téléprocédures certifiées et d'éviter tout intermédiaire non officiel.";

      // Check for prompt matches
      const matchedPrompt = quickPrompts.find(p => query.toLowerCase().includes(p.label.toLowerCase()) || p.query === query);
      if (matchedPrompt) {
        botAnswer = matchedPrompt.response;
      } else if (query.toLowerCase().includes('visa') || query.toLowerCase().includes('prix') || query.toLowerCase().includes('tarif') || query.toLowerCase().includes('frais')) {
        botAnswer = "Les droits de chancellerie sont fixés par arrêté ministériel : E-Visa Tourisme 30 jours (150 USD), E-Visa Affaires 90 jours (250 USD), Visa Transit (70 USD). Tout paiement donne lieu à une quittance numérique DGM avec code QR officiel.";
      } else if (query.toLowerCase().includes('passeport')) {
        botAnswer = "La demande de passeport biométrique ordinaire requiert un rendez-vous préalable en ligne pour la capture des empreintes et de la photo conforme OACI. Délai moyen de délivrance : 72 heures ouvrables.";
      } else if (query.toLowerCase().includes('fraude') || query.toLowerCase().includes('argent') || query.toLowerCase().includes('corrupt') || query.toLowerCase().includes('police')) {
        botAnswer = "Alerte Anti-Fraude DGM : Aucun agent de la DGM n'est autorisé à percevoir des espèces sans délivrance immédiate d'une quittance officielle numérotée. Utilisez notre onglet 'Signalement Fraude' pour alerter l'Inspection Générale.";
      }

      const officerMsg: Message = {
        id: `off-${Date.now()}`,
        sender: 'officer',
        text: botAnswer,
        timestamp: 'À l’instant',
        badge: 'OFFICIER DGM ASSISTANCE'
      };

      setMessages(prev => [...prev, officerMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleWhistleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whistleReport.description.trim()) return;

    const ticket = `FRAUD-DGM-${Math.floor(100000 + Math.random() * 900000)}`;
    setWhistleReport(prev => ({
      ...prev,
      submitted: true,
      ticketNumber: ticket
    }));
  };

  const handleResetWhistle = () => {
    setWhistleReport({
      borderPost: 'Kasumbalesa',
      incidentType: 'Tentative d’extorsion ou pot-de-vin',
      description: '',
      anonymous: true,
      contactInfo: '',
      submitted: false,
      ticketNumber: ''
    });
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40 no-print flex flex-col items-end gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-3 px-4 py-3 bg-[#002147] hover:bg-[#003366] text-white rounded-full shadow-2xl border-2 border-[#D4AF37] transition-all transform hover:scale-105 cursor-pointer"
          title="Assistance 24/7 DGM & Signalement Fraude"
        >
          <div className="relative">
            <Headphones className="w-5 h-5 text-[#D4AF37] animate-bounce" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#002147] animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#002147]" />
          </div>
          
          <div className="text-left hidden sm:block">
            <div className="text-[11px] font-extrabold uppercase tracking-wider font-mono-code text-[#D4AF37]">
              Assistance DGM 24/7
            </div>
            <div className="text-[10px] text-slate-200">
              Service Client & Anti-Fraude
            </div>
          </div>

          <div className="bg-emerald-600/30 text-emerald-300 text-[10px] font-mono-code px-2 py-0.5 rounded-full border border-emerald-400/40">
            EN LIGNE
          </div>
        </button>
      </div>

      {/* Instant Support Drawer / Modal */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 z-50 w-full sm:w-[440px] h-full sm:h-[640px] max-h-[92vh] bg-white sm:rounded-2xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden animate-fadeIn text-left">
          
          {/* Header */}
          <div className="bg-[#002147] text-white p-4 flex items-center justify-between border-b-2 border-[#D4AF37]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-900 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm text-white">
                    Guichet Numérique DGM 24/7
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                </div>
                <p className="text-[10px] text-slate-300 font-mono-code">
                  Réponse instantanée • Officiers de permanence
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-blue-900/60 hover:bg-blue-800 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
                title="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 bg-slate-100 text-xs font-bold font-mono-code">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 transition cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-white text-[#002147] border-b-2 border-[#002147] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat Direct</span>
            </button>

            <button
              onClick={() => setActiveTab('whistleblower')}
              className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 transition cursor-pointer ${
                activeTab === 'whistleblower'
                  ? 'bg-white text-red-700 border-b-2 border-red-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
              <span>Signalement Fraude</span>
            </button>

            <button
              onClick={() => setActiveTab('hotlines')}
              className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 transition cursor-pointer ${
                activeTab === 'hotlines'
                  ? 'bg-white text-[#002147] border-b-2 border-[#002147] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
              <span>Numéros SOS</span>
            </button>
          </div>

          {/* Tab 1: Live Interactive Chat */}
          {activeTab === 'chat' && (
            <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
              
              {/* Officer Status Strip */}
              <div className="px-3.5 py-1.5 bg-blue-50 border-b border-blue-200 flex items-center justify-between text-[11px] text-[#002147]">
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-semibold">Cellule d’Assistance aux Voyageurs (24h/24)</span>
                </div>
                <span className="font-mono-code text-[10px] text-slate-500">
                  Temps de réponse: ~30s
                </span>
              </div>

              {/* Messages Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    {m.badge && (
                      <span className="text-[9px] font-bold font-mono-code text-[#002147] bg-blue-100/70 px-1.5 py-0.5 rounded mb-1 border border-blue-200">
                        {m.badge}
                      </span>
                    )}

                    <div
                      className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed shadow-xs ${
                        m.sender === 'user'
                          ? 'bg-[#002147] text-white rounded-tr-none'
                          : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                      }`}
                    >
                      <p>{m.text}</p>
                      <div
                        className={`text-[9px] mt-1 font-mono-code text-right ${
                          m.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {m.timestamp}
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs bg-white p-2.5 rounded-lg border border-slate-200 w-fit">
                    <Bot className="w-3.5 h-3.5 text-[#002147] animate-spin" />
                    <span>L'officier rédige une réponse officielle...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Actions Shortcuts */}
              <div className="p-2 bg-white border-t border-slate-200">
                <div className="text-[10px] font-bold font-mono-code text-slate-500 uppercase px-1 mb-1.5">
                  Questions fréquentes & Raccourcis :
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q.query)}
                      className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-[#002147] hover:border-blue-300 text-slate-700 text-[11px] border border-slate-200 transition text-left cursor-pointer flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                      <span>{q.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Posez votre question à un officier DGM..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendMessage();
                  }}
                  className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#002147] focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!inputText.trim()}
                  className="p-2.5 bg-[#002147] hover:bg-[#003366] disabled:opacity-40 text-white rounded-lg transition shadow-xs cursor-pointer flex items-center justify-center"
                  title="Envoyer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: Confidential Whistleblower & Anti-Fraud Submission */}
          {activeTab === 'whistleblower' && (
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              <div className="bg-red-50 border border-red-200 p-3 rounded-lg flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-red-900 uppercase font-mono-code">
                    Ligne Rouge Anti-Fraude & Tolérance Zéro
                  </h4>
                  <p className="text-[11px] text-red-800 leading-tight mt-0.5">
                    Signalez en toute confidentialité toute tentative de rançonnement, corruption, faux visa ou irrégularité aux postes frontières.
                  </p>
                </div>
              </div>

              {whistleReport.submitted ? (
                <div className="bg-white p-5 rounded-lg border border-emerald-400 text-center space-y-3 shadow-xs">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    Signalement Enregistré avec Succès
                  </h4>
                  <p className="text-xs text-slate-600">
                    Votre rapport a été transmis directement à l’Inspection Générale des Services de la DGM sous protocole chiffré.
                  </p>
                  
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-xs font-mono-code">
                    <span className="text-slate-500 block text-[10px]">Numéro de dossier confidentiel :</span>
                    <strong className="text-[#002147] text-sm">{whistleReport.ticketNumber}</strong>
                  </div>

                  <button
                    onClick={handleResetWhistle}
                    className="w-full py-2 bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold rounded transition cursor-pointer"
                  >
                    Déposer un autre signalement
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWhistleSubmit} className="bg-white p-4 rounded-lg border border-slate-200 space-y-3 shadow-xs text-xs">
                  <div>
                    <label className="block font-bold text-slate-800 mb-1">
                      Poste Frontière ou Direction concernée :
                    </label>
                    <select
                      value={whistleReport.borderPost}
                      onChange={(e) => setWhistleReport({ ...whistleReport, borderPost: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded font-mono-code focus:outline-none focus:border-[#002147]"
                    >
                      <option value="Kasumbalesa">Kasumbalesa (Haut-Katanga / Zambie)</option>
                      <option value="N’Djili">Aéroport N’Djili Kinshasa</option>
                      <option value="Beach Ngobila">Beach Ngobila (Kinshasa / Brazzaville)</option>
                      <option value="Goma">Goma Grande Barrière / Petite Barrière</option>
                      <option value="Matadi">Port Maritime de Matadi</option>
                      <option value="Ruzizi">Bukavu / Ruzizi I & II</option>
                      <option value="Zongo">Zongo (Sud-Ubangi / RCA)</option>
                      <option value="Autre">Autre service ou consulat</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-800 mb-1">
                      Type d’infraction observée :
                    </label>
                    <select
                      value={whistleReport.incidentType}
                      onChange={(e) => setWhistleReport({ ...whistleReport, incidentType: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-[#002147]"
                    >
                      <option value="Tentative d’extorsion ou pot-de-vin">Tentative d’extorsion ou pot-de-vin</option>
                      <option value="Délivrance de faux visa / faux récépissé">Délivrance de faux visa / faux récépissé</option>
                      <option value="Refus injustifié de passage régulier">Refus injustifié de passage régulier</option>
                      <option value="Comportement abusif ou non courtois">Comportement abusif ou non courtois</option>
                      <option value="Autre irrégularité grave">Autre irrégularité grave</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-800 mb-1">
                      Description précise des faits :
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Date, heure, matricule ou signalement de l'agent, montant exigé..."
                      value={whistleReport.description}
                      onChange={(e) => setWhistleReport({ ...whistleReport, description: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-[#002147]"
                      required
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="anonCheck"
                      checked={whistleReport.anonymous}
                      onChange={(e) => setWhistleReport({ ...whistleReport, anonymous: e.target.checked })}
                      className="rounded text-[#002147] focus:ring-0"
                    />
                    <label htmlFor="anonCheck" className="text-slate-700 cursor-pointer">
                      Garder mon identité <strong>100% anonyme</strong>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-red-700 hover:bg-red-800 text-white font-bold rounded shadow-xs transition flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Transmettre le Signalement Sécurisé</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Tab 3: Emergency Border Hotlines */}
          {activeTab === 'hotlines' && (
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-3">
              <div className="text-xs text-slate-600">
                Lignes directes d’urgence de la Direction Générale de Migration ouvertes 24h/24, 7j/7 pour les usagers et voyageurs :
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-[#002147] text-xs uppercase font-mono-code">
                    Cellule Centrale d’Urgence DGM Kinshasa
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">24H/24</span>
                </div>
                <div className="text-sm font-bold text-slate-900 font-mono-code">
                  +243 (0) 81 500 0000 / +243 (0) 89 500 0000
                </div>
                <p className="text-[11px] text-slate-500">
                  Assistance immédiate aux voyageurs, blocages aux frontières et urgences consulaires.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-red-800 text-xs uppercase font-mono-code">
                    Ligne Verte Anti-Corruption & Rançonnement
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-red-100 text-red-800 font-bold">GRATUIT</span>
                </div>
                <div className="text-sm font-bold text-red-700 font-mono-code">
                  112 (National) / +243 (0) 84 800 0000
                </div>
                <p className="text-[11px] text-slate-500">
                  Appel confidentiel direct à l'Inspection Générale de la Police des Frontières.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-[#002147] text-xs uppercase font-mono-code">
                    Poste Frontière Pilote Kasumbalesa (Fret & Transit)
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">DISPATCH</span>
                </div>
                <div className="text-sm font-bold text-slate-900 font-mono-code">
                  +243 (0) 82 400 1122
                </div>
                <p className="text-[11px] text-slate-500">
                  Permanence opérationnelle RN1, scanners de conteneurs et passage chauffeurs routiers.
                </p>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-[#002147] space-y-1">
                <div className="font-bold">Consigne aux voyageurs :</div>
                <p>Ne traitez jamais avec des intermédiaires informels ('kamikazes') aux abords des postes frontières. Exigez toujours un reçu officiel pour toute taxe légale.</p>
              </div>
            </div>
          )}

          {/* Footer Institutional Note */}
          <div className="p-2.5 bg-slate-100 border-t border-slate-200 text-center text-[10px] text-slate-500 font-mono-code">
            RÉPUBLIQUE DÉMOCRATIQUE DU CONGO • MINISTÈRE DE L'INTÉRIEUR & SÉCURITÉ
          </div>

        </div>
      )}
    </>
  );
};
