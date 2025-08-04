import React from "react";
import { Navbar } from "./Navbar";
import { Badge } from "./Badge";
import Image from "next/image";
import { Remaining } from "./Remaining";
import { Footer } from "./Footer";

export const Hero = () => {
  return (
    <div className="h-screen bg-gradient-to-b from-blue-100 to-transparent">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center pt-2">
        <div className="absolute inset-y-0 left-0 h-full w-px bg-neutral-300" />
        <div className="absolute inset-y-0 right-0 h-full w-px bg-neutral-300" />
        <Navbar />
        <Badge />
        <h1 className="leading- mt-10 text-center text-7xl font-medium tracking-tighter">
          Magically simplify <br />
          accounting and taxes
        </h1>
        <p className="mt-4 max-w-2xl text-center text-lg text-neutral-600">
          Automated bookkeeping, effortless tax filing, real-time insights.{" "}
          <br /> Set up in 10 mins. Back to building by 1:11pm.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="cursor-pointer rounded-lg bg-[#2162C6] px-4 py-2 font-bold text-white hover:bg-blue-600">
            Start free trial
          </button>
          <button className="tarnsition cursor-pointer rounded-lg px-4 py-2 font-bold duration-200 hover:bg-slate-300">
            Pricing <span className="px-0.5">&rarr;</span>
          </button>
        </div>
        <p className="mt-10 text-sm text-neutral-400">
          Currently for US-based Delaware C-Corps.
        </p>
        <div className="mt-8 h-px w-screen bg-neutral-300" />

        <Image
          src="/dashboard.webp"
          alt="dashboard-image"
          width={1000}
          height={1000}
          className="mt-8 w-full rounded-2xl border border-neutral-300 to-100% mask-b-from-10% object-cover object-left-top shadow-md"
        />

        <p className="text-md font-medium">Trusted by fast growing StartUp</p>

        <p className="mt-16 text-3xl font-bold tracking-tighter">
          Free your time to <span className="text-[#2162C6]">build</span>
        </p>

        <p className="my-4 max-w-2xl text-center text-gray-500">
          Your time as a founder is extremely valuable, don't waste it on emails
          or data entry. Set accounting on autopilot and replace QuickBooks +
          manual bookkeepers.
        </p>
        <div className="mt-8 h-px w-screen bg-neutral-300" />
        <div className="w-screen bg-neutral-200">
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
                “I used Quickbooks and bookkeepers but it was slow and clunky.
                Now Finta saves me time by auto-categorizing our transactions
                more accurately.”
              </p>
            </div>

            <div className="border-r-px flex">
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">
                  Auto-match transactions
                </h1>
                <p className="font-medium text-gray-500">
                  Bank transfers are automatically matched and reconciled
                  accurately in real-time.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">Automation rules</h1>
                <p className="font-medium text-gray-500">
                  Create powerful custom rules to automatically categorize and
                  tag transactions.
                </p>
              </div>
            </div>
          </div>

          <div className="relative -top-5 bg-white p-30">
            <p className="text-center text-4xl font-bold">
              Tax season with <span className="text-blue-600">zero stress</span>
            </p>
            <p className="py-2 text-center">
              Expert tax prep, filing, and dedicated support for year-round
              peace of mind.
            </p>
          </div>

          <div className="relative -top-10 mx-auto max-w-6xl rounded-t-xl border border-neutral-300 bg-neutral-50">
            <div className="border-r-px flex">
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">
                  Auto-match transactions
                </h1>
                <p className="font-medium text-gray-500">
                  Bank transfers are automatically matched and reconciled
                  accurately in real-time.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">Automation rules</h1>
                <p className="font-medium text-gray-500">
                  Create powerful custom rules to automatically categorize and
                  tag transactions.
                </p>
              </div>
            </div>

            <div className="h-full w-full border border-neutral-300 bg-neutral-300 p-30">
              <p className="text-3xl font-bold">
                “Finta filed our taxes and claimed $17,016 in credits. The
                process was easy with responsive support!”
              </p>
            </div>

            <div className="border-r-px flex">
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">LIVE CHAT</h1>
                <p className="font-medium text-gray-500">
                  Get quick, accurate, and personalized answers from Finta’s
                  experts to all your questions.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">
                  EXPERTISE & GUIDANCE
                </h1>
                <p className="font-medium text-gray-500">
                  Dedicated Slack channel for expert guidance on IRS notices,
                  compliance letters, and more.
                </p>
              </div>
            </div>
          </div>

          <div className="relative -top-10 bg-white p-30">
            <p className="text-center text-4xl font-bold">
              Insights for{" "}
              <span className="text-blue-600">smarter decisions</span>
            </p>
            <p className="py-2 text-center">
              Real-time dashboards and Slack alerts so you get answers and avoid
              surprises.
            </p>
          </div>

          <div className="relative -top-15 mx-auto max-w-6xl rounded-t-xl border border-neutral-300 bg-neutral-50">
            <div className="border-r-px flex">
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">
                  INVESTOR-READY METRICS
                </h1>
                <p className="font-medium text-gray-500">
                  Send investor updates with real-time access to cash, burn
                  rate, runway, and MRR.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-10">
                <h1 className="font-bold text-blue-600">
                  FLUCTUATION INSIGHTS
                </h1>
                <p className="font-medium text-gray-500">
                  Track monthly changes, identify anomalies, and uncover drivers
                  to revenue and expenses.
                </p>
              </div>
            </div>

            <div className="h-full w-full border border-neutral-300 bg-neutral-300 p-30">
              <p className="text-3xl font-bold">
                “Finta surfaces the exact numbers we need in real‑time. I can
                check the dashboard any day of the month, and it's ready.”
              </p>
            </div>

            <div className="flex flex-col items-center justify-center py-30">
              <h1 className="text-center text-4xl font-bold">
                See the <span className="text-blue-600">complete picture</span>
              </h1>
              <p className="mt-2">
                Seamlessly unify all of your financial data in one place and get
                the source of truth.
              </p>
            </div>

            <div className="inset-x-0 h-px w-full bg-neutral-300" />

            <div className="my-10 flex flex-col items-center justify-center">
              <p className="text-4xl font-bold">
                Built for{" "}
                <span className="text-blue-600">ambitious founders</span>
              </p>
              <p className="mt-2 mb-10 max-w-lg text-center">
                Finta is built for founders, not bookkeepers. No jargon,
                confusion, manual work, or stress. Just delightful software with
                expert services we wish we had ourselves.
              </p>

              <Badge />
            </div>
          </div>
        </div>
        <div className="relative w-screen items-center justify-center gap-4 bg-neutral-50">
          <div className="relative mx-auto my-10 max-w-6xl rounded-2xl bg-black px-60 py-40 text-center">
            <h1 className="text-4xl font-bold text-gray-100">
              Set up in 10 mins.
            </h1>
            <h1 className="text-4xl font-bold text-gray-100">
              Back to building by 4:35pm.
            </h1>
            <p className="my-2 text-gray-200">
              Built for founders who want to focus on their business, not their
              accounting.
            </p>
            <button className="cursor-pointer rounded-lg bg-[#2162C6] px-2 py-1 font-bold tracking-tight text-white shadow-lg shadow-black/20 text-shadow-md hover:bg-blue-600">
              Start free trial
            </button>
            <div className="absolute inset-x-0 bottom-0 mt-90 h-px w-full bg-neutral-300" />
          </div>
          {/* footer */}
          <div className="inset-x-0 mx-auto h-px max-w-6xl bg-neutral-300" />
          <div className="mx-auto mt-10 flex max-w-6xl items-center justify-between pb-16">
            <p>Copyright © Finta Platform Inc. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <h6>Terms and conditions</h6>
              <h6>Privacy policy</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
