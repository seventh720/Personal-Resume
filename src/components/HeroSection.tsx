import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Download, MessageSquare, Save, Check, QrCode } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/supabase/client";
import type { HeroData } from "@/types";

interface HeroSectionProps {
  data: HeroData;
  isEditing: boolean;
  onSave: (data: HeroData) => void;
}

export function HeroSection({ data, isEditing, onSave }: HeroSectionProps) {
  const [editData, setEditData] = useState<HeroData>(data);
  const [saved, setSaved] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);

  // 获取简历PDF链接
  useEffect(() => {
    const fetchResumeUrl = async () => {
      const { data: urlData } = await supabase.storage
        .from("resumes")
        .getPublicUrl("lu-junyi-resume.pdf");
      if (urlData?.publicUrl) {
        try {
          const response = await fetch(urlData.publicUrl, { method: "HEAD" });
          if (response.ok) {
            setResumeUrl(urlData.publicUrl);
          }
        } catch {
          // 文件不存在，保持null
        }
      }
    };
    fetchResumeUrl();
  }, []);

  useEffect(() => {
    if (saved) {
      const timer = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [saved]);

  const handleSave = () => {
    onSave(editData);
    setSaved(true);
  };

  const handleContact = () => {
    setShowQR(true);
  };

  const handleDownload = () => {
    if (resumeUrl) {
      window.open(resumeUrl, "_blank");
    } else {
      toast.error("简历PDF尚未上传，请联系管理员");
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg reveal">
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 40%, var(--glow), transparent 70%)" }} />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto w-full">
        {isEditing ? (
          <div className="bg-card border border-border rounded-lg p-6 text-left">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-neon">编辑 Hero 区</h2>
              <Button
                size="sm"
                onClick={handleSave}
                className={saved ? "bg-green-600 hover:bg-green-700" : ""}
              >
                {saved ? (
                  <><Check size={14} className="mr-1" /> 已保存</>
                ) : (
                  <><Save size={14} className="mr-1" /> 保存</>
                )}
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">姓名</label>
                <Input
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">职位</label>
                <Input
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs text-muted-foreground font-mono mb-1 block">简介</label>
                <Input
                  value={editData.tagline}
                  onChange={(e) => setEditData({ ...editData, tagline: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">地点</label>
                <Input
                  value={editData.location}
                  onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">邮箱</label>
                <Input
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">电话</label>
                <Input
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <p className="font-mono text-xs text-neon mb-4 tracking-widest">// HELLO_WORLD</p>
            <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-4">{data.name}</h1>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-neon/10 text-neon border border-neon/30 rounded-full">
              <span className="size-2 rounded-full bg-neon animate-pulse" />
              <span className="text-sm font-medium">{data.title}</span>
            </div>
            <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-xl mx-auto">{data.tagline}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Mail className="size-4 text-neon" />{data.email}</span>
              <span className="flex items-center gap-1.5"><Phone className="size-4 text-neon" />{data.phone}</span>
              <span className="flex items-center gap-1.5"><MapPin className="size-4 text-neon" />{data.location}</span>
            </div>
            <div className="flex items-center justify-center gap-3 no-print">
              <Button onClick={handleDownload} variant="outline" className="border-neon/30 hover:border-neon">
                <Download className="size-4 mr-2" />下载简历
              </Button>
              <Button onClick={handleContact} className="bg-neon text-neon-foreground hover:opacity-90">
                <MessageSquare className="size-4 mr-2" />联系我
              </Button>
            </div>
          </>
        )}
      </div>

      {/* 微信二维码弹窗 */}
      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="size-5 text-neon" />
              扫码添加微信
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6">
            <img
              src="https://conversation.cdn.meoo.host/conversations/351174779799293952/image/2026-08-27/1787810881712-d602996c33799baf4a8808376715833d.jpg?auth_key=46414f3913302f0a9a5eef2e9058c02ea802ecdcc2f0c218b3c0402222cfc5f5"
              alt="微信二维码"
              className="w-56 h-56 object-contain rounded-lg border border-border"
            />
            <p className="text-sm text-muted-foreground mt-4">微信号：NUS_Victor</p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
