import {
  BarChart3,
  Bell,
  Bookmark,
  Bot,
  Briefcase,
  Building2,
  ClipboardList,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Mic,
  Radar,
  Search,
  Settings,
  Sparkles,
  Star,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { label: string; href: string; icon: LucideIcon };
export type NavGroup = { title: string; items: NavItem[] };

/** The 18 platform pages from the product brief, grouped for the sidebar. */
export const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
      { label: "My Career Profile", href: "/app/profile", icon: UserRound },
      { label: "AI Career Twin", href: "/app/career-twin", icon: Sparkles },
      { label: "Resume Intelligence Lab", href: "/app/resume-lab", icon: FileText },
    ],
  },
  {
    title: "Jobs",
    items: [
      { label: "Job Discovery", href: "/app/jobs", icon: Search },
      { label: "Recommended Jobs", href: "/app/recommended", icon: Star },
      { label: "Job Details", href: "/app/jobs/details", icon: Briefcase },
      { label: "Saved Jobs", href: "/app/saved", icon: Bookmark },
      { label: "Opportunity Radar", href: "/app/radar", icon: Radar },
      { label: "Application Management", href: "/app/applications", icon: ClipboardList },
    ],
  },
  {
    title: "Growth",
    items: [
      { label: "Skill Development", href: "/app/skills", icon: GraduationCap },
      { label: "Career Path Explorer", href: "/app/career-paths", icon: Compass },
      { label: "AI Interview Arena", href: "/app/interview", icon: Mic },
      { label: "AI Career Mentor", href: "/app/mentor", icon: Bot },
      { label: "Company Explorer", href: "/app/companies", icon: Building2 },
      { label: "Career Analytics", href: "/app/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Notifications", href: "/app/notifications", icon: Bell },
      { label: "Settings", href: "/app/settings", icon: Settings },
    ],
  },
];

export const allNavItems = navGroups.flatMap((g) => g.items);
