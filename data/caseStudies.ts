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
    id: 'enterprise-campus-bengaluru',
    slug: 'enterprise-campus-bengaluru',
    title: 'Enterprise campus, Bengaluru',
    industry: 'Global Technology / Services',
    location: 'Bangalore',
    solution: 'Offsite Centralized Dishwashing',
    description: 'Offsite dishwashing for a Bengaluru campus: 30% lower dishwashing cost and 9 lakh litres of water saved a year.',
    challenge: 'High dishwashing costs and water use from running dishwashing in-house',
    result: 'Lower dishwashing cost, less water used and less waste',
    approach: 'Moved the campus to offsite dishwashing with InfinityBox: used items are collected, washed at our own facility and returned clean.',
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
        label: 'Water Saved',
        value: '9 lakh',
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
    id: 'multi-site-enterprise',
    slug: 'multi-site-enterprise',
    title: 'Multi-site enterprise, 13 locations',
    industry: 'Global Technology & Services',
    location: '13 locations',
    solution: 'Offsite dishwashing across 13 locations',
    description: 'Offsite dishwashing across 13 locations, reducing costs and water use.',
    challenge: 'Running dishwashing consistently across 13 locations in India, with high water use',
    result: 'One dishwashing partner across 13 locations, with lower cost and water use',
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
        label: 'Water Saved',
        value: '15 lakh',
        subValue: 'litres annually',
        icon: Droplet,
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200',
      },
    ],
    secondaryMetrics: [],
    operationalScale: {
        locations: '13',
        employees: '25,000+',
        platesPerDay: '14,000',
        glassesPerDay: '50,000',
    },
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
  },

  // From page.tsx (Generic)
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
