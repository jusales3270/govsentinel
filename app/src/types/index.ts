export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'operator' | 'viewer';
  tenantId: string;
  avatar?: string;
}

export interface Alert {
  id: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  timestamp: Date;
  status: 'active' | 'analyzing' | 'resolved' | 'dismissed';
  department: string;
  assignedTo?: string;
  estimatedCost?: number;
  actionTaken?: string;
  resolvedAt?: Date;
  historicalContext?: string; // New field for memory recall
}

export interface TelemetryData {
  time: string;
  events: number;
  cases: number;
  incidents: number;
}

export interface SystemStatus {
  isOnline: boolean;
  eventsPerDay: number;
  averageLatency: number;
  accuracyRate: number;
  modelVersion: string;
  lastUpdate: Date;
}

export interface Agent {
  id: string;
  name: string;
  department: string;
  avatar: string;
  status: 'online' | 'deliberating' | 'offline';
  confidence: number;
  lastActivity: Date;
}

export interface CouncilDecision {
  id: string;
  alertId: string;
  consensus: number;
  recommendedAction: string;
  agents: { agentId: string; vote: 'approve' | 'reject' | 'abstain'; confidence: number }[];
  timestamp: Date;
  executed: boolean;
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  consumed: number;
  projected: number;
  color: string;
}

export interface BudgetData {
  categories: BudgetCategory[];
  totalAllocated: number;
  totalConsumed: number;
  totalProjected: number;
  estimatedSavings: number;
  avoidedIncidents: number;
}

export interface SentimentData {
  positive: number;
  neutral: number;
  negative: number;
  totalMentions: number;
  trend: 'up' | 'down' | 'stable';
}

export interface SocialChannel {
  id: string;
  name: string;
  platform: 'twitter' | 'instagram' | 'facebook' | 'phone';
  status: 'active' | 'inactive' | 'error';
  mentionCount: number;
  lastUpdate: Date;
}

export interface HeatmapZone {
  id: string;
  name: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  incidentCount: number;
  coordinates: { lat: number; lng: number };
  radius: number;
}

export interface CrisisMetrics {
  criticalAlerts: number;
  mediumAlerts: number;
  lowAlerts: number;
  inAnalysis: number;
  resolved24h: number;
  avgResponseTime: number;
  lastUpdate: Date;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  link?: string;
}

export interface ApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  requiresAuth: boolean;
  rateLimit: number;
}

export interface WebhookConfig {
  id: string;
  url: string;
  events: string[];
  active: boolean;
  secret?: string;
  lastDelivery?: Date;
  lastStatus?: 'success' | 'failed';
}
