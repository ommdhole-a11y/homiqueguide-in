const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const { next, cache, ...rest } = options;
  const init = {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  };

  // `next` / `cache` only apply in Next.js server components
  if (typeof window === "undefined") {
    if (next) init.next = next;
    if (cache) init.cache = cache;
  }

  const res = await fetch(`${API_BASE}${path}`, init);

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok) {
    throw new Error(payload?.error || `API error (${res.status})`);
  }

  return payload;
}

export function createSiteApi(region) {
  return {
    getProperties: () =>
      request(`/public/${region}/properties`, { next: { revalidate: 30 } }),
    getProperty: (slug) =>
      request(`/public/${region}/properties/${slug}`, { next: { revalidate: 30 } }),
    getBanners: () =>
      request(`/public/${region}/banners`, { next: { revalidate: 30 } }),
    getFaqs: () =>
      request(`/public/${region}/faqs`, { next: { revalidate: 60 } }),
    getSettings: () =>
      request(`/public/${region}/settings`, { next: { revalidate: 60 } }),
    submitLead: (data) =>
      request(`/public/${region}/leads`, {
        method: "POST",
        body: JSON.stringify(data),
        cache: "no-store",
      }),
  };
}

// Uploaded images are served by the API server as "/uploads/...".
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");
export function assetUrl(url) {
  if (!url) return "";
  return url.startsWith("/uploads/") ? `${API_ORIGIN}${url}` : url;
}

// Uploads are saved as WebP at up to 1920 px plus 640 px and 1080 px copies
// (<id>-640.webp, <id>-1080.webp), so browsers can pick the smallest that fits.
const VARIANT_RE = /^\/uploads\/([A-Za-z0-9_-]+)\.webp$/;
export function imageSrcSet(url) {
  const m = VARIANT_RE.exec(url || "");
  if (!m) return undefined;
  const base = `${API_ORIGIN}/uploads/${m[1]}`;
  return `${base}-640.webp 640w, ${base}-1080.webp 1080w, ${base}.webp 1920w`;
}
export function imageSmall(url) {
  const m = VARIANT_RE.exec(url || "");
  return m ? `${API_ORIGIN}/uploads/${m[1]}-640.webp` : assetUrl(url);
}

export { API_BASE };
