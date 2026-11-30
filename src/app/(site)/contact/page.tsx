import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { getSettings } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Maker Build about your new home, renovation or addition in Kinloch and the wider Taupō area.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title={
          <>
            Let&rsquo;s talk about <span className="concrete-text">your build.</span>
          </>
        }
      />
      <section className="gridlines px-gutter pb-28 pt-8 md:pb-40">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="space-y-10 md:col-span-4" stagger={0.08}>
            <div data-reveal>
              <p className="label mb-3 text-stone">Get in touch</p>
              <a href={`mailto:${settings.email}`} className="ulink flex w-fit items-center gap-3 text-xl text-paper">
                <Icon name="mail" size={20} /> {settings.email}
              </a>
              <a href={`tel:${settings.phoneHref}`} className="ulink mt-3 flex w-fit items-center gap-3 text-xl text-paper">
                <Icon name="phone" size={20} /> {settings.phone}
              </a>
            </div>
            <div data-reveal>
              <p className="label mb-3 text-stone">Where to find us</p>
              <p className="flex items-center gap-3 text-xl text-paper">
                <Icon name="pin" size={20} /> {settings.postal}
              </p>
              <p className="mt-2 pl-8 text-mist">{settings.area}</p>
            </div>
            <div data-reveal>
              <p className="label mb-3 text-stone">Follow along</p>
              <div className="flex gap-4">
                <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-12 w-12 items-center justify-center border border-line text-paper hover:border-paper">
                  <Icon name="facebook" size={20} />
                </a>
                <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-12 w-12 items-center justify-center border border-line text-paper hover:border-paper">
                  <Icon name="instagram" size={20} />
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal className="md:col-span-7 md:col-start-6">
            <p className="mb-8 text-lg text-mist">Tell us a little about your site, your plans and your timing. Kyly or Aaron will come back to you, usually within a working day.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
