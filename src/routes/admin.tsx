import { useState, useEffect, useRef } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/supabase/client";
import { useVisitStats } from "@/hooks/use-visit-stats";
import { StatsDashboard } from "@/components/StatsDashboard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, LogOut, BarChart3, ExternalLink, Upload, FileText, Download } from "lucide-react";
import { toast } from "sonner";
import { decode } from "base64-arraybuffer";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { stats, loading, reload } = useVisitStats(authChecked && isAdmin);
  const [uploading, setUploading] = useState(false);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 获取当前简历URL
  useEffect(() => {
    const fetchResumeUrl = async () => {
      const { data } = await supabase.storage
        .from("resumes")
        .getPublicUrl("lu-junyi-resume.pdf");
      if (data?.publicUrl) {
        setResumeUrl(data.publicUrl);
      }
    };
    if (authChecked && isAdmin) {
      fetchResumeUrl();
    }
  }, [authChecked, isAdmin]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("请上传PDF格式的文件");
      return;
    }

    setUploading(true);
    try {
      // 读取文件为base64
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = (event.target?.result as string).split(",")[1];
        const { error } = await supabase.storage
          .from("resumes")
          .upload("lu-junyi-resume.pdf", decode(base64), {
            contentType: "application/pdf",
            upsert: true,
          });

        if (error) {
          toast.error(`上传失败: ${error.message}`);
        } else {
          const { data } = await supabase.storage
            .from("resumes")
            .getPublicUrl("lu-junyi-resume.pdf");
          setResumeUrl(data.publicUrl);
          toast.success("简历上传成功");
        }
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      toast.error("上传过程中出错");
      setUploading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate({ to: "/login", replace: true });
        return;
      }

      // 检查 admin 角色
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (cancelled) return;

      // 检查是否为管理员（通过 user_roles 表或特定邮箱）
      const isAdminUser = roleRow?.role === "admin" || session.user.email === "1791303902@qq.com";

      if (isAdminUser) {
        setIsAdmin(true);
        // 如果是邮箱匹配但无角色记录，自动创建 admin 角色
        if (!roleRow && session.user.email === "1791303902@qq.com") {
          await supabase.from("user_roles").insert({ user_id: session.user.id, role: "admin" });
        }
      } else {
        // 非管理员只能查看简历，无法进入管理面板
        toast.error("无管理权限");
        navigate({ to: "/", replace: true });
        return;
      }
      setAuthChecked(true);
    };
    check();
    return () => { cancelled = true; };
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("已退出登录");
    navigate({ to: "/" });
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-mono text-sm text-muted-foreground animate-pulse">验证权限中...</p>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="no-print sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate({ to: "/" })}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-neon transition-colors"
            >
              <ArrowLeft size={16} /> 返回简历
            </button>
            <span className="text-border">|</span>
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-neon" />
              <span className="font-bold">管理面板</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/" })}
              className="border-neon/30 text-neon hover:bg-glow"
            >
              <ExternalLink size={14} className="mr-1" /> 查看简历
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut size={14} className="mr-1" /> 退出
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* 简历管理 */}
        <div className="reveal">
          <h1 className="text-2xl font-bold gradient-text mb-2">简历管理</h1>
          <p className="text-sm text-muted-foreground font-mono mb-6">// 上传简历PDF供访客下载</p>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <FileText className="text-neon" size={24} />
                  <span className="font-medium">简历PDF文件</span>
                </div>
                {resumeUrl ? (
                  <p className="text-sm text-muted-foreground font-mono truncate max-w-md">
                    已上传: lu-junyi-resume.pdf
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">尚未上传简历</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="border-neon/30 hover:border-neon"
                >
                  <Upload size={14} className="mr-1" />
                  {uploading ? "上传中..." : "上传简历"}
                </Button>
                {resumeUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(resumeUrl, "_blank")}
                    className="border-neon/30 text-neon hover:bg-glow"
                  >
                    <Download size={14} className="mr-1" /> 预览
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 访客统计 */}
        <div className="reveal">
          <h1 className="text-2xl font-bold gradient-text mb-2">访客统计</h1>
          <p className="text-sm text-muted-foreground font-mono mb-6">// 查看谁看了你的简历</p>

          <StatsDashboard stats={stats} loading={loading} />

          <div className="mt-8 text-center">
            <Button variant="outline" size="sm" onClick={reload} disabled={loading}>
              刷新数据
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
