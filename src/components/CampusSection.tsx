import { useState } from "react";
import { Users, Plus, Trash2, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { CampusItem } from "@/types";

interface Props {
  data: CampusItem[];
  isEditing: boolean;
  onSave: (data: CampusItem[]) => void;
}

const DEFAULT_ITEM: CampusItem = {
  role: "",
  org: "",
  period: "",
  details: [],
};

export function CampusSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<CampusItem[]>(data);
  const [saved, setSaved] = useState(false);
  const items = isEditing ? editData : data;

  const addItem = () => setEditData(prev => [...prev, { ...DEFAULT_ITEM }]);
  const removeItem = (idx: number) => setEditData(prev => prev.filter((_, i) => i !== idx));
  const updateItem = (idx: number, field: keyof CampusItem, value: string | string[]) => {
    setEditData(prev => prev.map((it, i) => i === idx ? { ...it, [field]: value } : it));
  };

  const handleSave = () => {
    onSave(editData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section id="campus" className="scroll-mt-24 py-12">
      <div className="flex items-center gap-2 mb-6">
        <Users className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">06 / 校园实践</h3>
        {isEditing && (
          <div className="flex gap-2 ml-auto">
            <Button size="sm" variant="outline" onClick={addItem}>
              <Plus size={14} className="mr-1" /> 添加
            </Button>
            <Button size="sm" onClick={handleSave} variant={saved ? "secondary" : "default"}>
              {saved ? <Check size={14} className="mr-1" /> : <Save size={14} className="mr-1" />}
              {saved ? "已保存" : "保存"}
            </Button>
          </div>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((c, i) => (
          <div key={i} className="p-4 border border-border rounded-lg card-hover bg-card/50">
            {isEditing ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={c.role}
                    placeholder="角色"
                    onChange={(e) => updateItem(i, "role", e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    value={c.org}
                    placeholder="组织"
                    onChange={(e) => updateItem(i, "org", e.target.value)}
                    className="flex-1"
                  />
                  <Button size="icon" variant="ghost" onClick={() => removeItem(i)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
                <Input
                  value={c.period}
                  placeholder="时间段"
                  onChange={(e) => updateItem(i, "period", e.target.value)}
                />
                <Textarea
                  value={c.details.join("\n")}
                  placeholder="要点（每行一条）"
                  rows={3}
                  onChange={(e) => updateItem(i, "details", e.target.value.split("\n").filter(Boolean))}
                />
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-medium text-sm">{c.role}</span>
                  <span className="text-xs text-muted-foreground font-mono">{c.period}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{c.org}</p>
                {c.details?.length > 0 && (
                  <ul className="space-y-1">
                    {c.details.map((d, j) => (
                      <li key={j} className="text-xs text-muted-foreground flex gap-1.5">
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
