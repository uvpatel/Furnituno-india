import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";

export const metadata: Metadata = {
  title: "Terms of Service | Furnituno India",
};

const BLOCKS = [
  {
    id: "studio",
    title: "Who we are",
    body: `${BRAND.fullName} is a bespoke furniture and design studio based in ${BRAND.address}. Contact us at ${BRAND.email} or ${BRAND.phone}.`,
  },
  {
    id: "bespoke",
    title: "Made-to-order & custom specifications",
    body: "Bespoke furniture pieces are tailored to your selected materials, finishes, and dimensions. Design specifications and delivery timelines are confirmed individually per project.",
  },
  {
    id: "sourcing",
    title: "International sourcing",
    body: "Imported pieces sourced from partner manufacturers in Italy, Turkey, Bali, Vietnam, and China are coordinated from order placement through doorstep delivery across India.",
  },
];

export default function TermsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <div className="border-b border-black/10 pb-8 max-w-[700px] space-y-3">
        <p className="text-[13px] text-[#6f6962]">Legal</p>
        <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Terms of service
        </h1>
        <p className="text-[15px] text-[#6f6962]">
          Terms governing inquiries, bespoke orders, and international sourcing with {BRAND.fullName}.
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
