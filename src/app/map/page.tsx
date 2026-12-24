import type { Metadata } from "next";
import { MapScreen } from "@/components/map-screen";

export const metadata: Metadata = {
  title: "Map — Where To Poo",
};

export default function MapPage() {
  return <MapScreen />;
}
