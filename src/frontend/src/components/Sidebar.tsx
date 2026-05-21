import { Button } from "@/components/ui/button";
import { useFavorites, useProfile } from "@/hooks/useBackend";
import { ALL_TOOLS, TOOL_SECTIONS } from "@/lib/toolRegistry";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, PanelLeft, Star, User } from "lucide-react";
import { useState } from "react";

function ProfileAvatar({ collapsed }: { collapsed: boolean }) {
  const { data: profile } = useProfile();
  const displayName = profile?.name ?? "User";
  const photoUrl = profile?.photoUrl ?? "";
  const initials =
    displayName
      .split(" ")
      .map((w: string) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={displayName}
        className={cn(
          "rounded-full object-cover shrink-0 border border-border",
          collapsed ? "h-6 w-6" : "h-7 w-7",
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full gradient-bg flex items-center justify-center shrink-0 font-display font-bold text-white",
        collapsed ? "h-6 w-6 text-[9px]" : "h-7 w-7 text-xs",
      )}
    >
      {initials}
    </div>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, setSidebarCollapsed } = useAppStore();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    favorites: true,
    workspace: true,
    study: false,
    utility: false,
    developer: false,
    wellness: false,
  });
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const toggle = (key: string) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const { data: favorites = [] } = useFavorites();
  const favTools = ALL_TOOLS.filter((t) => favorites.includes(t.id));

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-sidebar transition-smooth overflow-y-auto scrollbar-thin",
        sidebarCollapsed ? "w-14" : "w-56",
      )}
      data-ocid="sidebar.panel"
    >
      {/* Collapse toggle */}
      <div className="flex items-center justify-end p-2 border-b border-border/50">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          data-ocid="sidebar.collapse_toggle"
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </Button>
      </div>

      <nav className="flex-1 py-2">
        {/* Favorites */}
        {!sidebarCollapsed && (
          <SidebarSection
            label="Favorites"
            icon={<Star className="h-3.5 w-3.5" />}
            expanded={expanded.favorites}
            onToggle={() => toggle("favorites")}
          >
            {favTools.length === 0 ? (
              <p className="px-3 py-1.5 text-xs text-muted-foreground italic">
                Star tools to pin here
              </p>
            ) : (
              favTools.map((t) => (
                <SidebarLink
                  key={t.id}
                  tool={t}
                  active={currentPath === t.path}
                  collapsed={false}
                />
              ))
            )}
          </SidebarSection>
        )}

        {TOOL_SECTIONS.map((section) => (
          <div key={section.key}>
            {sidebarCollapsed ? (
              <div className="py-1">
                {section.tools.map((t) => (
                  <SidebarLink
                    key={t.id}
                    tool={t}
                    active={currentPath === t.path}
                    collapsed
                  />
                ))}
              </div>
            ) : (
              <SidebarSection
                label={section.label}
                icon={section.icon}
                expanded={!!expanded[section.key]}
                onToggle={() => toggle(section.key)}
              >
                {section.tools.map((t) => (
                  <SidebarLink
                    key={t.id}
                    tool={t}
                    active={currentPath === t.path}
                    collapsed={false}
                  />
                ))}
              </SidebarSection>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom profile link */}
      <div className="border-t border-border/50 p-2">
        <Link
          to="/profile"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 rounded-md mx-1 text-sm transition-smooth",
            currentPath === "/profile"
              ? "bg-primary/15 text-primary font-medium"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
          )}
          title={sidebarCollapsed ? "Profile" : undefined}
          data-ocid="sidebar.nav.profile"
        >
          <ProfileAvatar collapsed={sidebarCollapsed} />
          {!sidebarCollapsed && <span className="truncate">Profile</span>}
        </Link>
      </div>
    </aside>
  );
}

function SidebarSection({
  label,
  icon,
  expanded,
  onToggle,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-1">
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-smooth"
        type="button"
      >
        {icon}
        <span className="flex-1 text-left">{label}</span>
        {expanded ? (
          <ChevronDown className="h-3 w-3" />
        ) : (
          <ChevronRight className="h-3 w-3" />
        )}
      </button>
      {expanded && <div className="pb-1">{children}</div>}
    </div>
  );
}

function SidebarLink({
  tool,
  active,
  collapsed,
}: {
  tool: {
    id: string;
    name: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
  };
  active: boolean;
  collapsed: boolean;
}) {
  const Icon = tool.icon;
  return (
    <Link
      to={tool.path}
      className={cn(
        "flex items-center gap-2.5 px-3 py-1.5 rounded-md mx-1 text-sm transition-smooth",
        active
          ? "bg-primary/15 text-primary font-medium"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
      )}
      title={collapsed ? tool.name : undefined}
      data-ocid={`sidebar.nav.${tool.id}`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {!collapsed && <span className="truncate">{tool.name}</span>}
    </Link>
  );
}
