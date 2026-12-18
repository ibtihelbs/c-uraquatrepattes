import Image from "next/image";
import type { SiteSettings } from "@/types/sanity";
import { IconClock, IconMail, IconMap2, IconPhone } from "@tabler/icons-react";
import { urlFor } from "@/sanity/image";

const PHONE = "54 133 918";
const PHONE_CLEAN = "54133918";
const EMAIL = "khaoulasamet3@gmail.com";
const MAPS_URL = "https://maps.app.goo.gl/WecVheEEjwUuQGeL6";

const HOURS = [
  { day: "Lundi-Vendredi", hours: "09:00-18:00" },
  { day: "Samedi", hours: "09:00 – 13:00" },
  { day: "Dimanche", hours: "00:00-00:00" },
];

export function Contact({ settings }: { settings: SiteSettings | null }) {
  const facadeImage =
    urlFor(settings?.facadeImage?.asset)?.width(1400).url() ||
    "/images/contact.jpg";
  return (
    <section id="contact" className="bg-wine/5">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          <h2 className="uppercase leading-none tracking-tight text-[clamp(30px,8vw,48px)] text-marine mb-4">
            {settings?.contactHeading || "Parlons de votre animal"}
          </h2>
          <p className="text-ink/70 max-w-2xl mx-auto">
            {settings?.contactIntro ||
              "Une question, une urgence, ou une simple visite ? Contactez-nous à tout moment."}
          </p>
        </div>
        <div className="md:grid md:grid-cols-5 md:gap-x-8 ">
          <div className="col-span-2 mb-2 md:mb-0">
            <Image
              src={facadeImage}
              alt={settings?.facadeImage?.alt || "Contact"}
              width={600}
              height={400}
              className="rounded-brand shadow-lg"
            />
            {/* Adresse + Maps */}
            <a
              href={settings?.maplink || MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-brand bg-white p-8 shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center"
            >
              <div className=" rounded-full bg-terracotta/10 flex items-center gap-2 mb-4 group-hover:bg-terracotta/20 transition-colors">
                <IconMap2 stroke={2} color="#145345" />{" "}
                <h3 className="font-headline text-lg text-marine ">Adresse</h3>
              </div>

              <p className="text-ink/60 text-sm mb-4">
                {settings?.address ||
                  "16, avenue de la liberté Hammam chott, Hammam Chott, Tunisia, 1164"}
              </p>
              <p className="font-semibold text-marine text-sm group-hover:text-terracotta transition-colors">
                Voir sur Google Maps →
              </p>
            </a>
          </div>
          {/* Horaires */}
          <div className="grid  gap-2 col-span-3  rounded-brand bg-marine text-almond p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <IconClock stroke={2} color="#ffffff" />
              <h3 className="font-headline text-xl">
                Horaires d&apos;ouverture
              </h3>
            </div>

            <div className="grid gap-4">
              {HOURS.map((h) => {
                const isAllDay = h.hours === "24h/24";
                return (
                  <div
                    key={h.day}
                    className={`rounded-brand py-3 px-4 text-center flex justify-between items-center ${
                      isAllDay ? "bg-terracotta/20" : "bg-almond/10"
                    }`}
                  >
                    <p className="text-xs uppercase tracking-wide opacity-80">
                      {h.day}
                    </p>
                    <p
                      className={`text-sm font-semibold ${
                        isAllDay ? "text-almond" : "text-almond/90"
                      }`}
                    >
                      {h.hours}
                    </p>
                  </div>
                );
              })}
              <div className="grid col-span-2 gap-6">
                {/* Téléphone */}
                <a
                  href={`tel:+216${PHONE_CLEAN}`}
                  className="group rounded-brand bg-white p-2 shadow-sm hover:shadow-md transition-shadow text-center flex justify-between items-center"
                >
                  <div className="rounded-full bg-terracotta/10 flex items-center justify-center  group-hover:bg-terracotta/20 transition-colors">
                    <IconPhone stroke={2} color="#145345" />
                    <h3 className="font-headline text-sm text-marine">
                      Téléphone
                    </h3>
                  </div>

                  <p className="font-semibold text-marine text-sm group-hover:text-terracotta transition-colors">
                    {settings?.contactPhone || PHONE}
                  </p>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${EMAIL}`}
                  className="group rounded-brand flex justify-between  gap-1 p-2 bg-white  shadow-sm hover:shadow-md transition-shadow text-center   items-center"
                >
                  <div className=" rounded-full bg-terracotta/10 flex items-center gap-2  group-hover:bg-terracotta/20 transition-colors">
                    <IconMail stroke={2} color="#145345" />
                    <h3 className="font-headline text-sm text-marine">Email</h3>
                  </div>
                  <p className="font-semibold text-marine text-sm break-all group-hover:text-terracotta transition-colors">
                    {EMAIL}
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CTA téléphone mobile */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={`tel:+216${PHONE_CLEAN}`}
            className="inline-flex items-center gap-2 rounded-brand bg-wine px-8 py-4 font-semibold text-almond hover:text-marine hover:border-marine hover:border hover:bg-terracotta/90 transition-colors"
          >
            <IconPhone stroke={2} color="#ffffff" />
            Appeler maintenant
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-brand border-2 border-marine px-8 py-4 font-semibold text-marine hover:bg-marine hover:text-almond transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 11.5a2.5 2.5 0 1 1 0 -5a2.5 2.5 0 0 1 0 5z" />
              <path d="M12 21.5c-3.5 -3.5 -7 -7 -7 -11a7 7 0 1 1 14 0c0 4 -3.5 7.5 -7 11z" />
            </svg>
            Itinéraire
          </a>
        </div>
      </div>
    </section>
  );
}
