import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";

export const metadata: Metadata = {
  title: "Privacy Policy | Furnituno India",
};

const BLOCKS = [
  {
    id: "collect",
    title: "Information we collect",
    body: "When you submit an inquiry or subscribe to updates, we collect your name, email address, phone number, project location, and any architectural plans or reference files you share.",
  },
  {
    id: "use",
    title: "How we use it",
    body: "We use your details solely to prepare bespoke furniture quotations, coordinate international sourcing or domestic delivery, and share collection updates if you opt in.",
  },
  {
    id: "storage",
    title: "Local browser storage",
    body: "Your wishlist, selection bag, and submitted inquiries are stored locally in your browser so your selections stay available between visits.",
  },
  {
    id: "contact",
    title: "Contact us",
    body: `For privacy questions or to update your records, contact ${BRAND.fullName} at ${BRAND.email} or ${BRAND.phone} (${BRAND.address}).`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <div className="border-b border-black/10 pb-8 max-w-[700px] space-y-3">
        <p className="text-[13px] text-[#6f6962]">Legal</p>
        <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Privacy policy
        </h1>
        <p className="text-[15px] text-[#6f6962]">
          How {BRAND.fullName} handles inquiry details and studio communications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-4 rounded-[18px] bg-[#f4f2ef] p-6 space-y-2.5">
          <p className="text-[14px] font-medium text-[#151311]">On this page</p>
          <ul className="space-y-2 text-[14px] text-[#6f6962]">
            {BLOCKS.map((b) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="hover:text-[#151311]">
                  {b.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="lg:col-span-8 divide-y divide-black/10">
          {BLOCKS.map((b) => (
            <section key={b.id} id={b.id} className="py-7 first:pt-0 space-y-2.5">
              <h2 className="font-display text-[26px] font-normal text-[#151311]">
                {b.title}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#6f6962]">{b.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
