import { useState, useEffect, useCallback } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/supabase/client";
import { useResumeData } from "@/hooks/use-resume-data";
import { useTheme } from "@/hooks/use-theme";
import { trackVisit } from "@/hooks/use-visit-stats";
import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/HeroSection";
import { EducationSection } from "@/components/EducationSection";
import { InternshipSection } from "@/components/InternshipSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResearchSection } from "@/components/ResearchSection";
import { AwardsSection } from "@/components/AwardsSection";
import { CampusSection } from "@/components/CampusSection";
import { SkillsSection } from "@/components/SkillsSection";
import { StatementSection } from "@/components/StatementSection";
import { Footer } from "@/components/Footer";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { data, loading, saveSection } = useResumeData();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    trackVisit();
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);

      if (session) {
        // 检查是否为管理员（通过 user_roles 表或特定邮箱）
        const { data: roleRow } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id)
          .maybeSingle();
        setIsAdmin(roleRow?.role === "admin" || session.user.email === "1791303902@qq.com");
      } else {
        setIsAdmin(false);
      }
    };

    checkAuth();

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setIsLoggedIn(!!session);
      if (session) {
        const { data: roleRow } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id)
          .maybeSingle();
        setIsAdmin(roleRow?.role === "admin" || session.user.email === "1791303902@qq.com");
      } else {
        setIsAdmin(false);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleSave = useCallback(
    async (section: string, content: unknown) => {
      try {
        await saveSection(section as Parameters<typeof saveSection>[0], content);
        toast.success("保存成功");
      } catch (err) {
        const msg = err instanceof Error ? err.message : "保存失败";
        toast.error(msg);
      }
    },
    [saveSection]
  );

  const handleLoginClick = () => navigate({ to: "/login" });
  const handleAdminClick = () => navigate({ to: "/admin" });
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setIsEditing(false);
    toast.success("已退出登录");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-mono text-sm text-muted-foreground animate-pulse">Loading resume...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar
        theme={theme}
        onToggleTheme={toggle}
        isLoggedIn={isLoggedIn}
        onLoginClick={handleLoginClick}
        onAdminClick={handleAdminClick}
        onLogout={handleLogout}
      />

      {/* 编辑按钮 - 仅管理员可见，固定在左下角避免遮挡内容 */}
      {isAdmin && (
        <div className="no-print fixed bottom-6 left-6 z-50">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded-lg font-mono text-sm shadow-lg transition-all ${
              isEditing
                ? "bg-neon text-neon-foreground"
                : "bg-card border border-neon/40 text-neon hover:bg-glow"
            }`}
          >
            {isEditing ? "✓ 完成编辑" : "✎ 编辑模式"}
          </button>
        </div>
      )}


      <main>
        <HeroSection
          data={data.hero}
          isEditing={isEditing}
          onSave={(d) => handleSave("hero", d)}
        />

        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <EducationSection
            data={data.education}
            isEditing={isEditing}
            onSave={(d) => handleSave("education", d)}
          />

          <InternshipSection
            data={data.internships}
            isEditing={isEditing}
            onSave={(d) => handleSave("internships", d)}
          />

          <ResearchSection
            data={data.research}
            isEditing={isEditing}
            onSave={(d) => handleSave("research", d)}
          />

          <ProjectsSection
            data={data.projects}
            isEditing={isEditing}
            onSave={(d) => handleSave("projects", d)}
          />

          <AwardsSection
            data={data.awards || []}
            isEditing={isEditing}
            onSave={(d) => handleSave("awards", d)}
          />

          <CampusSection
            data={data.campus || []}
            isEditing={isEditing}
            onSave={(d) => handleSave("campus", d)}
          />

          <SkillsSection
            data={data.skills || { languages: [], aiTools: [], english: [], talents: [] }}
            isEditing={isEditing}
            onSave={(d) => handleSave("skills", d)}
          />

          <StatementSection
            data={data.statement || []}
            isEditing={isEditing}
            onSave={(d) => handleSave("statement", d)}
          />
        </div>

        <Footer data={data.hero} />
      </main>
    </div>
  );
}
