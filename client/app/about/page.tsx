import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Target, Sparkles, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | CEOOO",
  description:
    "CEOOO is an AI executive workspace that helps leaders make faster, clearer decisions.",
};

const values = [
  {
    icon: Target,
    title: "Clarity first",
    description:
      "We turn scattered company data into short, clear briefs that leaders can act on.",
  },
  {
    icon: Sparkles,
    title: "AI that helps",
    description:
      "Our AI supports your judgment. You stay in control of every decision.",
  },
  {
    icon: ShieldCheck,
    title: "Your data stays yours",
    description:
      "We protect company information with secure storage and role-based access.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About CEOOO
          </h1>
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
            CEOOO is an AI executive workspace built for founders, CEOs and
            managers. It brings decisions, tasks, finances, meetings and
            company insights into one place, so leaders spend less time on
            reports and more time on the work that matters.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {value.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-slate-300">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-10 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to lead with clarity?
          </h2>
          <p className="text-blue-100 mb-6">
            Try CEOOO free and see your first AI brief today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/signup"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-blue-600 font-semibold hover:bg-blue-50 transition-colors"
            >
              Get started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="/contact-sales"
              className="inline-flex items-center px-6 py-3 rounded-xl border border-white/60 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Contact sales
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
