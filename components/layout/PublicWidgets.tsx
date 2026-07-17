"use client";

import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const LiveChatWidget = dynamic(() => import("@/components/ui/LiveChatWidget"));
const FloatingContactCTA = dynamic(() => import("@/components/ui/FloatingContactCTA"));

export default function PublicWidgets() {
 const pathname = usePathname();
 if (pathname.startsWith("/admin")) return null;

 return (
 <>
 <FloatingContactCTA />
 <LiveChatWidget />
 </>
 );
}
