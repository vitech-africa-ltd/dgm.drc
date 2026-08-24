import React, { useState } from 'react';
import { 
  CalendarClock, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  Printer, 
  Calendar, 
  Building2, 
  ArrowRight, 
  ShieldCheck, 
  RotateCcw,
  QrCode
} from 'lucide-react';
import { OfficialQRCode } from './OfficialQRCode';
import { AppointmentRecord, Language } from '../types';
import { translations } from '../locales/translations';

interface AppointmentBookingProps {
  currentLang: Language;
}

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const [selectedService, setSelectedService] = useState('Capture Biométrique Passeport Ordinaire');
  const [selectedOffice, setSelectedOffice] = useState('Direction Générale Kinshasa Gombe (Siège Central)');
  const [selectedDate, setSelectedDate] = useState('2026-08-28');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('09:30 - 10:15');
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<AppointmentRecord | null>(null);

  const officesList = [
    'Direction Générale Kinshasa Gombe (Siège Central - 65 Bd du 30 Juin)',
    'Direction Provinciale du Haut-Katanga (Lubumbashi - Av. Kasa-Vubu)',
    'Direction Provinciale du Nord-Kivu (Goma - Rond-Point Tshukudu)',
    'Direction Provinciale du Sud-Kivu (Bukavu - Av. Patrice Lumumba)',
    'Direction Provinciale du Kongo-Central (Matadi - Centre Administratif)',
    'Centre Spécialisé Biométrie Aéroport International de N’Djili'
  ];

  const servicesList = [
    'Capture Biométrique Passeport Ordinaire',
    'Retrait de Passeport / Titre de Voyage Prêt',
    'Enregistrement Ressortissant Étranger & Carte Résident',
    'Entretien d’Enquête Établissement Permanent',
    'Régularisation Documentaire & Laissez-Passer'
  ];

  const timeSlots = [
    '08:30 - 09:15',
    '09:30 - 10:15',
    '10:30 - 11:15',
    '11:30 - 12:15',
    '13:30 - 14:15',
    '14:30 - 15:15',
    '15:30 - 16:15'
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !phone.trim()) {
      alert('Veuillez renseigner votre nom complet et votre numéro de téléphone.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedRef = `RDV-DGM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newApt: AppointmentRecord = {
        id: `apt-${Date.now()}`,
        referenceNumber: generatedRef,
        applicantName: applicantName.toUpperCase(),
        serviceType: selectedService,
        officeLocation: selectedOffice,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        phone: phone,
        email: email,
        status: 'Confirmed',
        createdAt: new Date().toISOString().split('T')[0]
      };

      setConfirmedAppointment(newApt);
      setIsSubmitting(false);
    }, 800);
  };

  const handleReset = () => {
    setConfirmedAppointment(null);
    setApplicantName('');
    setPhone('');
    setEmail('');
  };

  return (
    <section id="appointments" className="py-16 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <CalendarClock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>GUICHET DE RENDEZ-VOUS DGM</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.appointmentTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.appointmentSubtitle}
          </p>
        </div>

        {/* Appointment Card */}
        <div className="max-w-3xl mx-auto">
          {!confirmedAppointment ? (
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs space-y-6 text-left">
              <form onSubmit={handleBooking} className="space-y-4">
                
                {/* 1. Service */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                    1. Sélection du Service Administratif *
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    {servicesList.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* 2. Office */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                    2. Centre DGM / Délégation Provinciale *
                  </label>
                  <select
                    value={selectedOffice}
                    onChange={(e) => setSelectedOffice(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                  >
                    {officesList.map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                {/* 3. Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                      3. Date Souhaitée *
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                      4. Créneau Horaire Disponible *
                    </label>
                    <select
                      value={selectedTimeSlot}
                      onChange={(e) => setSelectedTimeSlot(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#002147] font-mono-code"
                    >
                      {timeSlots.map(ts => (
                        <option key={ts} value={ts}>{ts}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 4. Applicant Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Nom & Prénom *</label>
                    <input
                      type="text"
                      required
                      placeholder="ex: Jean-Marc TSHISEKEDI"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Numéro Téléphone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="ex: +243 81 234 5678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 font-mono-code placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1 font-mono-code">Adresse Email</label>
                    <input
                      type="email"
                      placeholder="ex: contact@domaine.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                    />
                  </div>
                </div>

                {/* Action Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Génération de la convocation officielle...</span>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                        <span>Confirmer le Rendez-vous & Obtenir la Convocation</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          ) : (
            /* Official Appointment Slip (Convocation DGM) */
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 rounded bg-emerald-50 border border-emerald-300 flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-600" />
                <div>
                  <h4 className="font-bold text-xs uppercase font-mono-code">RENDEZ-VOUS OFFICIEL CONFIRMÉ</h4>
                  <p className="text-[11px] text-slate-600">Un SMS et un e-mail de confirmation ont été transmis.</p>
                </div>
              </div>

              {/* Printable Card */}
              <div className="printable-document printable-convocation bg-slate-50 border-2 border-[#D4AF37] rounded-lg p-6 space-y-5">
                <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-[10px] font-bold text-[#856404] font-mono-code uppercase tracking-widest">
                      RÉPUBLIQUE DÉMOCRATIQUE DU CONGO • DGM
                    </div>
                    <h3 className="text-base font-extrabold text-[#002147] mt-0.5">
                      CONVOCATION OFFICIELLE DE RENDEZ-VOUS
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">RÉFÉRENCE CONVOCATION</span>
                    <span className="text-xs font-bold text-[#002147] font-mono-code bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {confirmedAppointment.referenceNumber}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Demandeur :</span>
                    <span className="font-bold text-slate-900 uppercase">{confirmedAppointment.applicantName}</span>
                  </div>

                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Objet du Rendez-vous :</span>
                    <span className="font-bold text-[#002147]">{confirmedAppointment.serviceType}</span>
                  </div>

                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Date Prévue :</span>
                    <span className="font-bold text-emerald-700 font-mono-code">{confirmedAppointment.date}</span>
                  </div>

                  <div className="bg-white p-3 rounded border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Créneau Horaire :</span>
                    <span className="font-bold text-slate-900 font-mono-code">{confirmedAppointment.timeSlot}</span>
                  </div>
                </div>

                {/* Appointment Information & Gatekeeper Fast-Scan QR Code */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded bg-white border border-slate-200 items-center">
                  <div className="md:col-span-1 flex justify-center">
                    <OfficialQRCode
                      value={JSON.stringify({
                        auth: "DGM_CONVOCATION",
                        ref: confirmedAppointment.referenceNumber,
                        applicant: confirmedAppointment.applicantName,
                        service: confirmedAppointment.serviceType,
                        date: confirmedAppointment.date,
                        time: confirmedAppointment.timeSlot,
                        office: confirmedAppointment.officeLocation,
                        status: "SCHEDULED"
                      })}
                      size={105}
                      level="H"
                      title="Contrôle Accès DGM"
                      badgeLabel="SAS CONVOCATION • PKI"
                      description="Scannez pour valider l'entrée au centre de capture"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2 text-xs">
                    <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-xs">
                      <span className="text-[10px] text-slate-500 font-mono-code block mb-0.5 font-semibold">Lieu de Présentation :</span>
                      <span className="font-bold text-slate-800">{confirmedAppointment.officeLocation}</span>
                    </div>

                    <div className="bg-blue-50 p-3 rounded border border-blue-200 text-[11px] text-blue-950 space-y-1">
                      <div className="font-bold text-[#002147] uppercase font-mono-code">Consignes d'Accueil Biométrique :</div>
                      <p>1. Présentez-vous 15 minutes avant le créneau horaire muni de cette convocation imprimée ou sur smartphone.</p>
                      <p>2. Présentez le code QR aux agents de sécurité du sas d'accès pour enregistrement biométrique immédiat.</p>
                      <p>3. Munissez-vous des pièces originales requises (acte d'état civil, preuve de paiement bancaire).</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2 no-print">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 py-2.5 rounded bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs transition flex items-center justify-center gap-2 border border-slate-300 shadow-xs cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#002147]" />
                    <span>Imprimer la Convocation</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="flex-1 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-[#D4AF37]" />
                    <span>Prendre un Autre Rendez-vous</span>
                  </button>
                </div>

              </div>

            </div>
          )}
        </div>

      </div>
    </section>
  );
};
