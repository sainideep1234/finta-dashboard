import Image from "next/image";
import React from "react";
import { Badge } from "./Badge";

export const Remaining = () => {
  return (
    <>
      <div className="relative -top-5 mx-auto max-w-6xl rounded-t-xl border border-neutral-300 bg-neutral-50">
        <div className="flex gap-10 p-20">
          <div className="flex flex-col justify-center">
            <h1 className="font-bold text-blue-600">Auto-categorization</h1>
            <p className="mt-2">
              Transactions are automatically categorized and reconciled
              accurately in real-time.
            </p>
          </div>
          <div className="w-full">
            <Image
              src="/dashboard.webp"
              alt="logo"
              width={300}
              height={400}
              className="w-full rounded-lg border border-neutral-300 object-cover"
            />
          </div>
        </div>

        <div className="h-full w-full border border-neutral-300 bg-neutral-300 p-30">
          <p className="text-3xl font-bold">
            “I used Quickbooks and bookkeepers but it was slow and clunky. Now
            Finta saves me time by auto-categorizing our transactions more
            accurately.”
          </p>
        </div>

        <div className="border-r-px flex">
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">Auto-match transactions</h1>
            <p className="font-medium text-gray-500">
              Bank transfers are automatically matched and reconciled accurately
              in real-time.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">Automation rules</h1>
            <p className="font-medium text-gray-500">
              Create powerful custom rules to automatically categorize and tag
              transactions.
            </p>
          </div>
        </div>
      </div>

      <div className="relative -top-5 bg-white p-30">
        <p className="text-center text-4xl font-bold">
          Tax season with <span className="text-blue-600">zero stress</span>
        </p>
        <p className="py-2 text-center">
          Expert tax prep, filing, and dedicated support for year-round peace of
          mind.
        </p>
      </div>

      <div className="relative -top-10 mx-auto max-w-6xl rounded-t-xl border border-neutral-300 bg-neutral-50">
        <div className="border-r-px flex">
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">Auto-match transactions</h1>
            <p className="font-medium text-gray-500">
              Bank transfers are automatically matched and reconciled accurately
              in real-time.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">Automation rules</h1>
            <p className="font-medium text-gray-500">
              Create powerful custom rules to automatically categorize and tag
              transactions.
            </p>
          </div>
        </div>

        <div className="h-full w-full border border-neutral-300 bg-neutral-300 p-30">
          <p className="text-3xl font-bold">
            “Finta filed our taxes and claimed $17,016 in credits. The process
            was easy with responsive support!”
          </p>
        </div>

        <div className="border-r-px flex">
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">LIVE CHAT</h1>
            <p className="font-medium text-gray-500">
              Get quick, accurate, and personalized answers from Finta’s experts
              to all your questions.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">EXPERTISE & GUIDANCE</h1>
            <p className="font-medium text-gray-500">
              Dedicated Slack channel for expert guidance on IRS notices,
              compliance letters, and more.
            </p>
          </div>
        </div>
      </div>

      <div className="relative -top-10 bg-white p-30">
        <p className="text-center text-4xl font-bold">
          Insights for <span className="text-blue-600">smarter decisions</span>
        </p>
        <p className="py-2 text-center">
          Real-time dashboards and Slack alerts so you get answers and avoid
          surprises.
        </p>
      </div>

      <div className="relative -top-15 mx-auto max-w-6xl rounded-t-xl border border-neutral-300 bg-neutral-50">
        <div className="border-r-px flex">
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">INVESTOR-READY METRICS</h1>
            <p className="font-medium text-gray-500">
              Send investor updates with real-time access to cash, burn rate,
              runway, and MRR.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-10">
            <h1 className="font-bold text-blue-600">FLUCTUATION INSIGHTS</h1>
            <p className="font-medium text-gray-500">
              Track monthly changes, identify anomalies, and uncover drivers to
              revenue and expenses.
            </p>
          </div>
        </div>

        <div className="h-full w-full border border-neutral-300 bg-neutral-300 p-30">
          <p className="text-3xl font-bold">
            “Finta surfaces the exact numbers we need in real‑time. I can check
            the dashboard any day of the month, and it's ready.”
          </p>
        </div>

        <div className="flex flex-col items-center justify-center py-30">
          <h1 className="text-center text-4xl font-bold">
            See the <span className="text-blue-600">complete picture</span>
          </h1>
          <p className="mt-2">
            Seamlessly unify all of your financial data in one place and get the
            source of truth.
          </p>
        </div>

        <div className="inset-x-0 h-px w-full bg-neutral-300" />

        <div className="my-10 flex flex-col items-center justify-center">
          <p className="text-4xl font-bold">
            Built for <span className="text-blue-600">ambitious founders</span>
          </p>
          <p className="mt-2 mb-10 max-w-lg text-center">
            Finta is built for founders, not bookkeepers. No jargon, confusion,
            manual work, or stress. Just delightful software with expert
            services we wish we had ourselves.
          </p>

          <Badge />
        </div>
      </div>

     
    </>
  );
};
