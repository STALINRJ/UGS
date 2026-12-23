/** The one-file preview carries its photos inside the page. The real site loads them from /catalogue. */
export const isStandalone = import.meta.env.MODE === "standalone";

const embedded = typeof window === "undefined" ? undefined : (window as { __UGS_PHOTOS__?: Record<string, string> }).__UGS_PHOTOS__;

export const photoUrl = (name: string) => (isStandalone && embedded?.[name]) || `/catalogue/${name}.webp`;
