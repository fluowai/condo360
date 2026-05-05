import { LucideIcon, LayoutDashboard, Building2, UserCircle, ShieldCheck, Mail, ClipboardList, Settings, CreditCard, Calendar, FileText } from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dash', title: "Dashboard", href: "/", icon: LayoutDashboard },
  { id: 'condo', title: "Condomínio", href: "/condo", icon: Building2 },
  { id: 'port', title: "Portaria", href: "/portaria", icon: ShieldCheck },
  { id: 'comm', title: "Comunicação", href: "/comunicacao", icon: Mail },
  { id: 'tick', title: "Chamados", href: "/chamados", icon: ClipboardList },
  { id: 'finance', title: "Financeiro", href: "/financeiro", icon: CreditCard },
  { id: 'res', title: "Reservas", href: "/reservas", icon: Calendar },
  { id: 'docs', title: "Documentos", href: "/documentos", icon: FileText },
  { id: 'settings', title: "Configurações", href: "/settings", icon: Settings },
];
