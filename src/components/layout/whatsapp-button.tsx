import { company } from "@/lib/data/company";
import { WhatsappIcon } from "./brand";

export function whatsappHref(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function WhatsappButton() {
  return (
    <a
      href={whatsappHref("Hello KNT Creations, I'd like to know more about your products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KNT Creations on WhatsApp"
      className="group fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-[#1f7a4d] p-3.5 text-white shadow-lg transition-all duration-500 ease-[var(--ease-out-expo)] hover:pr-5 sm:right-6 sm:bottom-6"
    >
      <WhatsappIcon className="size-6" />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-500 group-hover:max-w-40">
        Chat with us
      </span>
    </a>
  );
}
