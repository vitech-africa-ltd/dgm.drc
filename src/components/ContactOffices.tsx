import React, { useState } from 'react';
import { 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldAlert, 
  Search, 
  Send, 
  CheckCircle2,
  ExternalLink,
  LifeBuoy
} from 'lucide-react';
import { ContactOffice, Language } from '../types';
import { translations } from '../locales/translations';

interface ContactOfficesProps {
  offices: ContactOffice[];
  currentLang: Language;
}

export const ContactOffices: React.FC<ContactOfficesProps> = ({ offices, currentLang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [incidentSubmitted, setIncidentSubmitted] = useState(false);
  const [incidentRef, setIncidentRef] = useState('');

  const [incidentForm, setIncidentForm] = useState({
    fullName: '',
    phone: '',
    borderLocation: "Aéroport International de N'Djili (Kinshasa)",
    incidentType: 'Tentative d’arnaque / Faux document',
    details: ''
  });

  const t = translations[currentLang];

  const categories = [
    { key: 'All', label: 'Toutes les Délégations' },
    { key: 'Headquarters', label: 'Siège Central' },
    { key: 'Border Assistance', label: 'Assistance Frontières 24/7' },
    { key: 'Immigration Office', label: 'Directions Provinciales' },
    { key: 'Technical Support', label: 'Support E-Visa' },
    { key: 'Complaints', label: 'Inspection & Intégrité' }
  ];

  const getOfficeTitle = (o: ContactOffice) => {
    return (currentLang === 'en' ? o.titleEn : o.titleFr) || o.titleFr || '';
  };

  const filteredOffices = offices.filter(o => {
    const title = getOfficeTitle(o);
    const address = o.address || '';
    const email = o.email || '';
    const phone = o.phone || '';
    const category = o.category || '';

    const matchesSearch = 
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCat = selectedCategory === 'All' || o.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleIncidentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentForm.fullName || !incidentForm.details) return;

    const ref = `INC-DGM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setIncidentRef(ref);
    setIncidentSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>RÉSEAU DES DÉLÉGATIONS OFFICIELLES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.contactTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.contactSubtitle}
          </p>
        </div>

        {/* 2-Columns: Directory Grid vs Incident Report Hotline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 7 Columns: Offices Directory */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Filter Toolbar */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3 shadow-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Ville, délégation, adresse..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    {categories.map(c => (
                      <option key={c.key} value={c.key}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Offices List */}
            <div className="space-y-4">
              {filteredOffices.map(office => {
                const title = getOfficeTitle(office);

                return (
                  <div
                    key={office.id}
                    className="bg-white border border-slate-200 hover:border-[#002147] rounded-lg p-5 shadow-xs space-y-3 transition text-left"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-blue-50 text-[#002147] border border-blue-200">
                          {office.category}
                        </span>
                        <h3 className="text-base font-bold text-[#002147] mt-1">
                          {title}
                        </h3>
                        <div className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span>{office.address}</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono-code font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 shrink-0">
                        SERVICE ACTIF
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Phone className="w-3.5 h-3.5 text-[#002147] shrink-0" />
                        <a href={`tel:${office.phone}`} className="hover:text-[#002147] font-mono-code font-medium">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700">
                        <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <a href={`mailto:${office.email}`} className="hover:text-[#002147] font-medium truncate">
                          {office.email}
                        </a>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{office.operatingHours}</span>
                      </div>
                      {office.emergencyHotline && (
                        <span className="text-[10px] font-bold text-[#856404] font-mono-code bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          Urgence : {office.emergencyHotline}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right 5 Columns: Incident & Border Hotline Reporting */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6 shadow-xs space-y-6">
            
            <div className="border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-[#856404] font-bold text-xs font-mono-code uppercase">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>SIGNALEMENT D'INCIDENT TRANSFRONTALIER</span>
              </div>
              <h3 className="text-base font-extrabold text-[#002147] mt-1">
                Ligne Directe d'Inspection & Intégrité
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Signalez un abus, un dysfonctionnement aux frontières, un document suspect ou une urgence migratoire.
              </p>
            </div>

            {!incidentSubmitted ? (
              <form onSubmit={handleIncidentSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Nom Complet ou Anonyme *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Voyageur / Témoin ou Nom complet"
                    value={incidentForm.fullName}
                    onChange={(e) => setIncidentForm({ ...incidentForm, fullName: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Téléphone / Contact</label>
                  <input
                    type="tel"
                    placeholder="ex: +243 ..."
                    value={incidentForm.phone}
                    onChange={(e) => setIncidentForm({ ...incidentForm, phone: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 font-mono-code placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Poste Frontière Concerné *</label>
                  <select
                    value={incidentForm.borderLocation}
                    onChange={(e) => setIncidentForm({ ...incidentForm, borderLocation: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    <option value="Aéroport International de N'Djili (Kinshasa)">Aéroport International de N'Djili (Kinshasa)</option>
                    <option value="Poste Terrestre de Kasumbalesa (Haut-Katanga)">Poste Terrestre de Kasumbalesa (Haut-Katanga)</option>
                    <option value="Aéroport International de Goma (Nord-Kivu)">Aéroport International de Goma (Nord-Kivu)</option>
                    <option value="Port Fluvial Beach Ngobila (Kinshasa)">Port Fluvial Beach Ngobila (Kinshasa)</option>
                    <option value="Poste Terrestre de Ruzizi (Bukavu)">Poste Terrestre de Ruzizi (Bukavu)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Nature du Signalement *</label>
                  <select
                    value={incidentForm.incidentType}
                    onChange={(e) => setIncidentForm({ ...incidentForm, incidentType: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    <option value="Tentative d’arnaque / Faux document">Tentative d’arnaque / Faux document</option>
                    <option value="Demande de frais non réglementaires">Demande de frais non réglementaires</option>
                    <option value="Problème technique de passage E-Gate">Problème technique de passage E-Gate</option>
                    <option value="Urgence médicale ou détresse voyageur">Urgence médicale ou détresse voyageur</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Description des Faits *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Précisez la date, l'heure approximative et les circonstances..."
                    value={incidentForm.details}
                    onChange={(e) => setIncidentForm({ ...incidentForm, details: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Transmettre au Service d'Inspection Générale</span>
                </button>
              </form>
            ) : (
              <div className="p-4 rounded bg-emerald-50 border border-emerald-300 space-y-3 animate-fadeIn text-left">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs font-mono-code">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>SIGNALEMENT ENREGISTRÉ</span>
                </div>
                <p className="text-xs text-slate-600">
                  Votre rapport a été transmis confidentiellement à l'Inspection Générale de la DGM sous le numéro de suivi :
                </p>
                <div className="text-sm font-mono-code font-bold text-[#002147] bg-white p-2 rounded border border-slate-300">
                  {incidentRef}
                </div>
                <button
                  onClick={() => setIncidentSubmitted(false)}
                  className="text-xs text-[#002147] font-semibold hover:underline pt-2 cursor-pointer block"
                >
                  Déposer un autre signalement
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
