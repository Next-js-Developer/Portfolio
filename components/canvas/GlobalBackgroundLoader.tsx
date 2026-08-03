"use client";

import dynamic from "next/dynamic";

// next/dynamic with ssr:false is only permitted inside Client Components,
// hence this thin wrapper — layout.tsx itself stays a Server Component.
const GlobalBackground = dynamic(() => import("./GlobalBackground"), {
  ssr: false,
});

export function GlobalBackgroundLoader() {
  return <GlobalBackground />;
}
