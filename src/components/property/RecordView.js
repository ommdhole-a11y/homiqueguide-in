"use client";

import { useEffect } from "react";
import { addRecent } from "@/lib/recent";

// Adds the listing to "Recently viewed" on the Activities page.
export default function RecordView({ property }) {
  useEffect(() => {
    addRecent(property);
  }, [property.slug]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
