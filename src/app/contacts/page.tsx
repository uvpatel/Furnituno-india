import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, HERO_ASSETS } from "@/lib/furnituno-data";
import { ContactInquiryForm } from "@/components/sites/furnituno/contact-form";
import { ServiceGlyph } from "@/components/sites/furnituno/icons";

export const metadata: Metadata = {
  title: "Contacts — Get in Touch for Bespoke Furniture | Furnituno India",
  description:
    "Connect with Furnituno India for bespoke, imported, or turnkey furniture solutions for homes, hotels, and corporate spaces.",
};

export default function ContactsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Contacts</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Get in Touch for Bespoke Furniture
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[440px]">
          At Furnituno, we’re here to help—whether it’s bespoke, imported, or turnkey solutions for your home, hotel, or corporate space.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Make an Inquiry Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-[28px] font-normal text-[#151311]">
              Make an Inquiry
            </h2>
            <p className="text-[15px] text-[#6f6962]">
              Connect with our team by completing the form below, and we’ll guide you towards the best solutions for your space.
            </p>
          </div>
          <ContactInquiryForm />
        </div>

        {/* Right: Studio Image & Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden rounded-[20px] bg-[#f4f2ef]">
            <img
              src={HERO_ASSETS.showroom}
              alt="Furnituno India Studio"
              className="w-full h-[240px] object-cover"
            />
          </div>

          <div className="divide-y divide-black/10 text-[14px]">
            <div className="py-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#f4f2ef] flex items-center justify-center shrink-0">
                <ServiceGlyph type="bespoke" className="w-4 h-4 text-[#151311]" />
              </div>
              <div>
                <p className="text-[12px] text-[#6f6962]">Email</p>
                <a href={BRAND.emailHref} className="font-medium text-[#151311] underline underline-offset-4">
                  {BRAND.email}
                </a>
              </div>
            </div>

            <div className="py-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#f4f2ef] flex items-center justify-center shrink-0">
                <ServiceGlyph type="turnkey" className="w-4 h-4 text-[#151311]" />
              </div>
              <div>
                <p className="text-[12px] text-[#6f6962]">Phone</p>
                <a href={BRAND.phoneHref} className="font-medium text-[#151311] underline underline-offset-4">
                  {BRAND.phone}
                </a>
              </div>
            </div>

            <div className="py-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#f4f2ef] flex items-center justify-center shrink-0">
                <ServiceGlyph type="sourcing" className="w-4 h-4 text-[#151311]" />
              </div>
              <div>
                <p className="text-[12px] text-[#6f6962]">Studio location</p>
                <p className="font-medium text-[#151311]">{BRAND.address}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[18px] bg-[#f4f2ef] p-6 space-y-2">
            <p className="text-[15px] font-medium text-[#151311]">Need an answer right now?</p>
            <p className="text-[14px] text-[#6f6962]">
              Questions about bespoke customization, international sourcing, or delivery across India are answered in our FAQ.
            </p>
            <Link
              href="/faq"
              className="inline-block pt-1 text-[14px] font-medium text-[#151311] underline underline-offset-4"
            >
              Read the FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
