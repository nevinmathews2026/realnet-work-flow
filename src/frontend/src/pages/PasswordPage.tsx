import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  Swords,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ── Types ─────────────────────────────────────────────────────────
interface StrengthInfo {
  label: string;
  score: number;
  color: string;
  bgClass: string;
}

// ── Character sets ────────────────────────────────────────────────
const CHAR_SETS = {
  upper: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  upperFull: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghjkmnpqrstuvwxyz",
  lowerFull: "abcdefghijklmnopqrstuvwxyz",
  digits: "23456789",
  digitsFull: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}|;:,.<>?",
};

function buildPool(
  opts: { upper: boolean; lower: boolean; digits: boolean; symbols: boolean },
  excludeSimilar: boolean,
): string {
  let pool = "";
  if (opts.upper)
    pool += excludeSimilar ? CHAR_SETS.upper : CHAR_SETS.upperFull;
  if (opts.lower)
    pool += excludeSimilar ? CHAR_SETS.lower : CHAR_SETS.lowerFull;
  if (opts.digits)
    pool += excludeSimilar ? CHAR_SETS.digits : CHAR_SETS.digitsFull;
  if (opts.symbols) pool += CHAR_SETS.symbols;
  return pool;
}

function generate(
  len: number,
  opts: { upper: boolean; lower: boolean; digits: boolean; symbols: boolean },
  excludeSimilar: boolean,
): string {
  const pool = buildPool(opts, excludeSimilar);
  if (!pool) return "";
  const arr = new Uint8Array(len * 2);
  crypto.getRandomValues(arr);
  let pwd = "";
  for (const byte of arr) {
    if (pwd.length >= len) break;
    if (byte < Math.floor(256 / pool.length) * pool.length) {
      pwd += pool[byte % pool.length];
    }
  }
  // Fill remaining if rejection sampling left gaps
  while (pwd.length < len) {
    const extra = new Uint8Array(1);
    crypto.getRandomValues(extra);
    pwd += pool[extra[0] % pool.length];
  }
  return pwd;
}

function analyzeStrength(pwd: string): StrengthInfo {
  let s = 0;
  if (pwd.length >= 8) s++;
  if (pwd.length >= 12) s++;
  if (pwd.length >= 16) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[a-z]/.test(pwd)) s++;
  if (/[0-9]/.test(pwd)) s++;
  if (/[^A-Za-z0-9]/.test(pwd)) s++;
  if (s <= 2)
    return {
      label: "Weak",
      score: 25,
      color: "#ef4444",
      bgClass: "bg-red-500",
    };
  if (s <= 3)
    return {
      label: "Fair",
      score: 45,
      color: "#f59e0b",
      bgClass: "bg-amber-500",
    };
  if (s <= 4)
    return {
      label: "Good",
      score: 65,
      color: "#3b82f6",
      bgClass: "bg-blue-500",
    };
  if (s <= 5)
    return {
      label: "Strong",
      score: 80,
      color: "#10b981",
      bgClass: "bg-emerald-500",
    };
  return {
    label: "Very Strong",
    score: 100,
    color: "#22c55e",
    bgClass: "bg-green-500",
  };
}

function StrengthIcon({ label }: { label: string }) {
  if (label === "Weak") return <ShieldAlert className="h-4 w-4 text-red-500" />;
  if (label === "Fair")
    return <ShieldQuestion className="h-4 w-4 text-amber-500" />;
  if (label === "Good") return <Swords className="h-4 w-4 text-blue-500" />;
  return <ShieldCheck className="h-4 w-4 text-emerald-500" />;
}

// ── Main component ────────────────────────────────────────────────
export default function PasswordPage() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
  });
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [password, setPassword] = useState(() =>
    generate(
      16,
      { upper: true, lower: true, digits: true, symbols: true },
      false,
    ),
  );
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const regen = () => {
    const pwd = generate(length, opts, excludeSimilar);
    if (!pwd) {
      toast.error("Select at least one character type");
      return;
    }
    setPassword(pwd);
    setHistory((h) => [pwd, ...h].slice(0, 10));
    setCopied(false);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    toast.success("Password copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const str = analyzeStrength(password);

  const OPT_LABELS: Record<string, string> = {
    upper: "Uppercase (A-Z)",
    lower: "Lowercase (a-z)",
    digits: "Numbers (0-9)",
    symbols: "Symbols (!@#$)",
  };

  return (
    <div
      className="p-4 md:p-6 max-w-lg mx-auto space-y-6"
      data-ocid="password.page"
    >
      <h1 className="font-display text-2xl font-bold gradient-text">
        Password Generator
      </h1>

      <div className="glass-card rounded-2xl p-5 space-y-5">
        {/* Password display */}
        <div className="space-y-2">
          <div className="relative">
            <Input
              value={password}
              readOnly
              className="font-mono text-sm pr-24 bg-muted/30"
              data-ocid="password.output"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={copy}
                aria-label="Copy password"
                data-ocid="password.copy_button"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-green-500" />
                ) : (
                  <ClipboardCopy className="h-3.5 w-3.5" />
                )}
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={regen}
                aria-label="Regenerate"
                data-ocid="password.regen_button"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Strength bar */}
          <div className="space-y-1">
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${str.bgClass}`}
                style={{ width: `${str.score}%` }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              <StrengthIcon label={str.label} />
              <span
                className="text-xs font-medium"
                style={{ color: str.color }}
              >
                {str.label}
              </span>
              <span className="text-xs text-muted-foreground ml-auto">
                {password.length} chars
              </span>
            </div>
          </div>
        </div>

        {/* Length slider */}
        <div className="space-y-2">
          <Label htmlFor="pwd-length" className="text-sm flex justify-between">
            <span>Length</span>
            <span className="font-mono text-primary">{length}</span>
          </Label>
          <input
            id="pwd-length"
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-primary"
            data-ocid="password.length_slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>8</span>
            <span>64</span>
          </div>
        </div>

        {/* Character options */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Character Types</Label>
          <div className="grid grid-cols-1 gap-2.5">
            {(Object.keys(opts) as (keyof typeof opts)[]).map((k) => (
              <div key={k} className="flex items-center justify-between">
                <Label htmlFor={`opt-${k}`} className="text-sm cursor-pointer">
                  {OPT_LABELS[k]}
                </Label>
                <Switch
                  id={`opt-${k}`}
                  checked={opts[k]}
                  onCheckedChange={(v) => setOpts((o) => ({ ...o, [k]: v }))}
                  data-ocid={`password.opt.${k}`}
                />
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-border pt-2.5">
              <Label htmlFor="opt-similar" className="text-sm cursor-pointer">
                Exclude similar chars (0/O/1/l/I)
              </Label>
              <Switch
                id="opt-similar"
                checked={excludeSimilar}
                onCheckedChange={setExcludeSimilar}
                data-ocid="password.opt.exclude_similar"
              />
            </div>
          </div>
        </div>

        <Button
          type="button"
          className="w-full gradient-bg border-0 text-primary-foreground shadow-glow"
          onClick={regen}
          data-ocid="password.generate_button"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Generate New Password
        </Button>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="w-full flex items-center justify-between text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="password.history_toggle"
          >
            <span>History ({history.length})</span>
            {showHistory ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {showHistory && (
            <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin">
              {history.map((pwd, i) => (
                <button
                  key={pwd}
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(pwd);
                    toast.success("Copied!");
                  }}
                  className="w-full text-left font-mono text-xs px-3 py-2 rounded-lg hover:bg-muted/60 transition-smooth flex items-center justify-between gap-2"
                  data-ocid={`password.history.${i + 1}`}
                >
                  <span className="truncate text-muted-foreground">{pwd}</span>
                  <ClipboardCopy className="h-3 w-3 flex-shrink-0 text-muted-foreground" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
