import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, FileText, CreditCard, Briefcase, Download, Mail, ArrowRight, CheckCircle2, Lock, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NewAdultsMediaWebsite() {
  const products = [
    {
      title: "Credit Dispute Letter Pack",
      price: "$19",
      desc: "Ready-to-edit letters for inaccurate accounts, late payments, personal info errors, and collection disputes.",
      icon: FileText,
      features: ["CRA dispute letter", "Collection dispute letter", "Personal info deletion letter", "Late payment challenge"]
    },
    {
      title: "CFPB Complaint Template Kit",
      price: "$29",
      desc: "Strong complaint templates for credit bureaus, furnishers, collectors, and financial companies.",
      icon: ShieldCheck,
      features: ["CFPB complaint outline", "Evidence checklist", "Settlement request language", "Follow-up template"]
    },
    {
      title: "New Adult Money Starter Guide",
      price: "$12",
      desc: "Simple money, credit, and adult-life checklist for people trying to get organized fast.",
      icon: CreditCard,
      features: ["Budget starter sheet", "Debt priority checklist", "Credit report review guide", "Next-step action plan"]
    }
  ];

  const topics = [
    "Credit report errors",
    "Debt collectors",
    "CFPB complaints",
    "Budget basics",
    "Consumer rights",
    "Adult life organization"
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white text-black shadow-lg">
              <span className="text-lg font-black tracking-tight">NA</span>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em]">New Adults</p>
              <p className="text-xs text-white/50">Media</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#products" className="hover:text-white">Products</a>
            <a href="#how" className="hover:text-white">How It Works</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <Button className="rounded-2xl bg-white px-5 font-bold text-black hover:bg-white/90">
            Get Templates
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-6 py-24 md:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                <Star className="h-4 w-4" /> Real life. Real lessons. Real growth.
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
                Adult life doesn’t come with instructions.
                <span className="block text-white/55">We make the templates.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
                Download simple, powerful letters, checklists, and guides for credit disputes, debt collectors, CFPB complaints, money organization, and real adult-life problems.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button className="h-14 rounded-2xl bg-white px-8 text-base font-black text-black hover:bg-white/90">
                  Shop Letter Packs <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" className="h-14 rounded-2xl border-white/20 bg-transparent px-8 text-base font-bold text-white hover:bg-white hover:text-black">
                  Free Checklist
                </Button>
              </div>
              <p className="mt-5 text-xs text-white/45">
                Educational resources only. Not legal, financial, or credit repair advice.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <Card className="rounded-[2rem] border-white/10 bg-white/[0.04] shadow-2xl">
                <CardContent className="p-7 md:p-9">
                  <div className="rounded-[1.5rem] border border-white/10 bg-black p-6">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-white/45">Featured Kit</p>
                        <h2 className="mt-2 text-3xl font-black">Dispute Letter Bundle</h2>
                      </div>
                      <div className="rounded-2xl bg-white p-3 text-black">
                        <FileText className="h-7 w-7" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      {["Editable templates", "Simple instructions", "Evidence checklist", "Copy-and-paste sections"].map((item) => (
                        <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4">
                          <CheckCircle2 className="h-5 w-5 text-white" />
                          <span className="text-white/80">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                      <p className="text-sm text-white/50">Starting at</p>
                      <p className="mt-1 text-4xl font-black">$12–$29</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.03] px-6 py-8">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3">
            {topics.map((topic) => (
              <span key={topic} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70">
                {topic}
              </span>
            ))}
          </div>
        </section>

        <section id="products" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-white/45">Digital Products</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Start with what you need today.</h2>
              <p className="mt-5 text-white/65">These are built for people who need clear next steps without complicated language.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {products.map((product) => {
                const Icon = product.icon;
                return (
                  <Card key={product.title} className="rounded-[2rem] border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:bg-white/[0.07]">
                    <CardContent className="p-7">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-black text-white">{product.title}</h3>
                        <p className="text-2xl font-black text-white">{product.price}</p>
                      </div>
                      <p className="mt-4 leading-7 text-white/65">{product.desc}</p>
                      <div className="mt-6 space-y-3">
                        {product.features.map((feature) => (
                          <div key={feature} className="flex gap-3 text-sm text-white/70">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button className="mt-8 h-12 w-full rounded-2xl bg-white font-black text-black hover:bg-white/90">
                        <Download className="mr-2 h-4 w-4" /> Download Now
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how" className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
            {[
              { icon: Download, title: "1. Download", text: "Choose the letter pack, checklist, or guide that matches your situation." },
              { icon: FileText, title: "2. Customize", text: "Add your personal details, account information, dates, and supporting evidence." },
              { icon: Lock, title: "3. Send & Track", text: "Send it through the right channel and keep copies of everything for your records." }
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
                  <Icon className="mb-5 h-8 w-8" />
                  <h3 className="text-2xl font-black">{step.title}</h3>
                  <p className="mt-3 leading-7 text-white/65">{step.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-white p-8 text-black md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[1.4fr_0.6fr]">
              <div>
                <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-black/45">Free Starter</p>
                <h2 className="text-4xl font-black tracking-tight md:text-5xl">Get the free credit report review checklist.</h2>
                <p className="mt-5 max-w-2xl text-black/65">
                  Use it to spot inaccurate personal information, account dates, balances, collection issues, and reporting problems before sending any dispute.
                </p>
              </div>
              <Button className="h-14 rounded-2xl bg-black px-8 text-base font-black text-white hover:bg-black/85">
                Claim Free Checklist
              </Button>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 px-6 py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-black">New Adults Media</h2>
              <p className="mt-2 text-white/55">Money. Career. Life. Freedom.</p>
            </div>
            <a href="mailto:newadultsmedia@gmail.com" className="inline-flex items-center gap-3 rounded-2xl border border-white/10 px-5 py-4 text-white/80 hover:bg-white hover:text-black">
              <Mail className="h-5 w-5" /> newadultsmedia@gmail.com
            </a>
          </div>
          <div className="mx-auto mt-10 max-w-7xl text-xs leading-6 text-white/35">
            Disclaimer: New Adults Media provides educational templates and general information. We are not a law firm, credit repair organization, financial advisor, or substitute for professional advice. Results are not guaranteed.
          </div>
        </section>
      </main>
    </div>
  );
}
