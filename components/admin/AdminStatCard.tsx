import { cn } from "@/lib/cn";

type AdminStatCardProps = {
 label: string;
 value: string | number;
 change?: string;
 trend?: "up" | "down" | "neutral";
 icon?: string;
};

export default function AdminStatCard({ label, value, change, trend, icon }: AdminStatCardProps) {
 return (
 <div className="admin-card admin-stat-gradient p-5">
 <div className="flex items-start justify-between">
 <div>
 <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
 <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
 {change && (
 <p
 className={cn(
 "mt-1 text-xs font-medium",
 trend === "up" && "text-emerald-600",
 trend === "down" && "text-red-500",
 trend === "neutral" && "text-muted",
 )}
 >
 {change}
 </p>
 )}
 </div>
 {icon && (
 <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-lg text-accent" aria-hidden>
 {icon}
 </span>
 )}
 </div>
 </div>
 );
}
