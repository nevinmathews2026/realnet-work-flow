import { Header } from "@/components/Header";
import { SettingsDrawer } from "@/components/SettingsDrawer";
import { Sidebar } from "@/components/Sidebar";
import { useAppStore } from "@/store/useAppStore";
import { Toaster } from "sonner";

export function Layout({ children }: { children: React.ReactNode }) {
  const { preferences } = useAppStore();

  return (
    <div
      className={`flex h-screen flex-col overflow-hidden ${preferences.wallpaper}`}
    >
      <Header />
      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <main
          className="flex-1 overflow-y-auto scrollbar-thin bg-background/80 backdrop-blur-sm flex flex-col"
          id="main-content"
        >
          <div className="flex-1">{children}</div>
          <footer className="text-xs text-muted-foreground/40 text-center py-2 pb-4 select-none">
            made by nevin
          </footer>
        </main>
      </div>
      <SettingsDrawer />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
