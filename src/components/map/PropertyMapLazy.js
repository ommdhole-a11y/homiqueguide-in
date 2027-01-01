"use client";
// Leaflet needs the browser, so the map is not drawn on the server.
import dynamic from "next/dynamic";

export default dynamic(() => import("./PropertyMap"), { ssr: false, loading: () => <div className="mx-auto h-[640px] max-w-[1500px] animate-pulse rounded-3xl bg-slate-100" /> });
