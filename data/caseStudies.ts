import { LucideIcon, TrendingUp, Building2, CheckCircle2, Award, Zap, Target, DollarSign, Droplet, Leaf, Recycle, MapPin } from 'lucide-react';

export interface Metric {
  label: string;
  value: string;
  subValue?: string;
  unit?: string;
  icon: LucideIcon;
  color?: string;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  industry: string;
  location?: string;
  solution: string;
  description: string;
  challenge: string;
  approach?: string; // Some have approach, some have result text
  result?: string;
  primaryMetrics: Metric[];
  secondaryMetrics?: Metric[];
  impact?: string;
  gradient?: string;
  bgColor?: string;
  operationalScale?: Record<string, string>;
  infinityBoxInvestment?: string;
}

export const caseStudies: CaseStudy[] = [
  // From CaseStudiesSection.tsx (Detailed)
  {
    id: 'client-m',
    slug: 'client-m',
    title: 'Client M',
    industry: 'Global Technology / Services',
    location: 'Bangalore',
    solution: 'Offsite Centralized Dishwashing',
    description: 'Centralized offsite dishwashing operations delivering 30% OPEX reduction and significant Scope 2 & 3 emissions reduction.',
    challenge: 'High operational costs and rising Scope 2 & 3 emissions from inefficient decentralized dishwashing operations',
    result: 'Cost-efficient, centralized operations delivering measurable Scope 2 & 3 reduction',
    approach: 'Deployed centralized protocol management with real-time monitoring.',
    primaryMetrics: [
      {
        label: 'OPEX Reduction',
        value: '30%',
        subValue: 'of annual dishwashing operating cost',
        icon: DollarSign,
        color: 'from-emerald-500 to-teal-500',
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
      },
      {
        label: 'CO₂ Reduced',
        value: '200K+',
        subValue: 'kg annually (Scope 2 & 3)',
        icon: Leaf,
        color: 'from-emerald-500 to-teal-500',
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
      },
      {
        label: 'Water Saved',
        value: '900K',
        subValue: 'litres annually',
        icon: Droplet,
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200',
      },
    ],
    secondaryMetrics: [
      {
        label: 'Waste Reduced',
        value: '41,000',
        unit: 'kg',
        icon: Recycle,
      },
    ],
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
  {
    id: 'client-c',
    slug: 'client-c',
    title: 'Client C',
    industry: 'Global Technology & Services',
    location: 'Pan India',
    solution: 'Pan-India Operations',
    description: 'Standardized pan-India offsite dishwashing operations across 13 locations, reducing costs and environmental impact at scale.',
    challenge: 'Maintaining hygiene and sustainability standards across 13 pan-India locations with high waste and water consumption',
    result: 'Scalable, compliant pan-India operations delivering measurable Scope 2 & 3 reduction',
    primaryMetrics: [
      {
        label: 'Cost Savings',
        value: '15%',
        subValue: 'of annual dishwashing cost',
        icon: DollarSign,
        color: 'from-emerald-500 to-teal-500',
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
      },
      {
        label: 'CO₂ Reduced',
        value: '140K',
        subValue: 'kg annually (Scope 2 & 3)',
        icon: Leaf,
        color: 'from-emerald-500 to-teal-500',
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
      },
      {
        label: 'Water Saved',
        value: '1.5M',
        subValue: 'litres annually',
        icon: Droplet,
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200',
      },
    ],
    secondaryMetrics: [
        {
            label: 'Waste Diverted',
            value: '100K+',
            unit: 'kg',
            icon: Recycle,
        },
    ],
    operationalScale: {
        locations: '13',
        employees: '25,000+',
        platesPerDay: '14,000',
        glassesPerDay: '50,000',
        pickupFrequency: 'Twice-daily',
    },
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
  },

  // From page.tsx (Generic)
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
