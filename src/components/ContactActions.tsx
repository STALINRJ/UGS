import { useState } from "react";
import { Check, UserPlus, Share2 } from "lucide-react";

/** Saves UGS to the visitor's phone contacts. */
export function SaveContact({ className = "button ghost" }: { className?: string }) {
  return (
    <a className={className} href="/ugs-contact.vcf" download="Universal Graphic Services.vcf">
      <UserPlus size={18} aria-hidden="true" /> Save our number
    </a>
  );
}

/** Opens the phone's share sheet. Elsewhere it copies the link. */
export function ShareLink({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) return await navigator.share({ title: `${title} | Universal Graphic Services`, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The visitor closed the share sheet, or the browser blocks copying.
    }
  };
  return (
    <button type="button" className="link" onClick={share}>
      {copied ? <Check size={18} aria-hidden="true" /> : <Share2 size={18} aria-hidden="true" />}
      <span role="status">{copied ? "Link copied" : "Share with a colleague"}</span>
    </button>
  );
}
