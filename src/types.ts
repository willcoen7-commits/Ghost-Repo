export interface HackerProfile {
  ip: string;
  deviceType: string;
  os: string;
  location: string;
  latitude: number;
  longitude: number;
  riskScore: number;
  compromisedData: string[];
  lastActive: string;
  userISP: string;
  macAddress: string;
}

export interface DefenseSettings {
  sirenActive: boolean;
  sirenFrequency: number;
  sirenVolume: number;
  autoCaptureCamera: boolean;
  lockdownSimulated: boolean;
  autoEmailVictim: boolean;
  broadcastSocials: boolean;
  notifyCyberPolice: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  message: string;
  type: "info" | "warning" | "success" | "danger";
}
