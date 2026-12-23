import { useState } from "react";
import images from "../data/images.json";
import { isStandalone, photoUrl } from "../utils/photoUrl";

interface Props {
  id: string;
  alt: string;
  /** How wide the photo appears, in the format of the HTML `sizes` attribute. */
  sizes: string;
  eager?: boolean;
}

/** One product photo on the standard 4:3 stage. Small sources stay at their real size. */
export default function Photo({ id, alt, sizes, eager = false }: Props) {
  const [failed, setFailed] = useState("");
  const { width, height, widths } = images[id as keyof typeof images];
  const file = (size: number) => photoUrl(`${id}-${size}`);
  const largest = widths[widths.length - 1];
  return (
    <span className="stage">
      {failed === id ? (
        <span className="stage-missing">Photo unavailable</span>
      ) : (
        <img
          key={id}
          src={file(largest)}
          srcSet={isStandalone ? undefined : widths.map((size) => `${file(size)} ${size}w`).join(", ")}
          sizes={sizes}
          width={width}
          height={height}
          style={{ maxWidth: `min(100%, ${width}px)`, maxHeight: `min(100%, ${height}px)` }}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          {...(eager ? { fetchpriority: "high" } : {})}
          onError={() => setFailed(id)}
        />
      )}
    </span>
  );
}
