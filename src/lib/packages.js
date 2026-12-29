import { smartGet } from "@/lib/smart";

export async function getPackages() {
  const r = await smartGet("/plans");
  return { plans: r?.data || [], leadRules: r?.leadRules || null, failed: !r };
}
