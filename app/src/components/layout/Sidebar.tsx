import { NavLink, useLocation } from 'react-router-dom';
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Map,
  Users,
  PieChart,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/dashboard/alerts', label: 'Alertas', icon: AlertTriangle },
  { path: '/dashboard/map', label: 'Mapa', icon: Map },
  { path: '/dashboard/council', label: 'Conselho IA', icon: Users },
  { path: '/dashboard/budget', label: 'Orçamento', icon: PieChart },
  { path: '/dashboard/sentiment', label: 'Sentimento', icon: MessageSquare },
  { path: '/dashboard/settings', label: 'Configurações', icon: Settings },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-[#0D1220] border-r border-[rgba(242,245,255,0.08)] z-50 transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-[rgba(242,245,255,0.08)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#FF2D2D] flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <span className="font-heading font-bold text-[#F2F5FF] text-lg">
              GovSentinel
            </span>
          )}
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#FF2D2D] flex items-center justify-center text-white hover:bg-[#E02626] transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-[rgba(255,45,45,0.15)] text-[#FF2D2D]"
                  : "text-[#A8B2C8] hover:bg-[rgba(242,245,255,0.05)] hover:text-[#F2F5FF]",
                collapsed && "justify-center"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-3 border-t border-[rgba(242,245,255,0.08)]">
        <div
          className={cn(
            "flex items-center gap-3 p-2 rounded-xl bg-[rgba(242,245,255,0.03)]",
            collapsed && "justify-center"
          )}
        >
          <img
            src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
            alt={user?.name}
            className="w-8 h-8 rounded-full bg-[rgba(242,245,255,0.1)]"
          />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-[#F2F5FF] text-sm font-medium truncate">
                {user?.name}
              </div>
              <div className="text-[#A8B2C8] text-xs capitalize">
                {user?.role}
              </div>
            </div>
          )}
        </div>

        {!collapsed && (
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="w-full mt-2 text-[#A8B2C8] hover:text-[#FF2D2D] hover:bg-[rgba(255,45,45,0.1)]"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        )}
      </div>
    </aside>
  );
}
