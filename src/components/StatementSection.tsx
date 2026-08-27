import { useState, useEffect } from "react";
import { User, Plus, Trash2, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  data: string[];
  isEditing: boolean;
  onSave: (data: string[]) => void;
}

export function StatementSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<string[]>(data || []);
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

  const addItem = () => setEditData(prev => [...prev, ""]);
  const removeItem = (idx: number) => setEditData(prev => prev.filter((_, i) => i !== idx));
  const updateItem = (idx: number, value: string) => {
    setEditData(prev => prev.map((it, i) => i === idx ? value : it));
  };

  return (
    <section id="statement" className="scroll-mt-24 py-12">
      <div className="flex items-center gap-2 mb-6">
        <User className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">08 / 个人陈述</h3>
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

      {isEditing ? (
        <div className="space-y-2">
          {(items || []).map((item, idx) => (
            <div key={idx} className="flex gap-2">
              <Textarea
                value={item}
                onChange={(e) => updateItem(idx, e.target.value)}
                placeholder="输入陈述内容"
                className="font-mono text-sm min-h-[60px]"
                rows={2}
              />
              <Button size="icon" variant="ghost" onClick={() => removeItem(idx)}>
                <Trash2 size={16} />
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {(items || []).map((s, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="text-neon font-mono text-sm font-bold mt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-sm text-muted-foreground leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
