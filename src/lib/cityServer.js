import { cookies } from "next/headers";
import { CITY_COOKIE, parseCity } from "@/lib/city";

// Only for pages that are rendered per request (reading a cookie makes them so).
export const visitorCity = async () => parseCity((await cookies()).get(CITY_COOKIE)?.value);
