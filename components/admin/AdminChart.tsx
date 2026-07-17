"use client";

type ChartData = { label: string; value: number; color?: string };

type AdminChartProps = {
 title: string;
 data: ChartData[];
 type?: "bar" | "line";
};

const DEFAULT_COLORS = ["var(--admin-chart-1)", "var(--admin-chart-2)", "var(--admin-chart-3)", "var(--admin-chart-4)"];

export default function AdminChart({ title, data, type = "bar" }: AdminChartProps) {
 const max = Math.max(...data.map((d) => d.value), 1);

 return (
 <div className="admin-card p-5">
 <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
 {type === "bar" ? (
 <div className="flex h-40 items-end gap-2" role="img" aria-label={`${title} chart`}>
 {data.map((item, i) => (
 <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
 <span className="text-xs font-medium text-muted">{item.value}</span>
 <div
 className="admin-chart-bar w-full rounded-t-md"
 style={{
 height: `${(item.value / max) * 100}%`,
 minHeight: item.value > 0 ? "4px" : "0",
 backgroundColor: item.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
 }}
 />
 <span className="truncate text-[10px] text-muted">{item.label}</span>
 </div>
 ))}
 </div>
 ) : (
 <div className="space-y-3">
 {data.map((item, i) => (
 <div key={item.label}>
 <div className="mb-1 flex justify-between text-xs">
 <span className="text-muted">{item.label}</span>
 <span className="font-medium text-foreground">{item.value}</span>
 </div>
 <div className="h-2 overflow-hidden rounded-full bg-surface">
 <div
 className="admin-chart-bar h-full rounded-full"
 style={{
 width: `${(item.value / max) * 100}%`,
 backgroundColor: item.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
 }}
 />
 </div>
 </div>
 ))}
 </div>
 )}
 </div>
 );
}
