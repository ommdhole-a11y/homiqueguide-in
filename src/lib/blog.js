import { createSiteApi } from "@/lib/api";

// Blog posts come from the API (written in the admin panel). If the API is
// unreachable, pages show no posts rather than failing.
const api = createSiteApi("India");

export async function getPosts() {
  try {
    return (await api.getPosts()).data || [];
  } catch {
    return [];
  }
}

export async function getPost(category, slug) {
  try {
    return (await api.getPost(category, slug)).data || null;
  } catch {
    return null;
  }
}
