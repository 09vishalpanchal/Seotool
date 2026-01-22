export enum ToolType {
  DETECTOR = 'detector',
  HUMANIZER = 'humanizer',
  KEYWORDS = 'keywords',
  AUDIT = 'audit',
  IDEAS = 'ideas'
}

export interface KeywordData {
  keyword: string;
  volume: number;
  difficulty: number;
  cpc: number;
  intent: string;
}

export interface SeoAuditResult {
  score: number;
  titleCheck: string;
  metaDescCheck: string;
  headingStructure: string;
  keywordDensity: string;
  improvements: string[];
  goodPoints: string[];
}

export interface DetectionResult {
  aiScore: number;
  humanScore: number;
  verdict: string;
  analysis: string;
}

export interface ContentIdeasData {
  blogTitles: string[];
  userQuestions: string[];
  contentAngles: string[];
}

// --- New Auth & Subscription Types ---

export type PlanType = 'free' | 'monthly' | 'yearly';

export interface Subscription {
  plan: PlanType;
  isActive: boolean;
  startDate: string;
}

export interface UserUsage {
  auditCount: number; // For the "1 free audit" limit
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  password?: string; // In a real app, this would be hashed. Storing plain for demo simulation.
  isAdmin: boolean;
  subscription: Subscription;
  usage: UserUsage;
}
