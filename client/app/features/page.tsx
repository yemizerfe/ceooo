import Link from "next/link";
import type { Metadata } from "next";
import {
  Brain,
  BarChart3,
  Lightbulb,
  Wallet,
  FileText,
  FolderKanban,
  Users,
  CalendarClock,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features | CEOOO",
  description:
    "Explore CEOOO features: AI insights, decision making, financial tracking, project management and more.",
};

const features = [
  {
    href: "/features/ai-insights",
    title: "AI Insights",
    description:
      "Get daily briefs, risk alerts and opportunities generated from your company data.",
    icon: Brain,
  },
  {
    href: "/features/decision-making",
    title: "Decision Making",
    description:
      "Structure important decisions with AI analysis, options and clear next steps.",
    icon: Lightbulb,
  },
  {
    href: "/features/company-performance",
    title: "Company Performance",
    description:
      "Track KPIs, goals and progress across teams in one executive view.",
    icon: BarChart3,
  },
  {
    href: "/features/financial-tracking",
    title: "Financial Tracking",
    description:
      "Follow revenue, expenses and budgets with simple, live reports.",
    icon: Wallet,
  },
  {
    href: "/features/projectmanagemnet",
    title: "Project Management",
    description:
      "Plan projects, assign tasks and see what is on track or overdue.",
    icon: FolderKanban,
  },
  {
    href: "/features/notes-board",
    title: "Notes Board",
    description:
      "Capture meeting notes and turn them into summaries and action items.",
    icon: FileText,
  },
  {
    href: "/features/stackholderconnection",
    title: "Stakeholder Connection",
    description:
      "Keep investors, partners and advisors aligned with shared updates.",
    icon: Users,
  },
  {
    href: "/features/time-calendar",
    title: "Time & Calendar",
    description:
      "Manage meetings, deadlines and focus time in one calendar.",
    icon: CalendarClock,
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Everything a CEO needs, in one place
          </h1>
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
            CEOOO brings your decisions, finances, projects and team into a
            single workspace with AI support.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="group rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm hover:shadow-lg hover:border-blue-400 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-slate-300 mb-4">
                  {feature.description}
                </p>
                <span className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-300">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/signup"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Start free trial
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </main>
  );
}
