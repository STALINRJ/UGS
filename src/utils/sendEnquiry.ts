import type { EnquiryForm } from "../enquiry";

const MB = 1024 * 1024;

/** Phone photos are often too big to send. This makes them smaller, still sharp enough to read a part number. */
async function shrink(photo: File): Promise<File> {
  if (photo.size < 1.5 * MB) return photo;
  try {
    const picture = await createImageBitmap(photo, { imageOrientation: "from-image" });
    const scale = Math.min(1, 2000 / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext("2d")!.drawImage(picture, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85));
    if (blob && blob.size < photo.size) return new File([blob], photo.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    // The browser cannot open this kind of picture. Send it as it is.
  }
  return photo;
}

/** Sends the enquiry to Netlify Forms. Returns only after Netlify has accepted it, and throws otherwise. */
export async function sendEnquiry(form: EnquiryForm, photo: File | null, trap: string) {
  const contact = form.contact.trim();
  const body = new FormData();
  const fields = {
    "form-name": "enquiry",
    "bot-field": trap,
    subject: ["Website enquiry", form.category, form.linkedProduct, form.name.trim()].filter(Boolean).join(" - "),
    name: form.name.trim(),
    contact,
    // Netlify uses this one as the reply address.
    email: contact.includes("@") ? contact : "",
    company: form.company.trim(),
    category: form.category,
    listing: form.linkedProduct,
    reference: form.reference.trim(),
    message: form.message.trim(),
  };
  Object.entries(fields).forEach(([name, value]) => body.append(name, value));
  if (photo) {
    const small = await shrink(photo);
    if (small.size > 7 * MB) throw new Error("photo too big");
    body.append("photo", small);
  }
  const response = await fetch("/__forms.html", { method: "POST", body, signal: AbortSignal.timeout(45_000) });
  if (!response.ok) throw new Error(`form service answered ${response.status}`);
}
