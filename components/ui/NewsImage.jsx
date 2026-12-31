import Image from "next/image";
import { getImageUrl } from "../../utils/imageUrl";

const RATIOS = {
  video: "aspect-video",
  wide: "aspect-[16/10]",
  standard: "aspect-[4/3]",
  square: "aspect-square",
};

/**
 * News photo in a fixed-ratio box, so the page never shifts while it loads.
 *
 * `width` is the largest size (in CSS px) the image is displayed at; the file is
 * requested at that size from the image CDN. Shows a neutral placeholder when
 * a story has no image.
 */
export default function NewsImage({
  src,
  alt,
  width = 400,
  ratio = "video",
  priority = false,
  sizes,
  className = "",
  zoom = true,
}) {
  const url = getImageUrl(src, width);

  return (
    <div className={`relative overflow-hidden bg-gray-200 ${RATIOS[ratio] || ratio} ${className}`}>
      {url ? (
        <Image
          src={url}
          alt={alt || ""}
          fill
          priority={priority}
          sizes={sizes || `${width}px`}
          className={`object-cover ${
            zoom ? "transition-transform duration-500 group-hover:scale-105" : ""
          }`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 text-sm font-bold text-gray-400"
        >
          Top Briefing
        </div>
      )}
    </div>
  );
}
