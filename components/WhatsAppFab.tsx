import { WA_BOOK } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFab() {
  return (
    <a className="waf" href={WA_BOOK} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={28} />
    </a>
  );
}
