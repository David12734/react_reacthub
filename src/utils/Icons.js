import {
  Zap,
  Anchor,
  Server,
  Sparkles,
  GitBranch,
  Palette,
  Smartphone,
  Terminal,
  User,
  Accessibility,
  FileText,
  Circle,
} from "lucide-react";

const iconMap = {
  Zap,
  Anchor,
  Server,
  Sparkles,
  GitBranch,
  Palette,
  Smartphone,
  Terminal,
  User,
  Accessibility,
  FileText,
};

export function getIcon(name) {
  return iconMap[name] || Circle;
}
