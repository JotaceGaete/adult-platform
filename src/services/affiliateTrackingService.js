export function trackAffiliateClick({ modelSlug, placement, affiliateUrl }) {
  console.log("[affiliate-click]", {
    modelSlug,
    placement,
    affiliateUrl,
    ts: new Date().toISOString(),
  });

  if (typeof window === "undefined" || !affiliateUrl) {
    return;
  }

  window.open(affiliateUrl, "_blank", "noopener,noreferrer");
}
