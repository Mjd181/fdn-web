import AboutSubnav from "@/components/layout/AboutSubnav";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import type { ReactNode } from "react";

type CorporatePageShellProps = {
 children: ReactNode;
 showSubnav?: boolean;
};

export default function CorporatePageShell({
 children,
 showSubnav = true,
}: CorporatePageShellProps) {
 return (
 <>
 <Navbar />
 <main id="main-content" className="flex-1 pt-20 lg:pt-24">
 {showSubnav && <AboutSubnav />}
 {children}
 </main>
 <Footer />
 </>
 );
}
