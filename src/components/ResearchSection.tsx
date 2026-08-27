import { useState, useEffect } from "react";
import { FlaskConical, Plus, Trash2, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ResearchItem } from "@/types";

interface Props {
  data: ResearchItem[];
  isEditing: boolean;
  onSave: (data: ResearchItem[]) => void;
}

const DEFAULT_ITEM: ResearchItem = {
  title: "",
  period: "",
  role: "",
  details: [],
};

export function ResearchSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<ResearchItem[]>(data);
  const [saved, setSaved] = useState(false);
  const items = isEditing ? editData : data;

  useEffect(() => {
    if (saved) {
      const timer = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [saved]);

  const addItem = () => setEditData((prev) => [...prev, { ...DEFAULT_ITEM }]);
  const removeItem = (idx: number) => setEditData((prev) => prev.filter((_, i) => i !== idx));
  const updateItem = (idx: number, field: keyof ResearchItem, value: string | string[]) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  };

  const handleSave = () => {
    onSave(editData);
    setSaved(true);
  };

  return (
    <section id="research" className="scroll-mt-24 py-12">
      <div className="flex items-center gap-2 mb-6">
        <FlaskConical className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">03 / 科研项目</h3>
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
      <div className="space-y-4">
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
                    className="w-40"
                  />
                  <Input
                    value={item.role}
                    onChange={(e) => updateItem(idx, "role", e.target.value)}
                    placeholder="角色"
                    className="flex-1"
                  />
                  <Button size="icon" variant="ghost" onClick={() => removeItem(idx)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
                <Input
                  value={item.details.join(", ")}
                  onChange={(e) => updateItem(idx, "details", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                  placeholder="详情（逗号分隔）"
                />
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-medium text-sm">{item.title}</span>
                  <span className="text-xs text-neon font-mono">{item.role}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{item.period}</p>
                {item.details?.length > 0 && (
                  <ul className="space-y-1">
                    {item.details.map((d, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex gap-1.5">
                        <span className="text-neon">›</span> {d}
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
