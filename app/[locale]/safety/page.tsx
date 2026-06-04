import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/common/PageHero";
import { ImageStrip } from "@/components/common/ImageStrip";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/motion-reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import {
  AlertTriangle,
  HardHat,
  HeartPulse,
  ShieldAlert,
  Shield,
  Radio,
  Siren,
  ClipboardCheck,
} from "lucide-react";
import Image from "next/image";

export default async function SafetyPage() {
  const t = await getTranslations("pages.safety");

  return (
    <main className="flex-1 bg-white">
      <PageHero
        title={t("title")}
        description={t("description")}
        label="Safety Excellence"
        imageId="heroSafety"
      />

      {/* Stats */}
      <section className="bg-accent py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-10">
            {t("statsTitle")}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "0", label: "Lost Time Injuries" },
              { value: "100%", label: "HSE Compliance" },
              { value: "100%", label: "Audits Passed" },
              { value: "24/7", label: "Safety Desk" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-black text-primary italic">{stat.value}</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-primary/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety First Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col-reverse lg:flex-row lg:items-center gap-16">
            <Reveal direction="left" delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div className="relative aspect-4/3 rounded-sm overflow-hidden shadow-xl border border-border bg-gray-100">
                  <Image src="/assets/images/safety_briefing_1780042042561.png" alt="Safety briefing" fill className="object-cover" />
                </div>
                <div className="relative aspect-4/3 rounded-sm overflow-hidden shadow-xl border border-border bg-gray-100 sm:mt-8">
                  <PlaceholderImage id="ppe" alt="PPE compliance" fill />
                </div>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="space-y-6 lg:max-w-xl">
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
                  {t("safetyFirstTitle")}
                </h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  {t("safetyFirstDescription")}
                </p>
                <div className="pt-6 grid grid-cols-2 gap-6 border-t border-border">
                  <div>
                    <p className="text-4xl font-black text-accent">0</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-2">Lost Time Injuries</p>
                  </div>
                  <div>
                    <p className="text-4xl font-black text-accent">100%</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-2">HSE Compliance</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Zero harm */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <PlaceholderImage id="safety" alt="" fill className="opacity-30" />
        </div>
        <div className="absolute inset-0 bg-primary/92" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
          <Reveal direction="up">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Shield className="h-12 w-12 text-accent mx-auto" />
              <h2 className="font-heading text-3xl font-black uppercase tracking-tight">{t("zeroHarmTitle")}</h2>
              <div className="h-1.5 w-24 bg-accent mx-auto" />
              <p className="text-lg text-white/75 font-medium leading-relaxed">{t("zeroHarmDescription")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Safety Pillars */}
      <section className="bg-surface-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
              {t("pillarsTitle")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto" />
          </div>

          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: HardHat, title: "PPE Compliance", desc: "Mandatory protective equipment for all site personnel.", img: "ppe" as const },
                { icon: AlertTriangle, title: "Risk Assessment", desc: "Comprehensive job safety analysis before every project.", img: "safety" as const },
                { icon: ShieldAlert, title: "Equipment Safety", desc: "Strict maintenance schedules and pre-operation checks.", img: "maintenance" as const },
                { icon: HeartPulse, title: "Health & Wellbeing", desc: "Ensuring our workforce is healthy and fit for duty.", img: "team" as const },
              ].map((item, idx) => (
                <StaggerItem key={idx}>
                  <div className="bg-white overflow-hidden border border-border hover:border-accent transition-all duration-300 group hover:-translate-y-2 h-full">
                    <div className="relative aspect-3/2 overflow-hidden">
                      <PlaceholderImage id={item.img} alt={item.title} fill className="group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-8">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-white mb-4 group-hover:bg-accent group-hover:text-primary transition-colors">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-black uppercase tracking-tight text-primary mb-3">{item.title}</h3>
                      <p className="text-gray-600 font-medium text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* HSE Management */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
              {t("hseTitle")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto" />
            <p className="text-gray-600 max-w-2xl mx-auto font-medium">{t("hseDescription")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Hazard identification & risk registers",
              "Permit-to-work and isolation controls",
              "Toolbox talks before every mobilization",
              "Incident reporting & root-cause analysis",
              "Management review & KPI tracking",
              "Continuous improvement audits",
            ].map((item, idx) => (
              <div key={item} className="flex gap-4 p-6 border border-border rounded-sm bg-gray-50 hover:border-accent transition-colors">
                <ClipboardCheck className="h-6 w-6 text-accent shrink-0" />
                <div>
                  <p className="text-[10px] font-black text-accent mb-1">0{idx + 1}</p>
                  <p className="font-bold text-sm uppercase tracking-tight text-primary">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Management */}
      <section className="bg-surface-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="space-y-6">
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
                  Risk Management & Route Planning
                </h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  Transporting abnormal loads requires meticulous planning to mitigate risks. Our engineering and logistics teams conduct thorough route surveys before any mobilization.
                </p>
                <ul className="space-y-3 mt-4 text-gray-700 font-medium">
                  <li className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-accent" /> Swept-path analysis for oversized cargo</li>
                  <li className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-accent" /> Road infrastructure and bridge capacity checks</li>
                  <li className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-accent" /> Weather and traffic pattern monitoring</li>
                  <li className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-accent" /> Coordination with local traffic authorities and escorts</li>
                </ul>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="grid grid-cols-1 gap-4">
                <div className="relative aspect-16/10 rounded-sm overflow-hidden border border-border shadow-md">
                  <Image src="/assets/images/safety_route_1780042059332.png" alt="Route survey" fill className="object-cover" />
                </div>
                <div className="relative aspect-16/10 rounded-sm overflow-hidden border border-border shadow-md">
                  <PlaceholderImage id="transport" alt="Convoy planning" fill />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Equipment safety */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative aspect-4/3 rounded-sm overflow-hidden border border-border shadow-xl">
                <PlaceholderImage id="fleet" alt="Equipment safety" fill />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="space-y-6">
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
                  {t("equipmentTitle")}
                </h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-gray-600 leading-relaxed font-medium">{t("equipmentDescription")}</p>
              </div>
            </Reveal>
          </div>
          <div className="mt-12">
            <ImageStrip
              columns={4}
              items={[
                { id: "machinery", alt: "Machinery checks" },
                { id: "maintenance", alt: "Maintenance" },
                { id: "construction", alt: "Site safety" },
                { id: "emergency", alt: "Emergency readiness" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Incident Response */}
      <section className="bg-primary py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-white">
              {t("emergencyTitle")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto" />
            <p className="text-white/70 max-w-2xl mx-auto">{t("emergencyDescription")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Radio, title: "24/7 Command Center", desc: "Continuous monitoring of all active projects and transport fleets." },
              { icon: Siren, title: "Rapid Deployment Teams", desc: "On-call safety officers and mechanics ready to dispatch immediately." },
              { icon: Shield, title: "Client Communication", desc: "Transparent, real-time updates provided to stakeholders during any event." },
            ].map((item, idx) => (
              <div key={idx} className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm rounded-sm hover:border-accent transition-colors text-center">
                <item.icon className="h-8 w-8 text-accent mx-auto mb-4" />
                <h4 className="font-bold uppercase tracking-tight text-accent mb-3">{item.title}</h4>
                <p className="text-sm text-white/70 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 relative aspect-21/9 overflow-hidden rounded-sm border border-white/10">
            <PlaceholderImage id="emergency" alt="Emergency response" fill />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Training gallery */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="text-center mb-12">
              <h3 className="font-heading text-2xl font-black uppercase tracking-tight text-primary">
                {t("galleryTitle")}
              </h3>
              <div className="h-1.5 w-24 bg-accent mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="relative aspect-video rounded-sm overflow-hidden bg-gray-100 border border-border shadow-md">
                <Image src="/assets/images/safety_training_1780042079956.png" alt="Operator training" fill className="object-cover" />
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden bg-gray-100 border border-border shadow-md">
                <Image src="/assets/images/safety_drill_1780042104770.png" alt="Safety drill" fill className="object-cover" />
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden border border-border shadow-md">
                <PlaceholderImage id="training" alt="Training session" fill />
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden border border-border shadow-md">
                <PlaceholderImage id="ppe" alt="PPE drill" fill />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-sm bg-primary p-12 lg:p-16 text-center shadow-2xl">
            <div className="absolute inset-0 opacity-20">
              <PlaceholderImage id="heroSafety" alt="" fill />
            </div>
            <div className="absolute inset-0 bg-primary/88" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="font-heading text-3xl font-black uppercase text-white">{t("ctaTitle")}</h2>
              <p className="text-white/70 font-medium">{t("ctaDescription")}</p>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-sm bg-accent px-10 py-4 text-sm font-bold uppercase tracking-widest text-primary hover:brightness-105 transition"
              >
                {t("ctaButton")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
