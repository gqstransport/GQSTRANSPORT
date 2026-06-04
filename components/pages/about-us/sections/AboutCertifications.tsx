import { getTranslations } from "next-intl/server";
import { Award } from "lucide-react";
import { ImageLightbox } from "@/components/common/ImageLightbox";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/motion-reveal";

export async function AboutCertifications() {
  const t = await getTranslations("pages.aboutUs.certifications");
  const items = (await t.raw("items")) as string[];

  return (
    <section className="bg-surface-soft py-20 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <Reveal direction="left">
              <div className="flex items-center gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-accent shadow-lg">
                  <Award className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-2xl font-black text-primary uppercase tracking-tight">
                  {t("title")}
                </h2>
              </div>
            </Reveal>

            <StaggerContainer staggerDelay={0.1}>
              <div className="flex flex-wrap gap-4">
                {items.map((item, idx) => (
                  <StaggerItem key={idx}>
                    <div className="px-6 py-3 bg-white border border-border rounded-sm text-xs font-bold text-gray-500 uppercase tracking-widest hover:border-accent hover:text-primary transition-all cursor-default shadow-sm">
                      {item}
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>

          <Reveal direction="right">
            <div>
              <ImageLightbox
                src="/assets/images/certificate.png"
                alt={t("imageAlt")}
                caption={t("imageCaption")}
                clickHint={t("clickToEnlarge")}
                closeLabel={t("closeLabel")}
              />
              <p className="mt-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                {t("imageCaption")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
