/**
 * Tracks affiliate CTA clicks for analytics.
 * placements: "hero_cta" | "carousel_cta" | "locked_section_cta" | "footer_cta" | "similar_models_cta"
 */
export function trackAffiliateClick({ modelSlug, placement, affiliateUrl }) {
  try {
    const event = {
      modelSlug,
      placement,
      affiliateUrl,
      timestamp: new Date().toISOString(),
      visitorId: getVisitorId(),
      referrer: document.referrer || 'direct',
    };

    // Store locally for session analytics
    const existing = JSON.parse(sessionStorage.getItem('affiliate_clicks') || '[]');
    existing.push(event);
    sessionStorage.setItem('affiliate_clicks', JSON.stringify(existing));

    // Fire analytics event if gtag or similar is available
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'affiliate_click', {
        model_slug: modelSlug,
        placement,
        affiliate_url: affiliateUrl,
      });
    }

    if (process.env.NODE_ENV === 'development') {
      console.log('[AffiliateTracking]', event);
    }
  } catch {
    // Never break the user flow due to tracking errors
  }
}

function getVisitorId() {
  try {
    let id = localStorage.getItem('_vid');
    if (!id) {
      id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem('_vid', id);
    }
    return id;
  } catch {
    return 'unknown';
  }
}
