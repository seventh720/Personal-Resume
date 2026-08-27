import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Mail, Lock, ArrowLeft, LogIn } from "lucide-react";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

const ADMIN_EMAIL = "1791303902@qq.com";

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("请填写邮箱和密码");
      return;
    }
    // 只允许管理员邮箱登录
    if (email !== ADMIN_EMAIL) {
      toast.error("无权限：此邮箱未授权管理");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast.success("登录成功");
      navigate({ to: "/" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "登录失败";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email) {
      toast.error("请先填写邮箱");
      return;
    }
    // 只允许管理员邮箱重置密码
    if (email !== ADMIN_EMAIL) {
      toast.error("无权限：此邮箱未授权管理");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });
      if (error) throw error;
      toast.success("密码重置邮件已发送，请查收邮箱");
      setMode("login");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "发送失败";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background grid-bg p-4">
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 40%, var(--glow), transparent 70%)" }} />
      <div className="relative z-10 w-full max-w-md space-y-6">
        <button
          onClick={() => navigate({ to: "/" })}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-neon transition-colors"
        >
          <ArrowLeft size={16} /> 返回简历
        </button>

        <div className="rounded-xl border border-border bg-card/80 backdrop-blur-xl p-8 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold gradient-text">
              {mode === "login" ? "管理员登录" : "重置密码"}
            </h1>
            <p className="text-sm text-muted-foreground mt-2 font-mono">
              {mode === "login" ? "// 管理简历内容与访客统计" : "// 发送密码重置邮件到邮箱"}
            </p>
          </div>

            <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                <Mail size={12} /> 邮箱
              </Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="请输入邮箱"
                autoComplete="off"
              />
            </div>
            
            {mode === "login" && (
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                  <Lock size={12} /> 密码
                </Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
              </div>
            )}

            {mode === "login" ? (
              <>
                <Button
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full bg-neon text-neon-foreground hover:bg-neon/90"
                  type="button"
                >
                  <LogIn size={16} className="mr-2" />
                  {loading ? "登录中..." : "登录"}
                </Button>
                <div className="flex items-center justify-center text-xs">
                  <button 
                    onClick={() => setMode("reset")} 
                    className="text-muted-foreground hover:text-neon"
                  >
                    忘记密码？
                  </button>
                </div>
              </>
            ) : (
              <>
                <Button
                  onClick={handleResetPassword}
                  disabled={loading}
                  className="w-full bg-neon text-neon-foreground hover:bg-neon/90"
                  type="button"
                >
                  {loading ? "发送中..." : "发送重置邮件"}
                </Button>
                <button 
                  onClick={() => setMode("login")} 
                  className="w-full text-xs text-muted-foreground hover:text-neon text-center"
                >
                  返回登录
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
