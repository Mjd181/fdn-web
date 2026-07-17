import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import type { ReactNode } from "react";

export default function ProjectsPageShell({ children }: { children: ReactNode }) {
 return (
 <>
 <Navbar />
 <main id="main-content" className="flex-1 pt-20 lg:pt-24">{children}</main>
 <Footer />
 </>
 );
}
