import { useState, useEffect } from "react";
import { Code2, Sparkles, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { SkillsData } from "@/types";

interface Props {
  data: SkillsData;
  isEditing: boolean;
  onSave: (data: SkillsData) => void;
}

const DEFAULT_SKILLS: SkillsData = {
  languages: [],
  aiTools: [],
  english: [],
  talents: [],
};

export function SkillsSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<SkillsData>(data || DEFAULT_SKILLS);
  const [saved, setSaved] = useState(false);

  const items = isEditing ? editData : data;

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

  return (
    <section id="skills" className="scroll-mt-20 py-12">
      <div className="flex items-center gap-2 mb-6">
        <Code2 className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">07 / 专业技能</h3>
        {isEditing && (
          <div className="flex gap-2 ml-auto">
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
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">编程语言（逗号分隔）</label>
            <Input
              value={editData.languages.join(", ")}
              onChange={(e) => setEditData({ ...editData, languages: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">AI 工具（逗号分隔）</label>
            <Input
              value={editData.aiTools.join(", ")}
              onChange={(e) => setEditData({ ...editData, aiTools: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">英语能力（逗号分隔）</label>
            <Input
              value={editData.english.join(", ")}
              onChange={(e) => setEditData({ ...editData, english: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">个人特长（逗号分隔）</label>
            <Input
              value={editData.talents.join(", ")}
              onChange={(e) => setEditData({ ...editData, talents: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
            />
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground mb-3 font-mono flex items-center gap-1">
              <Code2 size={12} /> 编程语言
            </p>
            <div className="flex flex-wrap gap-2">
              {(items?.languages || []).map((l, i) => (
                <Badge key={i} variant="outline" className="border-neon/40 text-neon font-mono">{l}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-3 font-mono flex items-center gap-1">
              <Sparkles size={12} /> AI 工具
            </p>
            <div className="flex flex-wrap gap-2">
              {(items?.aiTools || []).map((t, i) => (
                <Badge key={i} variant="outline" className="border-neon/40 text-neon font-mono">{t}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-3 font-mono">英语能力</p>
            <div className="flex flex-wrap gap-2">
              {(items?.english || []).map((e, i) => (
                <Badge key={i} variant="outline" className="border-neon/40 text-neon font-mono">{e}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-3 font-mono">个人特长</p>
            <div className="flex flex-wrap gap-2">
              {(items?.talents || []).map((t, i) => (
                <Badge key={i} variant="outline" className="border-neon/40 text-neon font-mono">{t}</Badge>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
