import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import { Eye, Calendar, Clock, Monitor, Globe } from "lucide-react";
import type { VisitStats } from "@/types";

interface StatsDashboardProps {
  stats: VisitStats | null;
  loading: boolean;
}

const PIE_COLORS = [
  "var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)",
  "var(--color-chart-4)", "var(--color-chart-5)",
];

function StatCard({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5 card-hover">
      <div className="flex items-center gap-2 text-muted-foreground mb-2">
        <Icon size={16} />
        <span className="text-sm">{label}</span>
      </div>
      <p className="text-2xl font-bold text-neon font-mono">{value}</p>
    </div>
  );
}

export function StatsDashboard({ stats, loading }: StatsDashboardProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        <p className="font-mono text-sm">加载统计数据中...</p>
      </div>
    );
  }

  if (!stats || stats.total === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-2">
        <Eye size={32} className="opacity-40" />
        <p className="text-sm">暂无访客数据</p>
      </div>
    );
  }

  const lastVisitStr = stats.lastVisit
    ? new Date(stats.lastVisit).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    : "—";

  const trendData = stats.dailyTrend.map((d) => ({
    date: d.date.slice(5),
    访问量: d.count,
  }));

  return (
    <div className="space-y-6">
      {/* 概览卡 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 reveal">
        <StatCard icon={Eye} label="总浏览量" value={stats.total} />
        <StatCard icon={Calendar} label="今日访问" value={stats.today} />
        <StatCard icon={Clock} label="最近访问" value={lastVisitStr} />
      </div>

      {/* 趋势图 */}
      <div className="rounded-lg border border-border bg-card p-5 reveal">
        <h3 className="text-sm font-medium text-muted-foreground mb-4 font-mono">近30天浏览趋势</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} />
            <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Line type="monotone" dataKey="访问量" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 来源 + 设备 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-border bg-card p-5 reveal">
          <h3 className="text-sm font-medium text-muted-foreground mb-4 font-mono flex items-center gap-2">
            <Globe size={14} /> 来源分布
          </h3>
          {stats.sourceDist.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={stats.sourceDist}
                  dataKey="count"
                  nameKey="source"
                  cx="50%" cy="50%"
                  outerRadius={70}
                  innerRadius={40}
                  paddingAngle={2}
                >
                  {stats.sourceDist.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-muted-foreground py-10 text-center">暂无数据</p>
          )}
          <div className="flex flex-wrap gap-2 mt-2">
            {stats.sourceDist.map((s, i) => (
              <span key={s.source} className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                {s.source} ({s.count})
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5 reveal">
          <h3 className="text-sm font-medium text-muted-foreground mb-4 font-mono flex items-center gap-2">
            <Monitor size={14} /> 设备分布
          </h3>
          {stats.deviceDist.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.deviceDist}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="device" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-muted-foreground py-10 text-center">暂无数据</p>
          )}
        </div>
      </div>

      {/* 最近访问记录 */}
      <div className="rounded-lg border border-border bg-card p-5 reveal">
        <h3 className="text-sm font-medium text-muted-foreground mb-4 font-mono">最近访问记录</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left py-2 px-2 font-medium">时间</th>
                <th className="text-left py-2 px-2 font-medium">来源</th>
                <th className="text-left py-2 px-2 font-medium">设备</th>
                <th className="text-left py-2 px-2 font-medium">系统</th>
                <th className="text-left py-2 px-2 font-medium">浏览器</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentVisits.map((v) => (
                <tr key={v.id} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-2 px-2 text-muted-foreground font-mono text-xs">
                    {new Date(v.visited_at).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="py-2 px-2">{v.source || "direct"}</td>
                  <td className="py-2 px-2">{v.device_type || "—"}</td>
                  <td className="py-2 px-2">{v.os_name || "—"}</td>
                  <td className="py-2 px-2">{v.browser_name || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
