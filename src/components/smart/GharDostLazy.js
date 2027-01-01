"use client";
// The chat loads only in the browser, after the page.
import dynamic from "next/dynamic";

export default dynamic(() => import("./GharDost"), { ssr: false });
