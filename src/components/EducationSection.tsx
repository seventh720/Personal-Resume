import { useState, useEffect } from "react";
import { GraduationCap, Plus, Trash2, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { EducationItem } from "@/types";

interface Props {
  data: EducationItem[];
  isEditing: boolean;
  onSave: (data: EducationItem[]) => void;
}

const DEFAULT_ITEM: EducationItem = {
  school: "",
  major: "",
  degree: "",
  period: "",
  details: [],
  courses: [],
};

export function EducationSection({ data, isEditing, onSave }: Props) {
  const [editData, setEditData] = useState<EducationItem[]>(data);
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

  const updateItem = (idx: number, field: keyof EducationItem, value: string | string[]) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  };

  const addItem = () => setEditData((prev) => [...prev, { ...DEFAULT_ITEM }]);
  const removeItem = (idx: number) => setEditData((prev) => prev.filter((_, i) => i !== idx));

  const addDetail = (idx: number) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, details: [...it.details, ""] } : it)));
  };
  const updateDetail = (idx: number, di: number, value: string) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, details: it.details.map((d, j) => (j === di ? value : d)) } : it)));
  };
  const removeDetail = (idx: number, di: number) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, details: it.details.filter((_, j) => j !== di) } : it)));
  };

  const addCourse = (idx: number) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, courses: [...it.courses, ""] } : it)));
  };
  const updateCourse = (idx: number, ci: number, value: string) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, courses: it.courses.map((c, j) => (j === ci ? value : c)) } : it)));
  };
  const removeCourse = (idx: number, ci: number) => {
    setEditData((prev) => prev.map((it, i) => (i === idx ? { ...it, courses: it.courses.filter((_, j) => j !== ci) } : it)));
  };

  return (
    <section id="education" className="scroll-mt-20 py-12">
      <div className="flex items-center gap-2 mb-6">
        <GraduationCap className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">01 / 教育背景</h3>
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
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="p-4 border border-border rounded-lg card-hover bg-card/50">
            {isEditing ? (
              <div className="space-y-2">
                <Input
                  value={item.school}
                  onChange={(e) => updateItem(idx, "school", e.target.value)}
                  placeholder="学校"
                  className="font-semibold"
                />
                <div className="flex gap-2">
                  <Input
                    value={item.major}
                    onChange={(e) => updateItem(idx, "major", e.target.value)}
                    placeholder="专业"
                    className="flex-1"
                  />
                  <Input
                    value={item.degree}
                    onChange={(e) => updateItem(idx, "degree", e.target.value)}
                    placeholder="学位"
                    className="w-24"
                  />
                  <Input
                    value={item.period}
                    onChange={(e) => updateItem(idx, "period", e.target.value)}
                    placeholder="时间段"
                    className="w-40"
                  />
                  <Button size="icon" variant="ghost" onClick={() => removeItem(idx)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
                {item.details.map((d, di) => (
                  <div key={di} className="flex gap-2">
                    <Input
                      value={d}
                      onChange={(e) => updateDetail(idx, di, e.target.value)}
                      placeholder="详情"
                      className="text-sm"
                    />
                    <Button size="icon" variant="ghost" onClick={() => removeDetail(idx, di)}>
                      <Trash2 size={14} className="text-destructive" />
                    </Button>
                  </div>
                ))}
                <Button size="sm" variant="ghost" onClick={() => addDetail(idx)}>
                  <Plus size={14} className="mr-1" /> 添加详情
                </Button>
                <div className="flex flex-wrap gap-2 mt-2">
                  {item.courses.map((c, ci) => (
                    <div key={ci} className="flex items-center gap-1">
                      <Input
                        value={c}
                        onChange={(e) => updateCourse(idx, ci, e.target.value)}
                        placeholder="课程"
                        className="w-32 text-xs"
                      />
                      <Button size="icon" variant="ghost" onClick={() => removeCourse(idx, ci)}>
                        <Trash2 size={12} className="text-destructive" />
                      </Button>
                    </div>
                  ))}
                  <Button size="sm" variant="ghost" onClick={() => addCourse(idx)}>
                    <Plus size={14} className="mr-1" /> 添加课程
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-medium text-sm">{item.school}</span>
                  <span className="text-xs text-neon font-mono">{item.period}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{item.major} · {item.degree}</p>
                {item.details?.length > 0 && (
                  <ul className="space-y-1 mb-3">
                    {item.details.map((d, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex gap-1.5">
                        <span className="text-neon">›</span> {d}
                      </li>
                    ))}
                  </ul>
                )}
                {item.courses?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.courses.map((c, i) => (
                      <Badge key={i} variant="outline" className="border-neon/40 text-neon font-mono text-xs">
                        {c}
                      </Badge>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
