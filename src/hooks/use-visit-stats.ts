import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/supabase/client";
import type { VisitStats, VisitorRecord } from "@/types";

function getSessionId(): string {
  const KEY = "resume_session_id";
  let sid = sessionStorage.getItem(KEY);
  if (!sid) {
    sid = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(KEY, sid);
  }
  return sid;
}

function parseDeviceInfo() {
  const ua = navigator.userAgent;
  const isMobile = /Mobile|Android|iPhone|iPad/i.test(ua);
  const device = isMobile ? "Mobile" : "PC";

  let os = "Unknown";
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/Mac OS/i.test(ua)) os = "macOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad/i.test(ua)) os = "iOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Unknown";
  if (/Edg/i.test(ua)) browser = "Edge";
  else if (/Chrome/i.test(ua)) browser = "Chrome";
  else if (/Firefox/i.test(ua)) browser = "Firefox";
  else if (/Safari/i.test(ua)) browser = "Safari";

  return { device, os, browser };
}

function parseSource(referer: string): string {
  if (!referer) return "direct";
  if (/google/i.test(referer)) return "Google";
  if (/bing/i.test(referer)) return "Bing";
  if (/baidu/i.test(referer)) return "Baidu";
  if (/github/i.test(referer)) return "GitHub";
  if (/linkedin/i.test(referer)) return "LinkedIn";
  try {
    const url = new URL(referer);
    return url.hostname;
  } catch {
    return "direct";
  }
}

export function trackVisit() {
  const sessionId = getSessionId();
  const { device, os, browser } = parseDeviceInfo();
  const referer = document.referrer || "";
  const source = parseSource(referer);

  supabase
    .from("visitor_stats")
    .insert({
      session_id: sessionId,
      referer: referer || null,
      source,
      device_type: device,
      os_name: os,
      browser_name: browser,
      country: null,
      region: null,
      user_agent: ua.slice(0, 500),
    })
    .then(({ error }) => {
      if (error) console.warn("访客统计写入失败:", error.message);
    });
}

const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";

export function useVisitStats(enabled: boolean) {
  const [stats, setStats] = useState<VisitStats | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    try {
      const { data: all, error } = await supabase
        .from("visitor_stats")
        .select("*")
        .order("visited_at", { ascending: false })
        .limit(500);

      if (error || !all) {
        setLoading(false);
        return;
      }

      const records = all as VisitorRecord[];
      const total = records.length;
      const todayStr = new Date().toISOString().slice(0, 10);
      const today = records.filter((r) => r.visited_at.slice(0, 10) === todayStr).length;
      const lastVisit = records.length > 0 ? records[0].visited_at : null;

      // 近30天趋势
      const dailyMap: Record<string, number> = {};
      for (let i = 29; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        dailyMap[d.toISOString().slice(0, 10)] = 0;
      }
      for (const r of records) {
        const day = r.visited_at.slice(0, 10);
        if (day in dailyMap) dailyMap[day]++;
      }
      const dailyTrend = Object.entries(dailyMap).map(([date, count]) => ({ date, count }));

      // 来源分布
      const sourceMap: Record<string, number> = {};
      for (const r of records) {
        const s = r.source || "direct";
        sourceMap[s] = (sourceMap[s] || 0) + 1;
      }
      const sourceDist = Object.entries(sourceMap).map(([source, count]) => ({ source, count }));

      // 设备分布
      const deviceMap: Record<string, number> = {};
      for (const r of records) {
        const d = r.device_type || "Unknown";
        deviceMap[d] = (deviceMap[d] || 0) + 1;
      }
      const deviceDist = Object.entries(deviceMap).map(([device, count]) => ({ device, count }));

      setStats({
        total,
        today,
        lastVisit,
        dailyTrend,
        sourceDist,
        deviceDist,
        recentVisits: records.slice(0, 20),
      });
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (enabled) load();
  }, [enabled, load]);

  return { stats, loading, reload: load };
}
