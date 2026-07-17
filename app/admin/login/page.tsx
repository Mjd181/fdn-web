import { Suspense } from "react";
import AdminLoginPage from "./AdminLoginClient";

export const metadata = {
 title: "Sign In — FDN CMS",
};

export default function LoginPage() {
 return (
 <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
 <AdminLoginPage />
 </Suspense>
 );
}
