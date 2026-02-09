import {
  Blocks,
  Globe,
  PenTool,
  Plug,
  ShieldCheck,
  Smartphone
} from "lucide-react";
import type { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  Globe: <Globe size={22} />,
  Blocks: <Blocks size={22} />,
  Smartphone: <Smartphone size={22} />,
  PenTool: <PenTool size={22} />,
  Plug: <Plug size={22} />,
  ShieldCheck: <ShieldCheck size={22} />
};

export function ServiceIcon({ name }: { name: string }) {
  return iconMap[name] ?? <Globe size={22} />;
}
