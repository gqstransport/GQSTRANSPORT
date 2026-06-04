import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/common/PageHero";
import { ImageStrip } from "@/components/common/ImageStrip";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/motion-reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { CheckCircle2, Award, Target, FileCheck, ShieldCheck, ClipboardList, Users, BarChart3 } from "lucide-react";
import Image from "next/image";

const LOCAL_GALLERY = [
  "/assets/images/quality_action_1_1780041987752.png",
  "/assets/images/quality_action_2_1780042006300.png",
  "/assets/images/quality_action_3_1780042023758.png",
] as const;

export default async function QualityPage() {
  const t = await getTranslations("pages.quality");

  return (
    <main className="flex-1 bg-white">
      <PageHero
        title={t("title")}
        description={t("description")}
        label="Quality Standards"
        imageId="heroQuality"
      />

      {/* Performance stats */}
      <section className="bg-primary py-16 text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <h2 className="text-center font-heading text-xl font-black uppercase tracking-tight mb-12">{t("statsTitle")}</h2>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "100%", label: "HSE Compliance" },
              { value: "ISO", label: "9001 Certified" },
              { value: "15+", label: "Years Experience" },
              { value: "24/7", label: "QA Support" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-black text-accent italic">{stat.value}</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Commitment Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="space-y-6">
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
                  {t("commitmentTitle")}
                </h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  {t("commitmentDescription")}
                </p>
                <div className="pt-6">
                  <h3 className="text-xl font-bold uppercase text-primary mb-4">{t("coreStandards")}</h3>
                  <ul className="space-y-4">
                    {[
                      "ISO 9001:2015 Quality Management Systems",
                      "Rigorous Pre-Trip Inspections",
                      "Continuous Operator Training Programs",
                      "Customer Satisfaction Tracking",
                    ].map((standard, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                        {standard}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-sm overflow-hidden shadow-lg border border-border bg-gray-100">
                  <PlaceholderImage id="quality" alt="Quality inspection" fill />
                </div>
                <div className="relative aspect-square rounded-sm overflow-hidden shadow-lg border border-border mt-8 bg-gray-100">
                  <PlaceholderImage id="audit" alt="QA audit" fill />
                </div>
                <div className="relative col-span-2 aspect-2/1 rounded-sm overflow-hidden border border-border shadow-md">
                  <PlaceholderImage id="maintenance" alt="Fleet maintenance" fill />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accreditations Section */}
      <section className="bg-primary py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-white">
              {t("accreditationsTitle")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto" />
            <p className="text-white/70 max-w-2xl mx-auto">{t("accreditationsDescription")}</p>
          </div>

          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Award, title: "ISO 9001", desc: "Quality Management" },
                { icon: ShieldCheck, title: "TUV Certified", desc: "Riggers & Operators" },
                { icon: Target, title: "Aramco Approved", desc: "Vendor Compliance" },
                { icon: FileCheck, title: "SABIC Approved", desc: "Logistics Partner" },
              ].map((item, idx) => (
                <StaggerItem key={idx}>
                  <div className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:border-accent transition-colors duration-300 text-center rounded-sm h-full">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-sm bg-white/10 text-accent mb-6">
                      <item.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-bold uppercase text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm font-medium uppercase tracking-wider">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          <div className="mt-16">
            <ImageStrip
              columns={4}
              items={[
                { id: "certification", alt: "Certification" },
                { id: "quality", alt: "Quality control" },
                { id: "team", alt: "QA team" },
                { id: "transport", alt: "Transport QA" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Quality Assurance Workflow */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
              {t("workflowTitle")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto" />
            <p className="text-gray-600 max-w-2xl mx-auto font-medium">{t("workflowDescription")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "Initial Assessment", icon: ClipboardList, img: "quality" as const },
              { step: "Engineering Review", icon: BarChart3, img: "audit" as const },
              { step: "Equipment Prep", icon: ShieldCheck, img: "maintenance" as const },
              { step: "Execution & Audit", icon: CheckCircle2, img: "certification" as const },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group overflow-hidden rounded-sm border border-border bg-gray-50 hover:bg-primary transition-colors duration-300"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <PlaceholderImage id={item.img} alt={item.step} fill className="group-hover:opacity-60 transition-opacity" />
                </div>
                <div className="p-6 text-center">
                  <item.icon className="mx-auto h-6 w-6 text-accent mb-3" />
                  <p className="text-[10px] font-black text-accent mb-2">0{idx + 1}</p>
                  <h4 className="font-bold uppercase tracking-tight text-primary group-hover:text-white transition-colors">
                    {item.step}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document control */}
      <section className="bg-surface-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative aspect-4/3 rounded-sm overflow-hidden border border-border shadow-xl">
                <PlaceholderImage id="certification" alt="Document control" fill />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="space-y-6">
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
                  {t("documentTitle")}
                </h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-gray-600 leading-relaxed font-medium">{t("documentDescription")}</p>
                <ul className="space-y-3 text-gray-700 font-medium">
                  {[
                    "Digital permit & lift plan registers",
                    "Maintenance and inspection logs per asset",
                    "Route survey and engineering sign-offs",
                    "Client-ready close-out documentation",
                  ].map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Fleet Maintenance */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative aspect-4/3 rounded-sm overflow-hidden border border-border shadow-md">
                <Image src="/assets/images/quality_maintenance_1780041945810.png" alt="Maintenance" fill className="object-cover" />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="space-y-6">
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-primary">
                  Comprehensive Fleet Maintenance
                </h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  We don&apos;t compromise on equipment reliability. Our in-house maintenance teams perform scheduled diagnostics and preventative maintenance on every piece of heavy machinery and transport vehicle in our fleet.
                </p>
                <ul className="space-y-3 mt-4 text-gray-700 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Daily pre-operation vehicle checks</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Mileage and hours-based servicing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> OEM certified replacement parts only</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Computerized maintenance management system (CMMS)</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operator excellence */}
      <section className="bg-primary py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="space-y-6">
                <Users className="h-10 w-10 text-accent" />
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight">{t("operatorTitle")}</h2>
                <div className="h-1.5 w-24 bg-accent" />
                <p className="text-lg text-white/70 leading-relaxed font-medium">{t("operatorDescription")}</p>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-sm overflow-hidden border border-white/10">
                  <PlaceholderImage id="team" alt="Operator training" fill />
                </div>
                <div className="relative aspect-square rounded-sm overflow-hidden border border-white/10 mt-6">
                  <PlaceholderImage id="training" alt="Field assessment" fill />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="text-center mb-12">
              <h3 className="font-heading text-2xl font-black uppercase tracking-tight text-primary">
                {t("galleryTitle")}
              </h3>
              <div className="h-1.5 w-24 bg-accent mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LOCAL_GALLERY.map((src, i) => (
                <div key={src} className="relative aspect-4/3 rounded-sm overflow-hidden bg-gray-100 border border-border shadow-md">
                  <Image src={src} alt={`Quality ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
              {(["fleet", "machinery", "port"] as const).map((id) => (
                <div key={id} className="relative aspect-4/3 rounded-sm overflow-hidden border border-border shadow-md">
                  <PlaceholderImage id={id} alt={id} fill />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-soft py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-sm bg-primary p-12 lg:p-16 text-center shadow-2xl">
            <div className="absolute inset-0 opacity-20">
              <PlaceholderImage id="heroQuality" alt="" fill />
            </div>
            <div className="absolute inset-0 bg-primary/88" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="font-heading text-3xl font-black uppercase text-white">{t("ctaTitle")}</h2>
              <p className="text-white/70 font-medium">{t("ctaDescription")}</p>
              <Link
                href="/request-a-quote"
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
