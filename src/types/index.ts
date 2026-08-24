export type Language = 'fr' | 'en' | 'ln' | 'sw';

export type UserRole = 
  | 'Super Administrator'
  | 'Migration Officer'
  | 'Border Officer'
  | 'Supervisor'
  | 'Finance Officer'
  | 'Content Manager'
  | 'Citizen / Traveler';

export type ApplicationStatus = 
  | 'Submitted'
  | 'Under Review'
  | 'Additional Information Required'
  | 'Security Clearance'
  | 'Approved'
  | 'Rejected'
  | 'Completed';

export type ServiceType = 
  | 'evisa_tourist'
  | 'evisa_business'
  | 'evisa_transit'
  | 'passport_biometric'
  | 'passport_renewal'
  | 'laissez_passer'
  | 'residence_temporary'
  | 'residence_permanent'
  | 'exit_visa'
  | 'work_authorization';

export interface ApplicationRecord {
  id: string;
  referenceNumber: string;
  applicantName: string;
  nationality: string;
  passportNumber: string;
  serviceType: ServiceType;
  serviceName: string;
  status: ApplicationStatus;
  submissionDate: string;
  lastUpdated: string;
  entryPort: string;
  amountPaid: number;
  currency: string;
  paymentMethod: 'Mobile Money' | 'Credit Card' | 'Treasury Transfer' | 'Pending';
  paymentStatus: 'Paid' | 'Pending' | 'Exempted';
  assignedOfficer?: string;
  rejectionReason?: string;
  notes?: string[];
  qrCodeToken?: string;
  validUntil?: string;
}

export interface BorderPost {
  id: string;
  name: string;
  code: string;
  type: 'Airport' | 'Land' | 'River' | 'Maritime' | 'E-Gate';
  province: string;
  neighboringCountry: string;
  coordinates: { lat: number; lng: number };
  status: 'Open 24/7' | 'Scheduled Hours' | 'Restricted' | 'Under Maintenance';
  operatingHours: string;
  availableServices: string[];
  eGatesInstalled: boolean;
  biometricReady: boolean;
  todayClearanceCount: number;
  averageProcessingTimeMin: number;
  contactEmergency: string;
  lastOfficialUpdate: string;
}

export interface NoticeBulletin {
  id: string;
  level: 'Urgent' | 'Alert' | 'Information' | 'Maintenance';
  titleFr: string;
  titleEn: string;
  date: string;
  summaryFr: string;
  summaryEn: string;
  detailsFr: string;
  detailsEn: string;
  effectiveUntil?: string;
}

export interface NewsArticle {
  id: string;
  category: 'Migration' | 'Border' | 'Visa' | 'Regulations' | 'Public Notice' | 'Security' | 'International Cooperation';
  titleFr: string;
  titleEn: string;
  date: string;
  author: string;
  summaryFr: string;
  summaryEn: string;
  contentFr: string;
  contentEn: string;
  image: string;
  readTimeMin: number;
  officialDecreeRef?: string;
}

export interface AppointmentRecord {
  id: string;
  referenceNumber: string;
  applicantName: string;
  serviceType: string;
  officeLocation: string;
  date: string;
  timeSlot: string;
  phone: string;
  email: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface VerifiedDocument {
  documentNumber: string;
  referenceCode: string;
  holderName: string;
  nationality: string;
  documentType: 'E-Visa' | 'Biometric Passport' | 'Residence Permit' | 'Border Clearance Slip';
  issueDate: string;
  expiryDate: string;
  issuingAuthority: string;
  issuingPost: string;
  status: 'VALID' | 'EXPIRED' | 'REVOKED' | 'INVALID';
  securitySeal: string;
  cryptographicSignature: string;
}

export interface FAQItem {
  id: string;
  category: 'Visa' | 'Border crossing' | 'Residence' | 'Travel documents' | 'Applications' | 'Appointments' | 'Payments' | 'Foreign nationals';
  questionFr: string;
  questionEn: string;
  answerFr: string;
  answerEn: string;
}

export interface ContactOffice {
  id: string;
  titleFr: string;
  titleEn: string;
  category: 'Headquarters' | 'Border Assistance' | 'Immigration Office' | 'Technical Support' | 'Complaints' | 'Emergency';
  address: string;
  phone: string;
  emergencyHotline?: string;
  email: string;
  operatingHours: string;
}

export type AuditActionType = 
  | 'APPROVE_VISA'
  | 'BULK_APPROVE_VISA'
  | 'BULK_REJECT_DOSSIER'
  | 'BULK_REQUEST_INFO'
  | 'REJECT_DOSSIER'
  | 'REQUEST_INFO'
  | 'BIOMETRIC_ENROLL'
  | 'SECURITY_CLEARANCE'
  | 'SECURITY_FLAG'
  | 'FEE_PAYMENT_CONFIRM'
  | 'DOCUMENT_REVOCATION'
  | 'DUTY_ASSIGNMENT_UPDATE'
  | 'SYSTEM_ACCESS_AUTH';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  officerId: string;
  officerName: string;
  officerRole: UserRole;
  actionType: AuditActionType;
  targetDossierRef: string;
  targetApplicant: string;
  details: string;
  station: string;
  ipAddress: string;
  integrityHash: string;
  severity: 'info' | 'success' | 'warning' | 'critical';
}

// Security Incident & Heatmap Types
export interface SecurityIncident {
  id: string;
  borderPostId: string;
  borderPostName: string;
  province: string;
  coordinates: { lat: number; lng: number };
  incidentType: 'FORGED_DOCUMENT' | 'CONTRABAND_SMUGGLING' | 'VISA_OVERSTAY' | 'INTERPOL_FLAG' | 'UNAUTHORIZED_CROSSING';
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  count24h: number;
  count7d: number;
  count30d: number;
  threatScore: number; // 0 - 100
  recentSummary: string;
  lastIncidentTime: string;
  trend: 'UP' | 'DOWN' | 'STABLE';
}

// Shift & Border Duty Assignment Types
export type ShiftType = 'SHIFT_A_MORNING' | 'SHIFT_B_EVENING' | 'SHIFT_C_NIGHT';

export type OfficerSpecialty = 
  | 'Biometric E-Gates'
  | 'Document Examination'
  | 'K-9 Canine Brigade'
  | 'Instruction & Clearance'
  | 'Counter-Trafficking Unit'
  | 'Supervision & Command';

export interface OfficerDutyProfile {
  id: string;
  officerCode: string;
  fullName: string;
  rank: 'Inspecteur Principal' | 'Officier Supérieur' | 'Agent de Contrôle' | 'Contrôleur Adjoint';
  specialty: OfficerSpecialty;
  assignedBorderPostId: string;
  assignedBorderPostName: string;
  isHighTrafficZone: boolean;
  currentShift: ShiftType;
  hoursWorkedPastWeek: number;
  lastShiftEndedAt: string; // ISO string
  hoursSinceLastShift: number;
  restPeriodStatus: 'ADEQUATE_REST' | 'MANDATORY_REST_ACTIVE' | 'FATIGUE_WARNING';
  mandatoryRestHoursRemaining: number;
  fatigueScore: number; // 0 to 100
  consecutiveDutyDays: number;
  status: 'ACTIVE_DUTY' | 'ON_MANDATORY_REST' | 'ROTATION_DUE' | 'ON_LEAVE';
  avatarUrl?: string;
}

export interface ShiftDutySchedule {
  id: string;
  date: string;
  shift: ShiftType;
  shiftLabel: string;
  shiftHours: string;
  borderPostId: string;
  borderPostName: string;
  zoneType: 'HIGH_TRAFFIC' | 'STANDARD_TRAFFIC' | 'RIVER_MARITIME';
  requiredOfficers: number;
  assignedOfficerIds: string[];
  supervisorId: string;
  status: 'FULL_STAFF' | 'UNDERSTAFFED' | 'ROTATION_ALERT';
}

// Audio System Settings
export interface AudioNotificationSettings {
  isMuted: boolean;
  volume: number; // 0.0 to 1.0
  playOnSecurityAlert: boolean;
  playOnNewApplication: boolean;
  playOnApproval: boolean;
}
