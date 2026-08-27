// 简历数据类型定义

export interface HeroData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
}

export interface EducationItem {
  school: string;
  major: string;
  degree: string;
  period: string;
  details: string[];
  courses: string[];
}

export interface InternshipItem {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ResearchItem {
  title: string;
  period: string;
  role: string;
  details: string[];
}

export interface ProjectItem {
  title: string;
  period: string;
  link: string;
  details: string[];
}

export interface AwardItem {
  title: string;
  date: string;
}

export interface CampusItem {
  role: string;
  org: string;
  period: string;
  details: string[];
}

export interface SkillsData {
  languages: string[];
  aiTools: string[];
  english: string[];
  talents: string[];
}

export type ResumeSection =
  | "hero"
  | "education"
  | "internships"
  | "research"
  | "projects"
  | "awards"
  | "campus"
  | "skills"
  | "statement";

export interface ResumeData {
  hero: HeroData;
  education: EducationItem[];
  internships: InternshipItem[];
  research: ResearchItem[];
  projects: ProjectItem[];
  awards: AwardItem[];
  campus: CampusItem[];
  skills: SkillsData;
  statement: string[];
}

// 访客统计类型
export interface VisitorRecord {
  id: string;
  session_id: string;
  visited_at: string;
  referer: string | null;
  source: string;
  device_type: string | null;
  os_name: string | null;
  browser_name: string | null;
  country: string | null;
  region: string | null;
}

export interface VisitStats {
  total: number;
  today: number;
  lastVisit: string | null;
  dailyTrend: { date: string; count: number }[];
  sourceDist: { source: string; count: number }[];
  deviceDist: { device: string; count: number }[];
  recentVisits: VisitorRecord[];
}

// 组件 Props 接口
export interface SectionProps<T> {
  data: T;
  isEditing: boolean;
  onSave: (data: T) => void;
}

export interface NavItem {
  id: string;
  label: string;
}
