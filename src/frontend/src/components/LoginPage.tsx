import { Button } from "@/components/ui/button";

interface LoginPageProps {
  onLogin: () => void;
  loading: boolean;
}

export function LoginPage({ onLogin, loading }: LoginPageProps) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden"
      data-ocid="login.page"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-accent/6 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center max-w-md w-full">
        {/* Spinning star logo */}
        <div className="relative">
          <svg
            viewBox="0 0 80 80"
            className="w-20 h-20 animate-spin-slow drop-shadow-[0_0_20px_oklch(var(--primary)/0.5)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(var(--primary))" />
                <stop offset="100%" stopColor="oklch(var(--accent))" />
              </linearGradient>
            </defs>
            <polygon
              points="40,4 50,30 78,30 56,48 64,74 40,58 16,74 24,48 2,30 30,30"
              fill="url(#starGrad)"
              opacity="0.95"
            />
          </svg>
        </div>

        {/* App name */}
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold tracking-tight gradient-text">
            RealNet Work Flow
          </h1>
          <p className="text-muted-foreground text-base font-body">
            Your personal productivity workspace
          </p>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {[
            { emoji: "📝", label: "Smart Notes" },
            { emoji: "⏱️", label: "Pomodoro" },
            { emoji: "📅", label: "Planner" },
            { emoji: "🎯", label: "Habit Tracker" },
            { emoji: "🔐", label: "Encrypted" },
            { emoji: "☁️", label: "Cloud Sync" },
          ].map(({ emoji, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1.5 rounded-xl bg-card/60 border border-border/50 py-3 px-2 backdrop-blur-sm"
            >
              <span className="text-xl" role="img" aria-label={label}>
                {emoji}
              </span>
              <span className="text-[11px] font-medium text-muted-foreground leading-tight">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Sign in button */}
        <div className="w-full space-y-3">
          <Button
            onClick={onLogin}
            disabled={loading}
            data-ocid="login.signin_button"
            className="w-full h-12 text-base font-semibold rounded-xl shadow-lg transition-smooth"
            size="lg"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Connecting...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                  />
                </svg>
                Sign in with Internet Identity
              </span>
            )}
          </Button>
          <p className="text-xs text-muted-foreground">
            Secure, decentralized authentication — no passwords, no tracking.
          </p>
        </div>
      </div>

      {/* Footer */}
      <p className="absolute bottom-6 text-xs text-muted-foreground/60">
        © {new Date().getFullYear()} RealNet Work Flow. Built with{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
