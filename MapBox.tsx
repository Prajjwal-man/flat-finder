"use client";
import AreaMap from "@/components/AreaMap";
import dynamic from "next/dynamic";

// TODO (Task 4b): AreaMap only works in the browser. Load it so it is never rendered on the server.

export default function MapBox({ area }: { area: string }) {
  {ssr: false}
    <p>Loading map...</p>
  return <AreaMap area={area} />;

}
