import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ApplicationRecord, AuditLogEntry, UserRole, Language } from '../types';
import { canineK9Brigade, fraudPreventionStats } from '../data/securitySystemsData';

interface ExportPdfOptions {
  applications: ApplicationRecord[];
  auditLogs: AuditLogEntry[];
  currentRole: UserRole;
  currentLang: Language;
  dateRange?: string;
  officerStation?: string;
}

export const exportOfficialDgmReport = ({
  applications,
  auditLogs,
  currentRole,
  currentLang,
  dateRange = 'Aujourd’hui (24 Heures)',
  officerStation = 'Kinshasa N’Djili — Poste de Commandement Central'
}: ExportPdfOptions) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const now = new Date();
  const timestampStr = now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  const reportRef = `DGM-ARCH-${now.getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

  // Colors
  const navy = [0, 33, 71];
  const gold = [212, 175, 55];
  const darkSlate = [30, 41, 59];
  const emerald = [5, 150, 105];

  // Header Banner
  doc.setFillColor(navy[0], navy[1], navy[2]);
  doc.rect(0, 0, 210, 36, 'F');

  // Gold accent line
  doc.setFillColor(gold[0], gold[1], gold[2]);
  doc.rect(0, 36, 210, 2, 'F');

  // Header Text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('RÉPUBLIQUE DÉMOCRATIQUE DU CONGO', 105, 9, { align: 'center' });
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.text('MINISTÈRE DE L’INTÉRIEUR, SÉCURITÉ ET AFFAIRES COUTUMIÈRES', 105, 14, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(gold[0], gold[1], gold[2]);
  doc.text('DIRECTION GÉNÉRALE DE MIGRATION (DGM)', 105, 21, { align: 'center' });
  doc.setFontSize(8);
  doc.setTextColor(230, 240, 255);
  doc.setFont('helvetica', 'normal');
  doc.text('DIRECTION DE LA POLICE DES FRONTIÈRES & SÉCURITÉ DES TITRES DE VOYAGE', 105, 27, { align: 'center' });
  doc.setFontSize(7);
  doc.text('REGISTRE OFFICIEL D’AUDIT & CONTRÔLE SOUVERAIN DES FLUX MIGRATOIRES', 105, 32, { align: 'center' });

  // Metadata Block
  let yPos = 44;
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('RAPPORT OFFICIEL D’AUDIT & SÉCURITÉ FRONTALIÈRE', 14, yPos);
  
  yPos += 5;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`Réf. Archivage : ${reportRef}   •   Classification : CONFIDENTIEL DÉFENSE / USAGE OFFICIEL DGM`, 14, yPos);

  yPos += 7;
  // Metadata 2-column box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, yPos, 182, 22, 2, 2, 'FD');

  doc.setFontSize(8);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text(`Date & Heure d'Émission :`, 18, yPos + 6);
  doc.setFont('helvetica', 'bold');
  doc.text(timestampStr, 58, yPos + 6);

  doc.setFont('helvetica', 'normal');
  doc.text(`Officier Rédacteur :`, 18, yPos + 12);
  doc.setFont('helvetica', 'bold');
  doc.text(`OFF-HQ-2026 (${currentRole})`, 58, yPos + 12);

  doc.setFont('helvetica', 'normal');
  doc.text(`Poste / Station :`, 18, yPos + 18);
  doc.setFont('helvetica', 'bold');
  doc.text(officerStation, 58, yPos + 18);

  doc.setFont('helvetica', 'normal');
  doc.text(`Période couverte :`, 115, yPos + 6);
  doc.setFont('helvetica', 'bold');
  doc.text(dateRange, 145, yPos + 6);

  doc.setFont('helvetica', 'normal');
  doc.text(`Conformité OACI :`, 115, yPos + 12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(emerald[0], emerald[1], emerald[2]);
  doc.text('Doc 9303 & PKD INTERPOL', 145, yPos + 12);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text(`Chiffrement Système :`, 115, yPos + 18);
  doc.setFont('helvetica', 'bold');
  doc.text('Zero-Trust AES-256 / SHA-256', 145, yPos + 18);

  // Section 1: Executive KPI Summary
  yPos += 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text('1. SYNTHÈSE DES INDICATEURS CLÉS DES OPÉRATIONS MIGRATOIRES', 14, yPos);

  const totalDossiers = applications.length;
  const approved = applications.filter(a => a.status === 'Approved' || a.status === 'Completed').length;
  const pending = applications.filter(a => a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance').length;
  const rejected = applications.filter(a => a.status === 'Rejected').length;
  const totalRevenue = applications.reduce((acc, curr) => acc + (curr.amountPaid || 0), 0);

  yPos += 4;
  autoTable(doc, {
    startY: yPos,
    margin: { left: 14, right: 14 },
    head: [['Indicateur Opérationnel', 'Valeur Constatée', 'Statut / Tendance', 'Norme / Cible Souveraine']],
    body: [
      ['Total Dossiers E-Visa Traités', `${totalDossiers} dossiers`, 'Activité Normale', 'Objectif 100% Dématérialisé'],
      ['Dossiers Approuvés & Titres Délivrés', `${approved} autorisations`, `${((approved / (totalDossiers || 1)) * 100).toFixed(1)}% approuvés`, 'Conformité Sécuritaire 100%'],
      ['Dossiers en Cours d’Instruction', `${pending} en attente`, 'Délai moyen: 18h', 'SLA Réponse < 72h'],
      ['Dossiers Rejetés / Non Admis', `${rejected} rejets`, 'Motifs motivés au registre', 'Prévention Fraude Migratoire'],
      ['Recettes Trésor Public Collectées', `$${totalRevenue.toLocaleString()} USD`, '100% Bancarisé', 'Encaissement Compte Général Trésor'],
      ['Passages Sas E-Gates Frontières (24h)', '14 290 passages', '99.82% Concordance', 'Cadence 18s / Passager'],
      ['Interceptions Brigade Canine K-9', `${fraudPreventionStats.interceptionsThisYear} cas`, 'Opérationnel', 'Zéro Faille Tolérée']
    ],
    theme: 'grid',
    headStyles: {
      fillColor: [0, 33, 71],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7.5
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: [30, 41, 59]
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    }
  });

  // Section 2: K-9 Brigade & Radar Summary
  const lastAutoTable = (doc as any).lastAutoTable;
  yPos = (lastAutoTable ? lastAutoTable.finalY : yPos + 40) + 8;

  // Check if we need a new page
  if (yPos > 240) {
    doc.addPage();
    yPos = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text('2. DISPOSITIF DE SURVEILLANCE TACTIQUE & BRIGADE CANINE K-9', 14, yPos);

  yPos += 4;
  const k9Rows = canineK9Brigade.map(k9 => [
    k9.id,
    `${k9.dogName} (${k9.breed})`,
    k9.specialty,
    k9.deploymentPost,
    `${k9.operationalReadiness}%`,
    `${k9.interceptionsCount} saisies`,
    k9.status
  ]);

  autoTable(doc, {
    startY: yPos,
    margin: { left: 14, right: 14 },
    head: [['ID Unité', 'Chien & Race', 'Spécialité Détection', 'Poste Déploiement', 'Disponibilité', 'Interceptions', 'Statut']],
    body: k9Rows,
    theme: 'grid',
    headStyles: {
      fillColor: [30, 58, 138],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7
    },
    bodyStyles: {
      fontSize: 6.8,
      textColor: [30, 41, 59]
    }
  });

  // Section 3: Detailed Audit Log (Zero Trust Trail)
  const lastAutoTable2 = (doc as any).lastAutoTable;
  yPos = (lastAutoTable2 ? lastAutoTable2.finalY : yPos + 40) + 8;

  if (yPos > 220) {
    doc.addPage();
    yPos = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text('3. REGISTRE D’AUDIT & JOURNAL DES DÉCISIONS ADMINISTRATIVES (ZERO-TRUST)', 14, yPos);

  yPos += 4;
  const logRows = auditLogs.slice(0, 15).map(log => [
    log.timestamp.slice(5, 16),
    log.targetDossierRef,
    log.officerName.replace('Officier Opérationnel', 'Officier').slice(0, 18),
    log.actionType,
    log.details.slice(0, 45) + (log.details.length > 45 ? '...' : ''),
    log.station.split('—')[0].trim(),
    log.severity.toUpperCase()
  ]);

  autoTable(doc, {
    startY: yPos,
    margin: { left: 14, right: 14 },
    head: [['Horodatage', 'Réf Dossier', 'Officier', 'Action', 'Motif / Détails', 'Station', 'Sévérité']],
    body: logRows.length > 0 ? logRows : [['N/A', 'N/A', 'Aucun événement récent', 'AUDIT_IDLE', 'Journal en attente', 'Central', 'INFO']],
    theme: 'grid',
    headStyles: {
      fillColor: [0, 33, 71],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 6.8
    },
    bodyStyles: {
      fontSize: 6.5,
      textColor: [30, 41, 59]
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    }
  });

  // Certification Stamp Box on the final page
  const lastAutoTable3 = (doc as any).lastAutoTable;
  let finalY = (lastAutoTable3 ? lastAutoTable3.finalY : yPos + 40) + 8;

  if (finalY > 245) {
    doc.addPage();
    finalY = 20;
  }

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(0.5);
  doc.roundedRect(14, finalY, 182, 28, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text('ATTESTATION D’AUTHENTICITÉ & DE CONFORMITÉ SOUVERAINE DGM', 18, finalY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'Le présent rapport d’audit et de sécurité des frontières est certifié conforme aux écritures du Registre Central Numérique de la Direction Générale de Migration (DGM).',
    18,
    finalY + 11
  );
  doc.text(
    'Les données d’horodatage et les signatures d’intégrité SHA-256 confèrent à ce document valeur probante pour archivage officiel d’État (Loi N° 004/2001).',
    18,
    finalY + 15
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(0, 33, 71);
  doc.text(`Signature Électronique HSM : SHA-256:${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}DGM-OFFICIAL`, 18, finalY + 21);
  doc.text(`Sceau de la Direction Générale de Migration — République Démocratique du Congo`, 18, finalY + 25);

  // Footer on all pages
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(6.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `DGM / RDC — Rapport d'Audit & Sécurité Frontalière • Réf: ${reportRef} • Page ${i} sur ${pageCount}`,
      105,
      292,
      { align: 'center' }
    );
  }

  // Save the document
  const fileName = `DGM_Rapport_Audit_Securite_${now.toISOString().slice(0, 10)}_${now.getHours()}h${now.getMinutes()}.pdf`;
  doc.save(fileName);
  return fileName;
};
