import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/supabase/client";
import type { ResumeData, ResumeSection } from "@/types";

// 默认简历数据（作为 fallback）
const DEFAULT_RESUME: ResumeData = {
  hero: {
    name: "陆俊屹",
    title: "AI Agent 应用/开发工程师",
    tagline: "软件工程硕士在读 | 前端开发 × 测试开发 × Agent评测经验 | 善用AI工具",
    location: "广东·广州",
    email: "1791303902@qq.com",
    phone: "(+86)181-2742-3699",
  },
  education: [
    {
      school: "华南师范大学（211）",
      major: "软件工程",
      degree: "本科",
      period: "2022.09~2026.06",
      details: ["本科绩点: 3.96/5.0", "专业排名: 15/90(16%)", "综测排名: 1/90(1%)", "已获国家奖学金: 是"],
      courses: ["Python程序设计", "面向对象程序设计", "Java程序设计", "Web应用程序开发", "计算机网络", "软件工程导论", "软件测试与质量", "数据结构与算法分析", "高等数学", "离散数学", "线性代数", "概率论"],
    },
    {
      school: "新加坡国立大学(QS10)",
      major: "软件工程",
      degree: "硕士",
      period: "2026.08~2027.12",
      details: [],
      courses: [],
    },
  ],
  internships: [
    {
      company: "北京字节跳动科技有限公司",
      role: "国际商业化产品与技术-测试开发工程师",
      location: "上海",
      period: "2025.11~2026.04",
      highlights: [
        "负责公司旗下TikTok、CapCut等产品的客户端广告测试和自动化工具开发提效等相关业务，并将自己的业务经验蒸馏为skill至内部智能体平台供合作同事访问",
        "负责TikTok多个小端(pro/lite/musical包)、CapCut的系统集成回归和用户故事包回归、商业化广告接入相关的需求测试和Lemon8接入AI自动化基建开发",
        "以客户端QA的角度，根据不同需求类型设计用例进行功能测试、埋点校验、兼容测试等，输出验收文档、走查文档，及时回归bug，高效稳定的协作多次收获产品和研发同事点赞",
        "熟练使用Charles抓包工具，进行mock测试，验证不同场景下的产品表现，并协助研发同学快速定位bug，在CapCut外跳TTS需求中精准定位国家代码下发问题基于mock完成测试",
        "参与知识库数据质量Agent评测专项，协助导师完成Agent链路搭建、python数据处理，协助产品同学完成数据整理及标注SOP文档，并调优提示词提高Agent输出和比对的准召精准度，推动专项搭建及上线",
        "参与IAB竞品自动化探查专项，完成IAB&BOC自动化diff探查的人工review双端各1k+条，并调优bot提高AI的对比结论输出精准度至90%，同时按照tag进行分类，极大提高人工review效率至300条/天",
        "参与核心埋点自动化质量保障专项，完成双端核心埋点的20条case转DSL-AI自动化case，在代码上线后监控失败案例及时发现问题（数据或稳定性等），调整case维护自动化运行",
      ],
    },
    {
      company: "三七互娱网络科技集团股份有限公司",
      role: "技术中心-测试工程师",
      location: "广东·广州",
      period: "2025.07~2025.10",
      highlights: [
        "负责公司旗下的游戏及工具测试相关业务",
        "根据不同游戏类型设计测试用例进行功能测试、性能测试、兼容测试等需求",
        "使用内部工具进行游戏数据及上报事件验证，确保玩家的游戏进度存储情况",
        "对接运营和开发同事，共同进行10+个IAA新游的开服前验收和开服后功能保障",
        "熟练使用Charles抓包工具，结合SwitchHosts应用，绑定测试环境进行游戏活动发布测试",
        "利用Claudecode和Cursor进行AI辅助代码编写基于Vue3框架的测试设备管理平台",
        "使用GPT-4o等生图大模型工具进行游戏海报设计，作品排名top20认证公司AI达人",
      ],
    },
    {
      company: "阿里巴巴·广州灵犀互动娱乐有限公司",
      role: "平台工具线-游戏加速优化工程师",
      location: "广东·广州",
      period: "2024.12~2025.03",
      highlights: [
        "负责BiuBiu加速器加速效果优化业务",
        "利用Wireshark抓包游戏战局数据并分析加速情况，识别并添加未发现的IP",
        "利用工具进行吸流检测及ip探测，发现网络丢失问题并撰写缺陷报告",
        "mock海外游戏区服新节点验证加速路由配置，对多款热门游戏进行路线优化",
        "整理对比友商加速表现，周期性进行游戏巡检，完成对比文档",
        "与客服对接处理客诉，进行远程桌面控制定位用户遇到的问题成因",
      ],
    },
    {
      company: "上海昕奥洋数字科技有限公司",
      role: "前端开发工程师",
      location: "上海",
      period: "2024.08~2024.11",
      highlights: [
        "调研并对标行业内优质电商平台，开展页面UI展示及加购功能对比分析，针对性优化提升用户访问体验",
        "基于Shopify平台以模块化组件方式完成页面迭代与功能改造，高效复用组件库资源",
        "对项目进度、工作成果及问题风险进行定期梳理，形成标准化汇报材料，同步至IT主管",
      ],
    },
  ],
  research: [
    {
      title: "基于移动感应数据的大学生昼夜节律画像构建",
      period: "2022.11~2025.05",
      role: "负责软件开发",
      details: [
        "完成用户与应用功能需求分析",
        "完成APP的UI设计和软件业务分析",
        "使用AndroidStudio平台基于flutter框架搭建APP",
        "开发的APP已获得软件著作权",
      ],
    },
    {
      title: "基于主动学习框架的在线语义位置标签学习算法",
      period: "2023.05~2024.10",
      role: "项目负责人",
      details: [
        "带领项目组根据研究主题进行文献检索与算法调研",
        "学习并复现Github上相关算法Semi-SupervisedActiveLearning等",
        "作为第一作者产出一篇结题报告",
      ],
    },
  ],
  projects: [
    {
      title: "团队网站-SmartJourney",
      period: "2025.03~2025.06",
      link: "https://github.com/zxk777/SmartJourney",
      details: [
        "作品在第十九届「挑战杯」人工智能赛道入围国赛评选",
        "基于Vue3框架和SpringBoot的旅游网站开发",
        "用户端可以体验游记、景点、路线、商品和反馈的相关功能",
        "管理端可以通过图表数据汇总进行信息管理",
        "作为前端组长负责多个页面的搭建和美化",
        "利用Vitest框架编写前端单元测试进行功能自测",
      ],
    },
    {
      title: "个人网站",
      period: "2024.04~2024.06",
      link: "https://github.com/seventh720/Personal-Website",
      details: [
        "分为Home、About和Quiz三个页面",
        "基础HTML、CSS和JavaScript三件套的应用",
        "网站设计深浅色交换模式提供更好的浏览体验",
        "在页面布局的延展性上做得比较出色",
      ],
    },
    {
      title: "团队网站-TimeManagement",
      period: "2023.09~2023.12",
      link: "https://gitee.com/blacktrey/time_managerment",
      details: [
        "基于Vue3框架和TDesign组件的时间管理和分析网站开发",
        "可以进行待办事项创建、任务优先级设置、及时提醒和通知",
        "作为前端组长负责任务统计和倒计时页面的UI设计和前端开发",
      ],
    },
  ],
  awards: [
    { title: "2024-2025学年本科生国家奖学金", date: "2025.09" },
    { title: "2025年第二届全国大学生「区块链+」应用大赛三等奖", date: "2025.10" },
    { title: "2024年美国大学生数学建模竞赛H奖", date: "2024.04" },
    { title: "2024年中国大学生数学建模竞赛优胜奖", date: "2023.12" },
    { title: "2023年第八届全国学术英语词汇赛一等奖", date: "2023.04" },
    { title: "2025「外研社·国才杯」全国大学生外语能力大赛综合能力银奖", date: "2025.12" },
    { title: "2024团体程序设计大赛天梯赛全国总决赛优胜奖", date: "2024.04" },
    { title: "2025-2026学年华南师范大学本科生综合奖学金二等奖", date: "2026.03" },
    { title: "2024-2025学年华南师范大学本科生综合奖学金一等奖", date: "2025.12" },
    { title: "2023-2024学年华南师范大学本科生综合奖学金二等奖", date: "2025.03" },
    { title: "2022-2023学年华南师范大学本科生综合奖学金二等奖", date: "2024.04" },
    { title: "2024-2025学年华南师范大学百佳共青团员", date: "2025.05" },
    { title: "2023-2024学年华南师范大学优秀学生骨干", date: "2024.06" },
    { title: "2023-2024学年华南师范大学优秀共青团员", date: "2024.06" },
    { title: "2024华南师范大学寒假招生宣传活动招生宣传大使", date: "2024.01" },
    { title: "2022-2023学年华南师范大学优秀班长", date: "2023.06" },
  ],
  campus: [
    { role: "班级班长", org: "华南师范大学阿伯丁数据科学与人工智能学院", period: "2022.09~2026.06", details: ["负责统筹班级各项工作", "带领班级获得先进班集体院级新秀班、校级示范班", "负责新生军训的管理", "所带班级获得校级新秀班"] },
    { role: "学生会席团成员", org: "华南师范大学阿伯丁数据科学与人工智能学院", period: "2024.10~2025.10", details: ["负责学院学生会的全面工作", "负责统筹各项活动开展", "负责各部门管理并考核绩效"] },
    { role: "新生兼职班主任助理", org: "华南师范大学阿伯丁数据科学与人工智能学院", period: "2023.06~2024.06", details: ["负责新生入学阶段的所有工作", "负责新生军训的管理", "所带班级获得校级新秀班"] },
    { role: "招生宣传大使", org: "华南师范大学招生办公室", period: "2024.01~2025.01", details: ["负责协助招生办公室解答高考招生咨询问题", "负责寒假招生宣传活动"] },
    { role: "器乐队队长", org: "华南师范大学艺术团", period: "2023.06~2024.06", details: ["负责组织校园文艺工作", "参与校内「夏夜音画」、「冬日小调」等重大表演"] },
  ],
  skills: {
    languages: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML", "CSS", "Dart"],
    aiTools: ["GPT", "Codex", "Claude Code", "Cursor", "Trae", "Gemini", "ima", "manus", "豆包", "即梦AI", "通义听悟"],
    english: ["CET-4(600)", "IELTS(7.0)", "GRE(320)"],
    talents: ["萨克斯", "游泳"],
  },
  statement: [
    "软件工程专业硕士在读，拥有前端开发、测试开发实习经验和Agent评测项目经验，善于使用AI工具",
    "具有良好的编程能力和习惯，致力于代码的整体结构规范，熟练使用Git工作流管理团队开发项目",
    "人际沟通能力强，踏实肯干，愿意不断学习新技术，对知识有强烈的求知欲",
    "随时可以入职，每周可实习3-5天，可连续实习三个月及以上",
  ],
};

export function useResumeData() {
  const [data, setData] = useState<ResumeData>(DEFAULT_RESUME);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const { data: rows, error } = await supabase
      .from("resume_data")
      .select("section, content");

    if (error || !rows || rows.length === 0) {
      setLoading(false);
      return;
    }

    const merged = { ...DEFAULT_RESUME };
    for (const row of rows) {
      const section = row.section as ResumeSection;
      const content = row.content;
      if (section === "hero") merged.hero = { ...merged.hero, ...content };
      else if (section === "skills") merged.skills = { ...merged.skills, ...content };
      else if (section === "statement") merged.statement = content as string[];
      else (merged as Record<string, unknown>)[section] = content;
    }
    setData(merged);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const saveSection = useCallback(
    async (section: ResumeSection, content: unknown) => {
      // 检查用户是否登录
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error("请先登录");
      }

      // 检查是否为管理员
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .maybeSingle();

      const isAdmin = roleRow?.role === "admin" || session.user.email === "1791303902@qq.com";
      if (!isAdmin) {
        throw new Error("无权限：只有管理员可以编辑简历");
      }

      const { data: result, error } = await supabase
        .from("resume_data")
        .upsert({ section, content, updated_at: new Date().toISOString() }, { onConflict: "section" })
        .select("section")
        .single();

      if (error || !result) {
        throw new Error(error?.message || "保存失败");
      }

      // 更新本地状态
      setData((prev) => {
        const next = { ...prev };
        if (section === "hero") next.hero = { ...next.hero, ...(content as Record<string, string>) };
        else if (section === "skills") next.skills = content as typeof next.skills;
        else if (section === "statement") next.statement = content as string[];
        else (next as Record<string, unknown>)[section] = content;
        return next;
      });
    },
    []
  );

  return { data, loading, saveSection, reload: load };
}
