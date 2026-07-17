import type { Metadata } from "next";
import { AdminProvider } from "@/components/admin/AdminProvider";
import "./admin.css";

export const metadata: Metadata = {
 title: "FDN CMS — Admin Portal",
 robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
 return <AdminProvider>{children}</AdminProvider>;
}
