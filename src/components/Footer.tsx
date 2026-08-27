import { Mail, Phone, MapPin, Github, Heart } from "lucide-react";
import type { HeroData } from "@/types";

interface FooterProps {
  data: HeroData;
}

export function Footer({ data }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="reveal border-t border-border bg-card/50">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* 左侧：姓名 + 版权 */}
          <div className="text-center md:text-left">
            <p className="font-mono text-lg font-bold text-foreground">{data.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              © {year} {data.name}. All rights reserved.
            </p>
          </div>

          {/* 中间：联系方式 */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${data.email}`}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-neon"
            >
              <Mail size={15} />
              <span className="hidden sm:inline">{data.email}</span>
            </a>
            <a
              href={`tel:${data.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-neon"
            >
              <Phone size={15} />
              <span className="hidden sm:inline">{data.phone}</span>
            </a>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={15} />
              <span>{data.location}</span>
            </span>
          </div>

          {/* 右侧：社交链接 */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/seventh720"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:border-neon hover:text-neon"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
          </div>
        </div>

        {/* 底部一行 */}
        <div className="mt-8 flex items-center justify-center gap-1.5 border-t border-border pt-6 text-xs text-muted-foreground">
          <span>Built with</span>
          <Heart size={12} className="text-neon" fill="currentColor" />
          <span>React + Tailwind · AI Agent Engineer Resume</span>
        </div>
      </div>
    </footer>
  );
}
