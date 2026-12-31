/**
 * Returns an https image URL sized for where it is shown.
 *
 * Cloudinary images get `f_auto,q_auto` plus a width cap, so a 96px thumbnail
 * no longer downloads the full-size upload. `width` is the largest CSS width
 * the image is displayed at; it is doubled-ish by the caller for retina if needed.
 */
export function getImageUrl(url, width = 800) {
  if (!url || typeof url !== "string") return "";
  let imageUrl = url.trim().replace(/^http:\/\//i, "https://");

  if (imageUrl.includes("res.cloudinary.com") && imageUrl.includes("/image/upload/")) {
    const [base, rest] = imageUrl.split("/image/upload/");
    // Drop a transformation segment we added earlier so widths never stack.
    const path = rest.replace(/^f_auto[^/]*\//, "");
    imageUrl = `${base}/image/upload/f_auto,q_auto,w_${width},c_limit/${path}`;
  } else if (imageUrl.includes("images.unsplash.com") && !imageUrl.includes("q=")) {
    imageUrl += `${imageUrl.includes("?") ? "&" : "?"}auto=format&fit=crop&q=75&w=${width}`;
  }

  return imageUrl;
}
