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

export { API_BASE };
