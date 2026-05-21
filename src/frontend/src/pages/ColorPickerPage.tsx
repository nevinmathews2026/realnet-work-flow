import { Button } from "@/components/ui/button";
import { Check, Copy, Dices, History, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

// ── Color conversion helpers ───────────────────────────────────────
function hexToRgbParts(hex: string): [number, number, number] {
  return [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ];
}

function hexToRgb(hex: string): string {
  const [r, g, b] = hexToRgbParts(hex);
  return `rgb(${r}, ${g}, ${b})`;
}

function hexToHsl(hex: string): string {
  let [r, g, b] = hexToRgbParts(hex).map((v) => v / 255) as [
    number,
    number,
    number,
  ];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h =
      max === r
        ? ((g - b) / d + (g < b ? 6 : 0)) / 6
        : max === g
          ? ((b - r) / d + 2) / 6
          : ((r - g) / d + 4) / 6;
  }
  return `hsl(${Math.round(h * 360)}°, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function hueShift(hex: string, degrees: number): string {
  const [r, g, b] = hexToRgbParts(hex).map((v) => v / 255) as [
    number,
    number,
    number,
  ];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = max === min ? 0 : l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h =
    max === min
      ? 0
      : max === r
        ? ((g - b) / d + (g < b ? 6 : 0)) / 6
        : max === g
          ? ((b - r) / d + 2) / 6
          : ((r - g) / d + 4) / 6;
  h = ((h * 360 + degrees) % 360) / 360;
  if (h < 0) h += 1;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const toRgb = (t: number) => {
    let tv = t;
    if (tv < 0) tv += 1;
    if (tv > 1) tv -= 1;
    if (tv < 1 / 6) return p + (q - p) * 6 * tv;
    if (tv < 1 / 2) return q;
    if (tv < 2 / 3) return p + (q - p) * (2 / 3 - tv) * 6;
    return p;
  };
  const toHex = (v: number) =>
    Math.round(v * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(toRgb(h + 1 / 3))}${toHex(toRgb(h))}${toHex(toRgb(h - 1 / 3))}`;
}

function generateHarmonyPalette(
  hex: string,
): { name: string; color: string }[] {
  return [
    { name: "Base", color: hex },
    { name: "Complementary", color: hueShift(hex, 180) },
    { name: "Triadic 1", color: hueShift(hex, 120) },
    { name: "Triadic 2", color: hueShift(hex, 240) },
    { name: "Analogous 1", color: hueShift(hex, 30) },
    { name: "Analogous 2", color: hueShift(hex, -30) },
  ];
}

function randomHex(): string {
  return `#${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0")}`;
}

const HISTORY_KEY = "color_picker_history";

function loadHistory(): string[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

function saveHistory(colors: string[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(colors.slice(0, 8)));
}

// ── Component ──────────────────────────────────────────────────────
export default function ColorPickerPage() {
  const [color, setColor] = useState("#5b8dee");
  const [palette, setPalette] = useState<{ name: string; color: string }[]>([]);
  const [history, setHistory] = useState<string[]>(loadHistory);
  const [copied, setCopied] = useState<string | null>(null);

  const addToHistory = useCallback(
    (hex: string) => {
      const next = [hex, ...history.filter((c) => c !== hex)].slice(0, 8);
      setHistory(next);
      saveHistory(next);
    },
    [history],
  );

  useEffect(() => {
    addToHistory(color);
  }, [color, addToHistory]);

  const copy = (val: string) => {
    navigator.clipboard.writeText(val);
    toast.success(`Copied: ${val}`);
    setCopied(val);
    setTimeout(() => setCopied(null), 2000);
  };

  const formats = [
    { label: "HEX", id: "hex", val: color },
    { label: "RGB", id: "rgb", val: hexToRgb(color) },
    { label: "HSL", id: "hsl", val: hexToHsl(color) },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 max-w-2xl mx-auto space-y-6"
      data-ocid="colorpicker.page"
    >
      <h1 className="font-display text-2xl font-bold gradient-text">
        Color Picker &amp; Palette
      </h1>

      {/* Main picker card */}
      <div className="glass-card rounded-2xl p-6 space-y-5">
        {/* Swatch + picker */}
        <div className="flex gap-5 items-center">
          <div className="relative shrink-0">
            <div
              className="h-20 w-20 rounded-2xl shadow-glow border border-border"
              style={{ background: color }}
            />
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full rounded-2xl"
              aria-label="Pick a color"
              data-ocid="colorpicker.picker"
            />
          </div>
          <div className="flex-1 space-y-2">
            {formats.map(({ label, id, val }) => (
              <button
                key={label}
                type="button"
                onClick={() => copy(val)}
                className="flex w-full items-center gap-3 rounded-lg border border-border bg-background/50 px-3 py-2 hover:bg-muted/40 transition-smooth group"
                data-ocid={`colorpicker.copy_${id}`}
              >
                <span className="text-xs font-semibold text-muted-foreground w-8 shrink-0">
                  {label}
                </span>
                <code className="font-mono text-sm flex-1 text-left text-foreground">
                  {val}
                </code>
                {copied === val ? (
                  <Check className="h-3.5 w-3.5 text-green-500 shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 shrink-0 transition-smooth" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Gradient preview */}
        <div
          className="h-10 w-full rounded-xl border border-border"
          style={{
            background: `linear-gradient(135deg, ${color}, ${hueShift(color, 180)})`,
          }}
          aria-label="Color gradient preview"
        />

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            onClick={() => setPalette(generateHarmonyPalette(color))}
            variant="outline"
            className="flex-1"
            data-ocid="colorpicker.palette_button"
          >
            <Plus className="h-3.5 w-3.5 mr-1.5" />
            Generate Palette
          </Button>
          <Button
            variant="outline"
            onClick={() => setColor(randomHex())}
            data-ocid="colorpicker.random_button"
          >
            <Dices className="h-3.5 w-3.5 mr-1.5" />
            Random
          </Button>
        </div>
      </div>

      {/* Harmony palette */}
      {palette.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-5"
          data-ocid="colorpicker.palette_panel"
        >
          <p className="text-sm font-semibold mb-3">Color Harmony Palette</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {palette.map(({ name, color: c }, i) => (
              <button
                key={name}
                type="button"
                onClick={() => setColor(c)}
                className="flex flex-col items-center gap-1.5 group"
                data-ocid={`colorpicker.palette_color.${i + 1}`}
              >
                <div
                  className="h-12 w-full rounded-xl border border-border group-hover:scale-105 transition-smooth shadow-sm"
                  style={{ background: c }}
                />
                <span className="text-[9px] font-mono text-muted-foreground">
                  {c}
                </span>
                <span className="text-[9px] text-muted-foreground/70">
                  {name}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div
          className="glass-card rounded-2xl p-5"
          data-ocid="colorpicker.history_panel"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold flex items-center gap-1.5">
              <History className="h-3.5 w-3.5" />
              Recent Colors
            </p>
            <button
              type="button"
              onClick={() => {
                setHistory([]);
                saveHistory([]);
              }}
              className="text-xs text-muted-foreground hover:text-destructive transition-smooth"
              data-ocid="colorpicker.clear_history_button"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((c, i) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                title={c}
                className="h-8 w-8 rounded-lg border-2 border-transparent hover:border-primary transition-smooth"
                style={{ background: c }}
                aria-label={`Select color ${c}`}
                data-ocid={`colorpicker.history.${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
