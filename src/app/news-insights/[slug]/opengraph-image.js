import { ImageResponse } from "next/og";
import { NEWS, formatNewsDate, getNewsStory, newsCategory } from "@/lib/news";

// Share image for a news story: headline on a dark newsroom background.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params: paramsPromise }) {
  const params = await paramsPromise;
  const story = await getNewsStory(params.slug);
  const title = story?.title || "HomiqueGuide News & Insights";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, color: "white", background: "linear-gradient(135deg, #0a0f24 0%, #2a1a7a 60%, #6d28d9 100%)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ display: "flex", background: "#dc2626", padding: "8px 18px", borderRadius: 999 }}>News</div>
          <div style={{ display: "flex", opacity: 0.8 }}>{story ? newsCategory(story.category).name : NEWS.country}</div>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 80 ? 54 : 64, fontWeight: 800, lineHeight: 1.15 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.85 }}>
          <div style={{ display: "flex" }}>HomiqueGuide {NEWS.country} · News &amp; Insights</div>
          <div style={{ display: "flex" }}>{story ? formatNewsDate(story.date) : ""}</div>
        </div>
      </div>
    ),
    size
  );
}
