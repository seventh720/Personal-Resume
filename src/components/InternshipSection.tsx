import { useState, useEffect } from "react";
import { Briefcase, ChevronDown, Plus, Trash2, GripVertical, Check } from "lucide-react";
import type { InternshipItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  data: InternshipItem[];
  isEditing: boolean;
  onSave: (data: InternshipItem[]) => void;
}

const DEFAULT_ITEM: InternshipItem = {
  company: "",
  role: "",
  location: "",
  period: "",
  highlights: [],
};

export function InternshipSection({ data, isEditing, onSave }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [editData, setEditData] = useState<InternshipItem[]>(data);
  const [saved, setSaved] = useState(false);

  const items = isEditing ? editData : data;

  useEffect(() => {
    if (saved) {
      const timer = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [saved]);

  const update = (idx: number, field: keyof InternshipItem, val: string) => {
    setEditData((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const updateHighlight = (idx: number, hi: number, val: string) => {
    setEditData((prev) => {
      const next = [...prev];
      const highlights = [...next[idx].highlights];
      highlights[hi] = val;
      next[idx] = { ...next[idx], highlights };
      return next;
    });
  };

  const addHighlight = (idx: number) => {
    setEditData((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], highlights: [...next[idx].highlights, ""] };
      return next;
    });
  };

  const delHighlight = (idx: number, hi: number) => {
    setEditData((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], highlights: next[idx].highlights.filter((_, i) => i !== hi) };
      return next;
    });
  };

  const addInternship = () => {
    setEditData((prev) => [...prev, { ...DEFAULT_ITEM }]);
    setOpenIdx(editData.length);
  };

  const delInternship = (idx: number) => {
    setEditData((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    onSave(editData);
    setSaved(true);
  };

  return (
    <section id="internships" className="scroll-mt-20 py-12">
      <div className="reveal flex items-center gap-2 mb-8">
        <Briefcase className="text-neon" size={20} />
        <h3 className="text-lg font-semibold text-neon font-mono">02 / 实习经历</h3>
        {isEditing && (
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={addInternship}>
              <Plus size={14} className="mr-1" /> 添加
            </Button>
            <Button size="sm" onClick={handleSave} className={saved ? "bg-green-600 hover:bg-green-700" : ""}>
              {saved ? <><Check size={14} className="mr-1" /> 已保存</> : "保存"}
            </Button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="reveal card-hover p-4 border border-border rounded-lg bg-card/50"
            data-reveal-delay={idx * 80}
          >
            {/* Header row */}
            <div className="flex items-start justify-between gap-2 cursor-pointer" onClick={() => setOpenIdx(openIdx === idx ? null : idx)}>
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <div className="space-y-2">
                    <Input value={item.company} onChange={(e) => update(idx, "company", e.target.value)} placeholder="公司名称" className="font-semibold" />
                    <div className="flex gap-2">
                      <Input value={item.role} onChange={(e) => update(idx, "role", e.target.value)} placeholder="岗位" className="text-sm" />
                      <Input value={item.period} onChange={(e) => update(idx, "period", e.target.value)} placeholder="时间" className="text-sm w-40" />
                      <Input value={item.location} onChange={(e) => update(idx, "location", e.target.value)} placeholder="地点" className="text-sm w-28" />
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="font-semibold text-foreground text-lg">{item.company}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground mt-1">
                      <span className="text-neon">{item.role}</span>
                      <span>·</span>
                      <span>{item.period}</span>
                      <span>·</span>
                      <span>{item.location}</span>
                    </div>
                  </>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {isEditing && (
                  <Button size="icon" variant="ghost" onClick={(e) => { e.stopPropagation(); delInternship(idx); }}>
                    <Trash2 size={16} className="text-destructive" />
                  </Button>
                )}
                <ChevronDown
                  size={20}
                  className={`text-muted-foreground transition-transform ${openIdx === idx ? "rotate-180" : ""}`}
                />
              </div>
            </div>

            {/* Highlights */}
            {openIdx === idx && (
              <div className="mt-4 space-y-2">
                {item.highlights.map((h, hi) => (
                  <div key={hi} className="flex items-start gap-2">
                    <span className="text-neon mt-0.5 shrink-0">▸</span>
                    {isEditing ? (
                      <div className="flex-1 flex gap-2">
                        <Textarea
                          value={h}
                          onChange={(e) => updateHighlight(idx, hi, e.target.value)}
                          className="text-sm min-h-[40px]"
                          rows={2}
                        />
                        <Button size="icon" variant="ghost" onClick={() => delHighlight(idx, hi)}>
                          <Trash2 size={14} className="text-destructive" />
                        </Button>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground leading-relaxed">{h}</p>
                    )}
                  </div>
                ))}
                {isEditing && (
                  <Button size="sm" variant="ghost" onClick={() => addHighlight(idx)}>
                    <Plus size={14} className="mr-1" /> 添加要点
                  </Button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
