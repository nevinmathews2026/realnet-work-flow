import { u as useFavorites, a as useSetFavorites, j as jsxRuntimeExports, S as Star, c as cn, L as Link, b as useAppStore, d as useProfileStore, e as useNavigate, r as reactExports, A as ALL_TOOLS, T as TOOL_SECTIONS, C as Clock, f as encryptedStorage } from "./index-DU2bXrvN.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
function ToolCard({
  tool,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  index
}) {
  const { data: favorites = [] } = useFavorites();
  const setFavorites = useSetFavorites();
  const isFav = favorites.includes(tool.id);
  const Icon = tool.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      draggable,
      onDragStart: draggable ? (e) => onDragStart == null ? void 0 : onDragStart(e, tool.id) : void 0,
      onDragOver: draggable ? onDragOver : void 0,
      onDrop: draggable ? (e) => onDrop == null ? void 0 : onDrop(e, tool.id) : void 0,
      className: cn(
        "glass-card card-hover rounded-xl p-4 flex flex-col gap-3 relative group cursor-grab active:cursor-grabbing",
        "animate-fade-in"
      ),
      style: { animationDelay: `${index * 40}ms` },
      "data-ocid": `tool_card.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: (e) => {
              e.preventDefault();
              const newFavs = isFav ? favorites.filter((f) => f !== tool.id) : [...favorites, tool.id];
              setFavorites.mutate(newFavs);
            },
            className: cn(
              "absolute top-2.5 right-2.5 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-smooth",
              isFav ? "opacity-100 text-yellow-400" : "text-muted-foreground hover:text-yellow-400"
            ),
            "aria-label": isFav ? "Remove from favorites" : "Add to favorites",
            "data-ocid": `tool_card.favorite_toggle.${index + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: cn("h-3.5 w-3.5", isFav && "fill-yellow-400") })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: tool.path, className: "flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-smooth group-hover:bg-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground leading-tight", children: tool.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2", children: tool.description })
          ] })
        ] })
      ]
    }
  );
}
const RECENT_KEY = "rnwf:recent-tools";
const MAX_RECENT = 4;
function useRecentTools() {
  const [recent, setRecent] = reactExports.useState([]);
  reactExports.useEffect(() => {
    encryptedStorage.get(RECENT_KEY).then((val) => {
      if (val) setRecent(val);
    });
  }, []);
  const trackVisit = reactExports.useCallback((toolId) => {
    setRecent((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(
        0,
        MAX_RECENT
      );
      encryptedStorage.set(RECENT_KEY, next);
      return next;
    });
  }, []);
  return { recent, trackVisit };
}
function Dashboard() {
  const { preferences } = useAppStore();
  const { data: favorites = [] } = useFavorites();
  const { data: profileData } = useProfileStore();
  const profile = profileData.profile;
  const navigate = useNavigate();
  const { recent, trackVisit } = useRecentTools();
  const [order, setOrder] = reactExports.useState(
    () => ALL_TOOLS.map((t) => t.id)
  );
  const [dragging, setDragging] = reactExports.useState(null);
  const favTools = ALL_TOOLS.filter((t) => favorites.includes(t.id));
  const recentTools = recent.map((id) => ALL_TOOLS.find((t) => t.id === id)).filter(Boolean);
  const handleDragStart = reactExports.useCallback((_e, id) => {
    setDragging(id);
  }, []);
  const handleDragOver = reactExports.useCallback((e) => {
    e.preventDefault();
  }, []);
  const handleDrop = reactExports.useCallback(
    (e, targetId) => {
      e.preventDefault();
      if (!dragging || dragging === targetId) {
        setDragging(null);
        return;
      }
      setOrder((prev) => {
        const next = [...prev];
        const from = next.indexOf(dragging);
        const to = next.indexOf(targetId);
        next.splice(from, 1);
        next.splice(to, 0, dragging);
        return next;
      });
      setDragging(null);
    },
    [dragging]
  );
  const orderedTools = order.map((id) => ALL_TOOLS.find((t) => t.id === id)).filter(Boolean);
  const toolsBySection = TOOL_SECTIONS.map((s) => ({
    ...s,
    orderedTools: orderedTools.filter((t) => t.section === s.key)
  }));
  const initials = profile.displayName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const greeting = (() => {
    const h = (/* @__PURE__ */ new Date()).getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-8", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex items-start justify-between gap-4 flex-wrap",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold gradient-text", children: [
              greeting,
              ", ",
              profile.displayName.split(" ")[0],
              " 👋"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: preferences.activeWorkspace ? `Active workspace: ${preferences.activeWorkspace}` : "All your tools, in one place" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/profile",
              className: "shrink-0 h-11 w-11 rounded-full overflow-hidden border border-border hover:border-primary/60 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "data-ocid": "dashboard.profile_link",
              children: profile.photoBase64 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: profile.photoBase64,
                  alt: profile.displayName,
                  className: "h-full w-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full gradient-bg flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-bold text-white", children: initials }) })
            }
          )
        ]
      }
    ),
    recentTools.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, delay: 0.05 },
        "data-ocid": "dashboard.recent_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Recently Used" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1", children: [
              "(",
              recentTools.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: recentTools.map((tool) => {
            const Icon = tool.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  trackVisit(tool.id);
                  navigate({ to: tool.path });
                },
                className: "flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm hover:border-primary/40 hover:bg-primary/5 hover:text-primary transition-smooth",
                "data-ocid": `dashboard.recent.${tool.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
                  tool.name
                ]
              },
              tool.id
            );
          }) })
        ]
      }
    ),
    favTools.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.favorites_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 text-yellow-400 fill-yellow-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Pinned Favorites" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4", children: favTools.map((tool, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ToolCard,
        {
          tool,
          index: i,
          draggable: true,
          onDragStart: handleDragStart,
          onDragOver: handleDragOver,
          onDrop: handleDrop
        },
        tool.id
      )) })
    ] }),
    toolsBySection.map((section, si) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.35, delay: si * 0.07 },
        "data-ocid": `dashboard.section.${section.key}`,
        className: "rounded-2xl border border-border/40 bg-card/30 p-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-primary/10 text-primary", children: section.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: section.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full", children: [
              section.orderedTools.length,
              " tools"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3", children: section.orderedTools.map((tool, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => trackVisit(tool.id),
              className: "contents",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ToolCard,
                {
                  tool,
                  index: si * 10 + i,
                  draggable: true,
                  onDragStart: handleDragStart,
                  onDragOver: handleDragOver,
                  onDrop: handleDrop
                }
              )
            },
            tool.id
          )) })
        ]
      },
      section.key
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "border-t border-border/50 pt-6 text-center text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "underline hover:text-foreground transition-smooth",
          children: "caffeine.ai"
        }
      )
    ] })
  ] });
}
export {
  Dashboard as default
};
