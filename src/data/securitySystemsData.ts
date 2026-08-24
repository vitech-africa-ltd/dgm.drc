export interface BorderRadarUnit {
  id: string;
  name: string;
  type: 'Ground 3D' | 'Riverine & Coastal' | 'Drone Aerial UAV';
  location: string;
  rangeKm: number;
  coverage: string;
  status: 'ACTIVE_ONLINE' | 'CALIBRATING' | 'PATROL_AIRBORNE';
  detectedTargetsCount: number;
  frequency: string;
  capabilities: string[];
}

export interface BorderCameraUnit {
  id: string;
  name: string;
  location: string;
  type: 'Thermal PTZ 360' | 'Facial Biometric OACI' | 'ANPR / LAPI' | 'Night Vision IR';
  resolution: string;
  zoom: string;
  nightVisionDistanceM: number;
  aiFeatures: string[];
  status: 'STREAMING' | 'TRACKING_OBJECT' | 'ALERT_TRIGGERED';
  lastDetectedObject: string;
  confidenceScore: number;
}

export interface BorderScannerUnit {
  id: string;
  name: string;
  location: string;
  type: 'Cargo Container X-Ray (450kV)' | 'Baggage Dual-Energy RX' | 'Millimeter-Wave Body Scanner' | 'Vehicle Undercarriage Scanner';
  throughputPerHour: number;
  penetrationSteelMm: number;
  status: 'READY' | 'SCANNING' | 'ANOMALY_DETECTED';
  inspectedToday: number;
  anomaliesDetectedToday: number;
  certifiedStandards: string[];
}

export interface InfraredSensorZone {
  id: string;
  sectorName: string;
  borderPost: string;
  lengthMeters: number;
  beamType: 'Multi-Beam Active Infrared' | 'Buried Seismic Geophone' | 'LiDAR Laser Fence' | 'Smart Fibre-Optic Mesh';
  status: 'SECURE_ACTIVE' | 'BREACH_SIMULATED' | 'MAINTENANCE';
  falseAlarmRate: string;
  responseTimeMs: number;
  alertLevel: 'GREEN' | 'ORANGE' | 'RED';
}

export interface CanineK9Unit {
  id: string;
  dogName: string;
  breed: string;
  handlerOfficer: string;
  specialty: 'Explosives & Weaponry' | 'Narcotics & Smuggling' | 'Forged Travel Documents & Inks' | 'Undeclared Currency & Gold' | 'Protected Wildlife Trafficking';
  deploymentPost: string;
  operationalReadiness: number; // Percentage
  interceptionsCount: number;
  status: 'ON_PATROL' | 'STANDBY_ALERT' | 'TRAINING_REFRESH';
  awards: string;
}

export const borderRadarUnits: BorderRadarUnit[] = [
  {
    id: 'RAD-KAS-01',
    name: 'Radar 3D Surveillance Terrestre Kasumbalesa',
    type: 'Ground 3D',
    location: 'Kasumbalesa (Haut-Katanga / Frontière Zambie)',
    rangeKm: 45,
    coverage: 'Zone transfrontalière et corridors logistiques RN1',
    status: 'ACTIVE_ONLINE',
    detectedTargetsCount: 284,
    frequency: 'Bande X (9.4 GHz) Doppler Pulsé',
    capabilities: [
      'Poursuite automatique jusqu’à 400 cibles simultanées',
      'Filtrage avancé des échos de sol (Clutter Reduction)',
      'Détection piétons clandestins, véhicules et convois nocturnes',
      'Asservissement automatique des caméras thermiques'
    ]
  },
  {
    id: 'RAD-FLV-02',
    name: 'Radar Fluvial Côtière Beach Ngobila & Pool Malebo',
    type: 'Riverine & Coastal',
    location: 'Kinshasa / Beach Ngobila (Frontière Congo-Brazzaville)',
    rangeKm: 25,
    coverage: 'Bassin du Fleuve Congo et navigation nocturne',
    status: 'ACTIVE_ONLINE',
    detectedTargetsCount: 89,
    frequency: 'Bande S / FMCW Haute Précision',
    capabilities: [
      'Identification AIS et détection d’embarcations non déclarées',
      'Surveillance 24/7 des pirogues rapides et barges fluviales',
      'Géoradar anti-franchissement hors couloirs conventionnels',
      'Interconnexion directe avec les vedettes de patrouille DGM'
    ]
  },
  {
    id: 'RAD-LAK-03',
    name: 'Radar Lacustre Kalemie & Lac Tanganyika',
    type: 'Riverine & Coastal',
    location: 'Kalemie / Moba (Tanganyika / Frontière Burundi & Tanzanie)',
    rangeKm: 50,
    coverage: 'Eaux territoriales du Lac Tanganyika',
    status: 'ACTIVE_ONLINE',
    detectedTargetsCount: 142,
    frequency: 'Bande X Maritime Haute Définition',
    capabilities: [
      'Surveillance des flux maritimes et lacustres transfrontaliers',
      'Cartographie en temps réel des trajectoires suspectes',
      'Alerte automatique en cas d’extinction du transpondeur'
    ]
  },
  {
    id: 'RAD-DRN-04',
    name: 'Flotte Drones UAV Surveillance Thermique DGM-Aero',
    type: 'Drone Aerial UAV',
    location: 'Goma / Grande Barrière (Nord-Kivu / Frontière Rwanda)',
    rangeKm: 35,
    coverage: 'Couloirs de montagne et frontière verte Ruzizi-Goma',
    status: 'PATROL_AIRBORNE',
    detectedTargetsCount: 37,
    frequency: 'Liaison satellite chiffrée AES-256',
    capabilities: [
      'Caméra optronique 4K + Capteur thermique FLIR 640x512',
      'Reconnaissance automatique des silhouettes par IA embarquée',
      'Autonomie de vol 6 heures avec recharge solaire hybride',
      'Relais vidéo haute résolution vers le Command Center'
    ]
  }
];

export const borderCameraUnits: BorderCameraUnit[] = [
  {
    id: 'CAM-TH-01',
    name: 'Tourelle Optronique Thermique 360° Kasumbalesa',
    location: 'Poste Frontière de Kasumbalesa — Secteur Fret Sud',
    type: 'Thermal PTZ 360',
    resolution: '4K Ultra-HD + Microbolomètre Infrarouge',
    zoom: 'Optique 45x / Numérique 16x',
    nightVisionDistanceM: 12000,
    aiFeatures: ['Détection de signature thermique humaine', 'Classification véhicules/piétons', 'Géo-tracking automatique'],
    status: 'STREAMING',
    lastDetectedObject: 'Convoi poids-lourds en attente de dédouanement',
    confidenceScore: 99.2
  },
  {
    id: 'CAM-BIO-02',
    name: 'Sas Biométrique E-Gates Caméra OACI N’Djili',
    location: 'Aéroport International de Kinshasa N’Djili (Débarquement)',
    type: 'Facial Biometric OACI',
    resolution: 'Full HD 1080p Capteur NIR (Near-Infrared)',
    zoom: 'Focale fixe dynamique asservie',
    nightVisionDistanceM: 5,
    aiFeatures: ['Comparaison faciale 3D vs Puce ICAO 9303', 'Détection de vivacité (Anti-Spoofing masque/écran)', 'Croisement liste rouge INTERPOL'],
    status: 'TRACKING_OBJECT',
    lastDetectedObject: 'Passager Vol AF890 — Authentification Réussie',
    confidenceScore: 99.8
  },
  {
    id: 'CAM-ANPR-03',
    name: 'Système LAPI / ANPR Reconnaissance Plaques Matadi',
    location: 'Port International de Matadi — Portique Ingress Véhicules',
    type: 'ANPR / LAPI',
    resolution: '4K Stroboscopique Infrarouge 120 FPS',
    zoom: 'Optique 20x Motorisé',
    nightVisionDistanceM: 80,
    aiFeatures: ['Lecture instantanée plaques SADC/CEMAC/RDC', 'Reconnaissance codes conteneurs ISO 6346', 'Contrôle vignette fiscale & carnet de passage'],
    status: 'STREAMING',
    lastDetectedObject: 'Tracteur routier semi-remorque N° 8832AB01/CD',
    confidenceScore: 98.9
  },
  {
    id: 'CAM-NV-04',
    name: 'Caméra Longue Portée Vision Nocturne Ruzizi II',
    location: 'Bukavu / Ruzizi II (Sud-Kivu / Frontière Rwanda)',
    type: 'Night Vision IR',
    resolution: 'Capteur CMOS Ultra Low-Light 0.0005 Lux',
    zoom: 'Optique 55x Laser Illuminator 500m',
    nightVisionDistanceM: 3500,
    aiFeatures: ['Éclairage laser infrarouge invisible 850nm', 'Alerte franchissement de ligne virtuelle', 'Stabilisation gyroscopique contre le vent'],
    status: 'STREAMING',
    lastDetectedObject: 'Surveillance berges de la rivière Ruzizi — RAS',
    confidenceScore: 97.5
  }
];

export const borderScannerUnits: BorderScannerUnit[] = [
  {
    id: 'SCN-CRG-01',
    name: 'Scanner Portique Conteneurs Haute Énergie 6 MeV Kasumbalesa',
    location: 'Kasumbalesa (RN1 Couloir Logistique)',
    type: 'Cargo Container X-Ray (450kV)',
    throughputPerHour: 35,
    penetrationSteelMm: 330,
    status: 'SCANNING',
    inspectedToday: 248,
    anomaliesDetectedToday: 3,
    certifiedStandards: ['IAEA Radiation Safety', 'WCO SAFE Framework', 'ISO 9001:2015 DGM']
  },
  {
    id: 'SCN-AIR-02',
    name: 'Scanner Bagages Double-Énergie X-Ray N’Djili',
    location: 'Aéroport N’Djili Kinshasa — Triage Bagages & Fret',
    type: 'Baggage Dual-Energy RX',
    throughputPerHour: 450,
    penetrationSteelMm: 38,
    status: 'READY',
    inspectedToday: 1840,
    anomaliesDetectedToday: 7,
    certifiedStandards: ['ICAO Annex 17', 'ECAC Standard 3', 'DGM Aviation Security']
  },
  {
    id: 'SCN-BDY-03',
    name: 'Scanner Corporel Ondes Millimétriques Non-Ionoyant',
    location: 'Goma International & Grande Barrière',
    type: 'Millimeter-Wave Body Scanner',
    throughputPerHour: 300,
    penetrationSteelMm: 0,
    status: 'READY',
    inspectedToday: 820,
    anomaliesDetectedToday: 1,
    certifiedStandards: ['Zero Radiation (Radiofréquence passive)', 'RGPD & Respect Intimité (Avatar neutre)']
  },
  {
    id: 'SCN-UND-04',
    name: 'Scanner Automatique Dessous de Châssis UVIS Matadi',
    location: 'Port de Matadi — Poste d’inspection Douane-Migration',
    type: 'Vehicle Undercarriage Scanner',
    throughputPerHour: 80,
    penetrationSteelMm: 15,
    status: 'READY',
    inspectedToday: 165,
    anomaliesDetectedToday: 0,
    certifiedStandards: ['Military Grade IP68', 'DGM Border Protocol 2026']
  }
];

export const infraredSensorZones: InfraredSensorZone[] = [
  {
    id: 'INF-SEC-01',
    sectorName: 'Secteur Alpha — Clôture Périmétrique Aéroport N’Djili',
    borderPost: 'Kinshasa N’Djili (Zone Aéronautique Réservée)',
    lengthMeters: 4800,
    beamType: 'Multi-Beam Active Infrared',
    status: 'SECURE_ACTIVE',
    falseAlarmRate: '< 0.01% (Filtre météo & petits animaux)',
    responseTimeMs: 80,
    alertLevel: 'GREEN'
  },
  {
    id: 'INF-SEC-02',
    sectorName: 'Secteur Bravo — Ligne Frontalière Verte Kasumbalesa',
    borderPost: 'Kasumbalesa (Périmètre hors-piste)',
    lengthMeters: 12500,
    beamType: 'Buried Seismic Geophone',
    status: 'SECURE_ACTIVE',
    falseAlarmRate: '< 0.05% (Algorithme d’empreinte sismique)',
    responseTimeMs: 120,
    alertLevel: 'GREEN'
  },
  {
    id: 'INF-SEC-03',
    sectorName: 'Secteur Charlie — Berges Riveraines Beach Ngobila',
    borderPost: 'Kinshasa Beach Ngobila (Frontière Fluviale)',
    lengthMeters: 2200,
    beamType: 'LiDAR Laser Fence',
    status: 'SECURE_ACTIVE',
    falseAlarmRate: '< 0.02%',
    responseTimeMs: 45,
    alertLevel: 'GREEN'
  },
  {
    id: 'INF-SEC-04',
    sectorName: 'Secteur Delta — Frontière Terrestre Goma / Gisenyi',
    borderPost: 'Goma Grande Barrière & Petite Barrière',
    lengthMeters: 6200,
    beamType: 'Smart Fibre-Optic Mesh',
    status: 'SECURE_ACTIVE',
    falseAlarmRate: '< 0.03%',
    responseTimeMs: 60,
    alertLevel: 'GREEN'
  }
];

export const canineK9Brigade: CanineK9Unit[] = [
  {
    id: 'K9-REX-01',
    dogName: 'Rex',
    breed: 'Berger Belge Malinois',
    handlerOfficer: 'Inspecteur Principal Mwamba J.',
    specialty: 'Forged Travel Documents & Inks',
    deploymentPost: 'Poste Frontière de Kasumbalesa',
    operationalReadiness: 98,
    interceptionsCount: 42,
    status: 'ON_PATROL',
    awards: 'Mérite National de la Police des Frontières 2025 (Détection passeports chimiquement altérés)'
  },
  {
    id: 'K9-MAX-02',
    dogName: 'Max',
    breed: 'Berger Allemand Lignée Travail',
    handlerOfficer: 'Sous-Commissaire Bakenge T.',
    specialty: 'Explosives & Weaponry',
    deploymentPost: 'Aéroport International de N’Djili Kinshasa',
    operationalReadiness: 100,
    interceptionsCount: 19,
    status: 'STANDBY_ALERT',
    awards: 'Certification OACI / INTERPOL K9 Sûreté Aéroportuaire'
  },
  {
    id: 'K9-LUNA-03',
    dogName: 'Luna',
    breed: 'Labrador Retriever',
    handlerOfficer: 'Adjudant-Chef Ilunga K.',
    specialty: 'Undeclared Currency & Gold',
    deploymentPost: 'Aéroport International de Goma & Grande Barrière',
    operationalReadiness: 96,
    interceptionsCount: 57,
    status: 'ON_PATROL',
    awards: 'Prix Spécial Lutte Anti-Blanchiment & Flux Financiers Illicites'
  },
  {
    id: 'K9-THOR-04',
    dogName: 'Thor',
    breed: 'Rottweiler Détection',
    handlerOfficer: 'Officier d’Immigration Kalala P.',
    specialty: 'Narcotics & Smuggling',
    deploymentPost: 'Port International de Matadi',
    operationalReadiness: 95,
    interceptionsCount: 34,
    status: 'ON_PATROL',
    awards: 'Diplôme d’Honneur de la Brigade Cynophile DGM 2026'
  },
  {
    id: 'K9-MAYA-05',
    dogName: 'Maya',
    breed: 'Épagneul Springer Anglais',
    handlerOfficer: 'Agent Spécialisé Bope N.',
    specialty: 'Protected Wildlife Trafficking',
    deploymentPost: 'Poste Fluvial Beach Ngobila Kinshasa',
    operationalReadiness: 97,
    interceptionsCount: 26,
    status: 'STANDBY_ALERT',
    awards: 'Partenariat CITES / DGM Protection Environnementale'
  }
];

export const fraudPreventionStats = {
  interceptionsThisYear: 1420,
  fraudAttemptRatePercent: 0.12,
  interpolHitsCleared: 489,
  k9ScansCompleted: 14280,
  scannerInspectionsTotal: 84200,
  infraredPerimeterAlertsZeroLoss: 99.98,
  systemUptimePercentage: 99.99
};
