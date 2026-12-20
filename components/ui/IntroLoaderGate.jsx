"use client";

import { usePathname } from "next/navigation";
import IntroLoader from "@/components/ui/IntroLoader";

export default function IntroLoaderGate() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <IntroLoader />;
}
