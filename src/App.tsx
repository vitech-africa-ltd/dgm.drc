import React, { useState } from 'react';
import { Language, UserRole, ApplicationRecord, NoticeBulletin, AuditLogEntry } from './types';
import { 
  initialNotices, 
  initialBorderPosts, 
  initialApplications, 
  initialNews, 
  initialFAQs, 
  emergencyContactsList,
  initialAuditLogs
} from './data/mockData';

import { Header } from './components/Header';
import { UrgentNoticeBar } from './components/UrgentNoticeBar';
import { HeroSection } from './components/HeroSection';
import { MigrationServices } from './components/MigrationServices';
import { SmartBorderManagement } from './components/SmartBorderManagement';
import { BorderPostsMap } from './components/BorderPostsMap';
import { TravelerPortalWizard } from './components/TravelerPortalWizard';
import { OnlineApplicationWizard } from './components/OnlineApplicationWizard';
import { DocumentVerification } from './components/DocumentVerification';
import { ApplicationTracker } from './components/ApplicationTracker';
import { AppointmentBooking } from './components/AppointmentBooking';
import { NewsAndAlerts } from './components/NewsAndAlerts';
import { FAQSection } from './components/FAQSection';
import { ContactOffices } from './components/ContactOffices';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { InstantClientService } from './components/InstantClientService';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('fr');
  const [currentRole, setCurrentRole] = useState<UserRole>('Citizen / Traveler');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [selectedNoticeModal, setSelectedNoticeModal] = useState<NoticeBulletin | null>(null);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);

  // Persistent in-memory state for applications, audit trail, and administrative records
  const [applications, setApplications] = useState<ApplicationRecord[]>(initialApplications);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(initialAuditLogs);
  const [notices] = useState<NoticeBulletin[]>(initialNotices);
  const [borderPosts] = useState(initialBorderPosts);
  const [news] = useState(initialNews);
  const [faqs] = useState(initialFAQs);
  const [offices] = useState(emergencyContactsList);

  const handleToggleHighContrast = () => {
    setIsHighContrast(prev => !prev);
  };

  const handleAddAuditLog = (newLog: AuditLogEntry) => {
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'admin') {
      setIsAdminMode(true);
      setCurrentRole('Migration Officer');
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleAdmin = () => {
    const nextMode = !isAdminMode;
    setIsAdminMode(nextMode);
    if (nextMode) {
      setCurrentRole('Migration Officer');
      handleNavigate('admin');
    } else {
      setCurrentRole('Citizen / Traveler');
    }
  };

  const handleNewApplication = (newApp: ApplicationRecord) => {
    setApplications(prev => [newApp, ...prev]);
    
    // Automatically register audit trail event for new application
    const autoLog: AuditLogEntry = {
      id: `AUD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      officerId: 'SYS-PORTAL-AUTO',
      officerName: 'Système Téléprocédure E-Visa',
      officerRole: 'Citizen / Traveler',
      actionType: 'FEE_PAYMENT_CONFIRM',
      targetDossierRef: newApp.referenceNumber,
      targetApplicant: newApp.applicantName,
      details: `Dossier déposé en ligne avec succès pour ${newApp.serviceName}. Droits de chancellerie ${newApp.amountPaid} USD acquittés via ${newApp.paymentMethod}.`,
      station: `Portail Web Citoyen — Sas Numérique (${newApp.entryPort})`,
      ipAddress: '197.234.221.18 (Client)',
      integrityHash: `sha256:${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}f8a1b2c3d4e5f60718`,
      severity: 'info'
    };
    setAuditLogs(prev => [autoLog, ...prev]);
  };

  const handleUpdateApplicationStatus = (
    id: string, 
    newStatus: ApplicationRecord['status'], 
    notes?: string
  ) => {
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        return {
          ...app,
          status: newStatus,
          lastUpdated: new Date().toISOString().replace('T', ' ').slice(0, 16),
          notes: notes ? [...(app.notes || []), notes] : app.notes
        };
      }
      return app;
    }));
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${
      isHighContrast 
        ? 'high-contrast bg-black text-white selection:bg-yellow-400 selection:text-black' 
        : 'bg-[#F8FAFC] text-slate-900 selection:bg-[#002147] selection:text-white'
    }`}>
      {/* 1. Official Header with Multi-Language (FR, EN, LN, SW), High Contrast Mode & Role Access */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isAdminMode={isAdminMode}
        onToggleAdmin={handleToggleAdmin}
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        isHighContrast={isHighContrast}
        onToggleHighContrast={handleToggleHighContrast}
      />

      {/* 2. Urgent Official Bulletins & Security Notices Bar */}
      <UrgentNoticeBar
        notices={notices}
        currentLang={currentLang}
        onOpenNoticeModal={(n) => setSelectedNoticeModal(n || notices[0])}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 3. Hero Section with Interactive Border Visualizer */}
        <HeroSection
          currentLang={currentLang}
          onNavigate={handleNavigate}
        />

        {/* 4. Migration & Visa Services Catalog */}
        <MigrationServices
          currentLang={currentLang}
          onNavigate={handleNavigate}
        />

        {/* 5. Smart Border Management & E-Gates Showcase */}
        <SmartBorderManagement
          currentLang={currentLang}
        />

        {/* 6. Official Border Posts Interactive Map & Live Status */}
        <BorderPostsMap
          borderPosts={borderPosts}
          currentLang={currentLang}
        />

        {/* 7. Traveler Regulatory Portal & Dynamic Requirements Wizard */}
        <TravelerPortalWizard
          currentLang={currentLang}
          onNavigate={handleNavigate}
        />

        {/* 8. 7-Step Online Application Wizard with E-Payment */}
        <OnlineApplicationWizard
          currentLang={currentLang}
          onApplicationSubmitted={handleNewApplication}
          onNavigate={handleNavigate}
        />

        {/* 9. Official Document & E-Visa Verification */}
        <DocumentVerification
          currentLang={currentLang}
        />

        {/* 10. Live Application & Passport Tracking */}
        <ApplicationTracker
          applications={applications}
          currentLang={currentLang}
        />

        {/* 11. Digital Appointment Summons Scheduling */}
        <AppointmentBooking
          currentLang={currentLang}
        />

        {/* 12. Official Directives, Decrees & News */}
        <NewsAndAlerts
          news={news}
          currentLang={currentLang}
        />

        {/* 13. Institutional FAQ & Regulations Accordion */}
        <FAQSection
          faqs={faqs}
          currentLang={currentLang}
          onNavigate={handleNavigate}
        />

        {/* 14. Delegations Directory & Incident Hotline */}
        <ContactOffices
          offices={offices}
          currentLang={currentLang}
        />

        {/* 15. Administration & Border Command Center (Officer / Admin View) with Audit Trail */}
        {(isAdminMode || currentRole !== 'Citizen / Traveler') && (
          <AdminDashboard
            applications={applications}
            onUpdateApplicationStatus={handleUpdateApplicationStatus}
            currentRole={currentRole}
            currentLang={currentLang}
            auditLogs={auditLogs}
            onAddAuditLog={handleAddAuditLog}
          />
        )}
      </main>

      {/* 16. Institutional Footer */}
      <Footer
        currentLang={currentLang}
        onNavigate={handleNavigate}
      />

      {/* 17. Instant 24/7 Support & Anti-Fraud Whistleblower Widget */}
      <InstantClientService
        currentLang={currentLang}
        onNavigate={handleNavigate}
      />

      {/* Notice Bulletin Modal if triggered from ticker */}
      {selectedNoticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-lg p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#FFF9E6] text-[#856404] border border-[#F0D080]">
                {selectedNoticeModal.level.toUpperCase()}
              </span>
              <span className="text-xs text-slate-500 font-mono-code">{selectedNoticeModal.date}</span>
            </div>

            <h3 className="text-base font-bold text-[#002147] font-serif-official">
              {currentLang === 'en' ? selectedNoticeModal.titleEn : selectedNoticeModal.titleFr}
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              {currentLang === 'en' ? selectedNoticeModal.detailsEn : selectedNoticeModal.detailsFr}
            </p>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedNoticeModal(null)}
                className="px-5 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition cursor-pointer"
              >
                Compris / Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
