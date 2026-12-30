const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

// A page never hangs on a slow API: reads give up after 8 seconds.
export const READ_MS = 8000;

async function request(path, options = {}) {
  const { next, cache, ...rest } = options;
  const init = {
    signal: AbortSignal.timeout(rest.method === "POST" ? 20_000 : READ_MS),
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
    const error = new Error(payload?.error || `API error (${res.status})`);
    error.status = res.status;
    throw error;
  }

  return payload;
}

// The full list of live listings is close to 1 MB and most pages need it.
// Reading it once every 30 seconds, and not once per page, keeps the site up
// when a crawler opens many pages together. Callers must not change the array.
const lists = new Map();
const LIST_MS = 30_000, LIST_OLD_MS = 5 * 60_000;
function sharedList(region) {
  const read = () => request(`/public/${region}/properties`, { next: { revalidate: 30 } });
  if (typeof window !== "undefined") return read();
  const kept = lists.get(region);
  if (kept && Date.now() - kept.at < LIST_MS) return kept.promise;
  const next = { at: Date.now(), promise: read() };
  lists.set(region, next);
  // While the new copy loads, and if it fails, visitors get the last good one.
  const last = kept?.value;
  next.promise.then((v) => { next.value = v; }, () => { lists.set(region, last ? { at: Date.now() - LIST_MS + 5_000, value: last, promise: Promise.resolve(last) } : { at: 0 }); });
  if (!last) return next.promise;
  return Date.now() - kept.at < LIST_OLD_MS ? Promise.resolve(last) : next.promise.catch(() => last);
}

export function createSiteApi(region) {
  return {
    getProperties: () =>
      sharedList(region),
    getProperty: (slug) =>
      // Never cached: a cached copy would keep a removed listing online.
      // A busy moment can run into the time limit, so one more try before an error page.
      request(`/public/${region}/properties/${slug}`, { cache: "no-store" }).catch((e) => {
        if (e.name !== "TimeoutError") throw e;
        return request(`/public/${region}/properties/${slug}`, { cache: "no-store" });
      }),
    getBanners: () =>
      request(`/public/${region}/banners`, { next: { revalidate: 30 } }),
    getPosts: () => request(`/public/${region}/posts`, { next: { revalidate: 60 } }),
    getPost: (category, slug) => request(`/public/${region}/posts/${category}/${slug}`, { next: { revalidate: 60 } }),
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
// Stored photos live on the API server (/uploads/...) or, once moved, on
// Cloudinary (res.cloudinary.com) or the image CDN (MEDIA_URL). All keep the
// -640 / -1080 copies next to the original.
const MEDIA_URL = (process.env.NEXT_PUBLIC_MEDIA_URL || "https://media.homiqueguide.com").replace(/\/+$/, "");
function variantBase(url) {
  const u = String(url || "");
  if (!u.endsWith(".webp") || /-(640|1080)\.webp$/.test(u)) return null;
  if (u.startsWith("/uploads/") || u.startsWith(`${MEDIA_URL}/`) || /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(u)) return assetUrl(u).slice(0, -5);
  return null;
}
export function imageSrcSet(url) {
  const base = variantBase(url);
  return base ? `${base}-640.webp 640w, ${base}-1080.webp 1080w, ${base}.webp 1920w` : undefined;
}
export function imageSmall(url) {
  const base = variantBase(url);
  return base ? `${base}-640.webp` : assetUrl(url);
}

export { API_BASE };
