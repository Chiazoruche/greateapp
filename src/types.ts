export interface IncomeOpportunity {
  title: string;
  description: string;
  earningPotential: string;
  marketDemand: string;
  difficulty: string;
  roeScore?: string;
  roeBreakdown?: string;
}

export interface TargetClient {
  category: string;
  whyTarget: string;
  whereToFind: string;
  outreachAngle: string;
}

export interface PricingTier {
  tier: string;
  localRate: string;
  internationalRate: string;
  deliverables: string;
  positioningTip: string;
}

export interface PortfolioTemplate {
  title: string;
  context: string;
  brief: string;
  keyElements: string[];
}

export interface MarketingPlan {
  channel: string;
  strategy: string;
  actionSteps: string[];
  outreachTemplate: string;
}

export interface ROEScoreCard {
  clientSourcingEffort: string;
  onboardingComplexity: string;
  deliveryLeverage: string;
  revisionsOverhead: string;
}

export interface ROEAnalysis {
  overallScore: string;
  effortDrivers: string[];
  returnDrivers: string[];
  automationPotential: string;
  scoreCard: ROEScoreCard;
}

export interface SkillBlueprint {
  skill: string;
  coachPersona: string;
  incomeOpportunities: IncomeOpportunity[];
  clientsToTarget: TargetClient[];
  pricingSuggestions: PricingTier[];
  portfolioTemplates: PortfolioTemplate[];
  marketingPlans: MarketingPlan[];
  roeAnalysis?: ROEAnalysis;
  createdAt?: string;
}

export type ResourceCategory = "all" | "checklist" | "contract" | "sop";

export interface ResourceVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  detail?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: "checklist" | "contract" | "sop";
  badge: string;
  description: string;
  readTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  nigeriaContextTip: string;
  tags: string[];
  checklistItems?: ChecklistItem[];
  variables?: ResourceVariable[];
  contentTemplate: string;
}

