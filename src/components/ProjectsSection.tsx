import { useState, useEffect } from "react";
import { ExternalLink, FolderGit2, Plus, Trash2, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProjectItem } from "@/types";

interface Props {
  data: ProjectItem[];
  isEditing: boolean;
  onSave: (data: ProjectItem[]) => void;
}

const DEFAULT_ITEM: ProjectItem = {
  title: "",
  period: "",
  link: "",
  details: [],
};

export function ProjectsSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<ProjectItem[]>(data);
  const [saved, setSaved] = useState(false);
  const items = isEditing ? editData : data;

  useEffect(() => {
    if (saved) {
      const timer = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [saved]);

  const addItem = () => setEditData((prev) => [...prev, { ...DEFAULT_ITEM, details: [""] }]);
  const removeItem = (idx: number) => setEditData((prev) => prev.filter((_, i) => i !== idx));
  const updateItem = (idx: number, field: keyof ProjectItem, value: string | string[]) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  };
  const addDetail = (idx: number) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, details: [...it.details, ""] } : it)));
  };
  const updateDetail = (idx: number, di: number, value: string) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, details: it.details.map((d, j) => (j === di ? value : d)) } : it)));
  };
  const removeDetail = (idx: number, di: number) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, details: it.details.filter((_, j) => j !== di) } : it)));
  };

  const handleSave = () => {
    onSave(editData);
    setSaved(true);
  };

  return (
    <section id="projects" className="scroll-mt-24 py-12">
      <div className="flex items-center gap-2 mb-6">
        <FolderGit2 className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">04 / 作品集</h3>
        {isEditing && (
          <div className="flex gap-2 ml-auto">
            <Button size="sm" variant="outline" onClick={addItem}>
              <Plus size={14} className="mr-1" /> 添加
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              className={saved ? "bg-green-600 hover:bg-green-700" : ""}
            >
              {saved ? (
                <>
                  <Check size={14} className="mr-1" /> 已保存
                </>
              ) : (
                <>
                  <Save size={14} className="mr-1" /> 保存
                </>
              )}
            </Button>
          </div>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, idx) => (
          <div key={idx} className="p-4 border border-border rounded-lg card-hover bg-card/50">
            {isEditing ? (
              <div className="space-y-2">
                <Input
                  value={item.title}
                  onChange={(e) => updateItem(idx, "title", e.target.value)}
                  placeholder="项目名称"
                  className="font-semibold"
                />
                <div className="flex gap-2">
                  <Input
                    value={item.period}
                    onChange={(e) => updateItem(idx, "period", e.target.value)}
                    placeholder="时间段"
                    className="text-sm"
                  />
                  <Input
                    value={item.link}
                    onChange={(e) => updateItem(idx, "link", e.target.value)}
                    placeholder="链接"
                    className="text-sm"
                  />
                </div>
                {item.details.map((d, di) => (
                  <div key={di} className="flex gap-2">
                    <Input
                      value={d}
                      onChange={(e) => updateDetail(idx, di, e.target.value)}
                      placeholder="详情"
                      className="text-xs"
                    />
                    <Button size="icon" variant="ghost" onClick={() => removeDetail(idx, di)}>
                      <Trash2 size={14} className="text-destructive" />
                    </Button>
                  </div>
                ))}
                <Button size="sm" variant="ghost" onClick={() => addDetail(idx)}>
                  <Plus size={14} className="mr-1" /> 添加详情
                </Button>
                <Button size="icon" variant="ghost" onClick={() => removeItem(idx)} className="ml-auto">
                  <Trash2 size={16} />
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm">{item.title}</h4>
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-neon hover:opacity-70">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-3">{item.period}</p>
                {item.details.length > 0 && (
                  <ul className="space-y-1">
                    {item.details.map((d, di) => (
                      <li key={di} className="text-xs text-muted-foreground flex gap-2">
                        <span className="text-neon shrink-0">▸</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
