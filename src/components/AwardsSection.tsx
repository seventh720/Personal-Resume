import { useState, useEffect } from "react";
import { Award, Plus, Trash2, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AwardItem } from "@/types";

interface Props {
  data: AwardItem[];
  isEditing: boolean;
  onSave: (data: AwardItem[]) => void;
}

const DEFAULT_ITEM: AwardItem = { title: "", date: "" };

export function AwardsSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<AwardItem[]>(data);
  const [saved, setSaved] = useState(false);
  const items = isEditing ? editData : data;

  useEffect(() => {
    if (saved) {
      const timer = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [saved]);

  const addItem = () => setEditData(prev => [...prev, { ...DEFAULT_ITEM }]);
  const removeItem = (idx: number) => setEditData(prev => prev.filter((_, i) => i !== idx));
  const updateItem = (idx: number, field: keyof AwardItem, value: string) => {
    setEditData(prev => prev.map((it, i) => i === idx ? { ...it, [field]: value } : it));
  };

  const handleSave = () => {
    onSave(editData);
    setSaved(true);
  };

  return (
    <section id="awards" className="scroll-mt-24 py-12">
      <div className="flex items-center gap-2 mb-6">
        <Award className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">05 / 荣誉奖项</h3>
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
                <><Check size={14} className="mr-1" /> 已保存</>
              ) : (
                <><Save size={14} className="mr-1" /> 保存</>
              )}
            </Button>
          </div>
        )}
      </div>
      <div className="relative pl-6 border-l border-border space-y-4">
        {items.map((item, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-neon border-2 border-background" />
            <div className="flex items-baseline justify-between gap-4">
              {isEditing ? (
                <div className="flex gap-2 flex-1">
                  <Input
                    value={item.title}
                    onChange={(e) => updateItem(i, "title", e.target.value)}
                    placeholder="奖项名称"
                    className="flex-1"
                  />
                  <Input
                    value={item.date}
                    onChange={(e) => updateItem(i, "date", e.target.value)}
                    placeholder="时间"
                    className="w-32"
                  />
                  <Button size="icon" variant="ghost" onClick={() => removeItem(i)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              ) : (
                <>
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">{item.date}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
