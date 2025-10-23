import React, { useMemo, useState } from "react";
import { CheckCircle2, ArrowRight, Building2, Globe2, Handshake, PiggyBank, Rocket, Target, LineChart, ShieldCheck, Trophy, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";


const tiers = [
  {
    name: "Referral Partner",
    icon: Handshake,
    blurb: "Introduce qualified schools. We handle demos, onboarding, and support.",
    details: ["15% commission on first-year subscription", "Optional 5% renewal bonus", "Quarterly review"],
    badge: "Low lift",
  },
  {
    name: "Reseller Partner",
    icon: Globe2,
    blurb: "Resell Edozzier subscriptions after certification. Build a recurring portfolio.",
    details: ["30% recurring margin", "Tier-1 support (after training)", "Territory optional"],
    badge: "Recurring",
  },
  {
    name: "Strategic Co-Branding",
    icon: Rocket,
    blurb: "Run joint webinars, workshops, and campaigns with Edozzier.",
    details: ["Shared campaign costs", "Shared leads & ROI", "Annual planning"],
    badge: "Awareness",
  },
  {
    name: "Agency Partner",
    icon: Target,
    blurb: "Be our marketing arm with KPIs and performance bonuses.",
    details: ["₦200k–₦500k monthly retainer", "15% commission on closed deals", "Renewal bonus optional"],
    badge: "Performance",
  },
  {
    name: "Regional Franchise",
    icon: Building2,
    blurb: "Exclusive representation in a country/region with revenue share.",
    details: ["40% of net recurring revenue", "Local team & investment", "High standards & reviews"],
    badge: "Exclusive",
  },
];

function Currency({ value }) {
  return <span>₦{value.toLocaleString()}</span>;
}

export default function PartnersPage() {
  const [avgSubscription, setAvgSubscription] = useState(1500000); // average first-year subscription per institution
  const [dealsPerQuarter, setDealsPerQuarter] = useState(3);
  const [renewalRate, setRenewalRate] = useState(0.85); // 85%
  const firstYearRate = 0.15; // 15% commission
  const renewalBonus = 0.05; // 5% optional renewal bonus

  const firstYearEarnings = useMemo(() => {
    const perDeal = avgSubscription * firstYearRate;
    return perDeal * dealsPerQuarter * 4; // annualized
  }, [avgSubscription, dealsPerQuarter]);

  const renewalEarnings = useMemo(() => {
    const renewedDeals = dealsPerQuarter * 4 * renewalRate;
    const perDealRenewal = avgSubscription * renewalBonus;
    return renewedDeals * perDealRenewal;
  }, [avgSubscription, dealsPerQuarter, renewalRate]);

  const total = firstYearEarnings + renewalEarnings;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded bg-[#0070C0]" />
            <div className="font-semibold">Edozzier Partner Program</div>
          </div>
          <nav className="hidden gap-6 md:flex">
            <a href="#tiers" className="hover:text-[#0070C0]">Tiers</a>
            <a href="#calculator" className="hover:text-[#0070C0]">Earnings</a>
            <a href="#why" className="hover:text-[#0070C0]">Why Edozzier</a>
            <a href="#faq" className="hover:text-[#0070C0]">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button className="bg-[#0070C0] hover:bg-[#005da0]" asChild>
              <a href="#apply">Become a Partner</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-linear-to-b from-white to-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Grow with Africa’s Education ERP.
              <span className="block text-[#0070C0]">Earn recurring income. Create lasting impact.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600">
              Edozzier helps institutions run academics, finance, HR, admissions, and operations in one platform. Partner with us to bring real transformation to schools — and build a recurring revenue stream.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="bg-[#0070C0] hover:bg-[#005da0]" asChild>
                <a href="#apply" className="flex items-center gap-2">Become a Partner <ArrowRight size={18} /></a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#tiers">Explore Tiers</a>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1"><ShieldCheck size={16}/> SaaS-first model</span>
              <span className="inline-flex items-center gap-1"><Trophy size={16}/> Renewal incentives</span>
              <span className="inline-flex items-center gap-1"><Users size={16}/> Africa-wide network</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="text-sm font-medium text-slate-500">What partners say</div>
              <blockquote className="mt-3 rounded-xl bg-slate-50 p-4 text-slate-700">
                “This platform is light years ahead.”
                <div className="mt-2 text-sm text-slate-500">Director of ICT, leading tertiary institution (Lagos)</div>
              </blockquote>
              <blockquote className="mt-3 rounded-xl bg-slate-50 p-4 text-slate-700">
                “Onboarding completed in two days. The team delivered.”
                <div className="mt-2 text-sm text-slate-500">Implementation Lead, Abuja</div>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y bg-white" id="how">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-2xl font-bold">How the Partner Program Works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><Rocket size={18}/> 1) Apply & Get Certified</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">Submit your details, complete a short brand/product orientation, and receive your partner badge.</CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><LineChart size={18}/> 2) Activate Campaigns</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">Use our co-branded assets to run webinars, demos, and outreach in your network and territory.</CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><PiggyBank size={18}/> 3) Earn Recurring Income</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">Receive commissions as schools subscribe and renew. Track performance with quarterly reviews.</CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-slate-50" id="tiers">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-2xl font-bold">Choose Your Partnership Path</h2>
          <p className="mt-2 max-w-2xl text-slate-600">From simple referrals to exclusive regional representation, pick the model that fits your strengths and growth plans.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tiers.map((t) => (
              <Card key={t.name} className="rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg"><t.icon size={18}/> {t.name}</CardTitle>
                    <span className="rounded-full bg-[#0070C0]/10 px-3 py-1 text-xs font-medium text-[#0070C0]">{t.badge}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700">{t.blurb}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {t.details.map((d) => (
                      <li key={d} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 flex-none" size={16}/><span>{d}</span></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="bg-white" id="calculator">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-2xl font-bold">Estimate Your Annual Earnings</h2>
          <p className="mt-2 max-w-2xl text-slate-600">Use the calculator to model first-year commissions and potential renewal bonuses (assuming 15% first-year + 5% renewal at your renewal rate).</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl">
              <CardContent className="space-y-4 pt-6">
                <div>
                  <Label htmlFor="avg">Average first-year subscription per institution (₦)</Label>
                  <Input id="avg" type="number" value={avgSubscription} onChange={(e)=>setAvgSubscription(Number(e.target.value || 0))} />
                </div>
                <div>
                  <Label htmlFor="deals">Deals per quarter</Label>
                  <Input id="deals" type="number" value={dealsPerQuarter} onChange={(e)=>setDealsPerQuarter(Number(e.target.value || 0))} />
                </div>
                <div>
                  <Label htmlFor="renewal">Renewal rate (%)</Label>
                  <Input id="renewal" type="number" value={Math.round(renewalRate*100)} onChange={(e)=>{
                    const v = Number(e.target.value || 0)/100; setRenewalRate(Math.max(0, Math.min(1, v)))
                  }} />
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardContent className="pt-6">
                <div className="space-y-2 text-slate-700">
                  <div className="flex items-center justify-between"><span>First-year commissions (15%)</span><strong><Currency value={firstYearEarnings} /></strong></div>
                  <div className="flex items-center justify-between"><span>Renewal bonus (5%)</span><strong><Currency value={renewalEarnings} /></strong></div>
                  <div className="mt-3 border-t pt-3 text-lg">
                    <div className="flex items-center justify-between"><span>Total projected annual earnings</span><strong><Currency value={total} /></strong></div>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">Estimates only. Actuals depend on pricing tiers, payment schedules, and contract terms.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why partner */}
      <section className="bg-slate-50" id="why">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-2xl font-bold">Why Partners Choose Edozzier</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[{icon:ShieldCheck,title:"SaaS-first, enterprise-ready",text:"Subscriptions with renewal incentives; optional on-prem for large projects."},{icon:LineChart,title:"Proven outcomes",text:"Institutions report faster onboarding and measurable operational gains."},{icon:Rocket,title:"Co-marketing support",text:"Webinars, events, and sales enablement kits to power your pipeline."},{icon:Users,title:"Africa-wide potential",text:"Priority in Nigeria with expansion to Ghana, Kenya, South Africa, Rwanda."},{icon:Handshake,title:"Transparent terms",text:"Fixed commissions, clear payout timelines, and quarterly reviews."},{icon:Trophy,title:"Premium brand",text:"Modern UI, reliable support, and a mission-driven story that resonates."}].map((f)=>(
              <Card key={f.title} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><f.icon size={18}/> {f.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600">{f.text}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-2xl font-bold">What Institutions Are Saying</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["This is light years away.", "Onboarding completed in two days.", "The platform simplifies academics, finance, and HR in one place."].map((q,i)=>(
              <Card key={i} className="rounded-2xl">
                <CardContent className="pt-6 text-slate-700">“{q}”<div className="mt-3 text-sm text-slate-500">Verified feedback</div></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50" id="faq">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl"><CardHeader><CardTitle>Is this a subscription (SaaS) model?</CardTitle></CardHeader><CardContent className="text-slate-600">Yes. Partners earn 15% on first-year subscriptions and may earn a 5% renewal bonus.</CardContent></Card>
            <Card className="rounded-2xl"><CardHeader><CardTitle>Can we handle billing as a reseller?</CardTitle></CardHeader><CardContent className="text-slate-600">Yes. Either Edozzier bills directly (you earn commission) or you bill clients and remit according to agreed margins.</CardContent></Card>
            <Card className="rounded-2xl"><CardHeader><CardTitle>Do you offer territory exclusivity?</CardTitle></CardHeader><CardContent className="text-slate-600">Exclusivity is available under the Regional Franchise model with performance requirements.</CardContent></Card>
            <Card className="rounded-2xl"><CardHeader><CardTitle>What support do partners receive?</CardTitle></CardHeader><CardContent className="text-slate-600">Enablement sessions, co-marketing kits, sales scripts, demo environments, and periodic product updates.</CardContent></Card>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section className="bg-white" id="apply">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">Apply to Become a Partner</h2>
              <p className="mt-2 max-w-prose text-slate-600">Tell us about your company, market focus, and how you plan to promote Edozzier. We’ll respond within 3–5 business days.</p>
              <ul className="mt-6 space-y-2 text-slate-700">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5" size={18}/> Certified partner badge</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5" size={18}/> Access to co-branded assets</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5" size={18}/> Quarterly growth reviews</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <Button asChild className="bg-[#0070C0] hover:bg-[#005da0]"><a href="mailto:partnerships@edozzier.com">Email partnerships@edozzier.com</a></Button>
                <Button variant="outline" asChild><a href="#calculator">Preview earnings</a></Button>
              </div>
            </div>
            <Card className="rounded-2xl">
              <CardContent className="space-y-4 pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Company Name</Label>
                    <Input placeholder="Your registered business" />
                  </div>
                  <div>
                    <Label>Contact Person</Label>
                    <Input placeholder="Full name" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" placeholder="you@company.com" />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input type="tel" placeholder="+234..." />
                  </div>
                </div>
                <div>
                  <Label>Country / Region</Label>
                  <Input placeholder="e.g., Nigeria, Ghana" />
                </div>
                <div>
                  <Label>Partnership Tier</Label>
                  <Input placeholder="Referral / Reseller / Strategic / Agency / Franchise" />
                </div>
                <div>
                  <Label>How will you promote Edozzier?</Label>
                  <Textarea placeholder="Tell us about your network, channels, and plan..." rows={5} />
                </div>
                <Button className="w-full bg-[#0070C0] hover:bg-[#005da0]">Submit Application</Button>
                <p className="text-center text-xs text-slate-500">By submitting, you agree to our Partner Terms and Privacy Policy.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
          <div className="text-sm text-slate-500">© {new Date().getFullYear()} Edozzier Limited. All rights reserved.</div>
          <div className="text-sm text-slate-600">SQI College of ICT, Ogbomoso, Oyo State, Nigeria · +2348103612630 · partnerships@edozzier.com</div>
        </div>
      </footer>
    </div>
  );
}
