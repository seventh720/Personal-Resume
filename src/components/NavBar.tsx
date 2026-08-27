import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, LogIn, LayoutDashboard, LogOut } from "lucide-react";

interface NavBarProps {
  theme: string;
  onToggleTheme: () => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onAdminClick: () => void;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: "education", label: "教育背景" },
  { id: "internships", label: "实习经历" },
  { id: "research", label: "科研项目" },
  { id: "projects", label: "作品集" },
  { id: "awards", label: "荣誉奖项" },
  { id: "campus", label: "校园实践" },
  { id: "skills", label: "技能" },
  { id: "statement", label: "个人陈述" },
];

export function NavBar({ theme, onToggleTheme, isLoggedIn, onLoginClick, onAdminClick, onLogout }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-lg font-bold text-neon">{"<"}</span>
          <span className="text-base font-bold tracking-tight">陆俊屹</span>
          <span className="hidden sm:inline text-xs text-muted-foreground font-mono">AI Agent Engineer</span>
          <span className="font-mono text-lg font-bold text-neon">{"/>"}</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-neon transition-colors rounded-md hover:bg-glow"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-md text-muted-foreground hover:text-neon hover:bg-glow transition-colors"
            aria-label="切换主题"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* 管理入口始终显示 */}
          <button
            onClick={onAdminClick}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border border-neon text-neon hover:bg-glow transition-colors"
          >
            <LayoutDashboard size={16} />
            管理
          </button>

          {/* 仅登录后显示退出按钮 */}
          {isLoggedIn && (
            <button
              onClick={onLogout}
              className="p-2 rounded-md text-muted-foreground hover:text-destructive transition-colors"
              aria-label="退出登录"
            >
              <LogOut size={18} />
            </button>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-neon transition-colors"
            aria-label="菜单"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="lg:hidden bg-card/95 backdrop-blur-xl border-b border-border">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-2 text-sm text-left text-muted-foreground hover:text-neon hover:bg-glow rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { onAdminClick(); setMenuOpen(false); }}
              className="px-3 py-2 text-sm text-left text-neon hover:bg-glow rounded-md transition-colors"
            >
              管理面板
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
