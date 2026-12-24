import { siWhatsapp } from "simple-icons";

/** The official WhatsApp mark in its own green, so people know it at a glance. */
export default function WhatsAppIcon({ size }: { size: number }) {
  return <svg className="whatsapp" width={size} height={size} viewBox="0 0 24 24" fill={`#${siWhatsapp.hex}`} aria-hidden="true"><path d={siWhatsapp.path} /></svg>;
}
