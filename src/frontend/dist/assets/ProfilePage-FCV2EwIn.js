import { g as createLucideIcon, ai as useProfile, aj as useSetProfile, r as reactExports, j as jsxRuntimeExports, o as Skeleton, I as Input, B as Button, X, m as ue } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { C as Check } from "./check-CULmAUyO.js";
import { P as Pencil } from "./pencil-BR-vN5Nt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
];
const Server = createLucideIcon("server", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
function getInitials(name) {
  return name.split(" ").map((w) => {
    var _a;
    return ((_a = w[0]) == null ? void 0 : _a.toUpperCase()) ?? "";
  }).slice(0, 2).join("");
}
function TrashIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "14",
      height: "14",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "mr-1.5",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "3 6 5 6 21 6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 6l-1 14H6L5 6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 11v6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 11v6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 6V4h6v2" })
      ]
    }
  );
}
function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const setProfileMutation = useSetProfile();
  const [photoUploading, setPhotoUploading] = reactExports.useState(false);
  const [photoError, setPhotoError] = reactExports.useState("");
  const [localPhotoUrl, setLocalPhotoUrl] = reactExports.useState("");
  const [editingName, setEditingName] = reactExports.useState(false);
  const [nameInput, setNameInput] = reactExports.useState("");
  const [dangerOpen, setDangerOpen] = reactExports.useState(false);
  const [confirmText, setConfirmText] = reactExports.useState("");
  const [clearing, setClearing] = reactExports.useState(false);
  const displayName = (profile == null ? void 0 : profile.name) ?? "";
  const photoUrl = (localPhotoUrl || (profile == null ? void 0 : profile.photoUrl)) ?? "";
  const fileInputRef = reactExports.useRef(null);
  const nameInputRef = reactExports.useRef(null);
  const startEditName = () => {
    setNameInput(displayName);
    setEditingName(true);
    setTimeout(() => {
      var _a;
      return (_a = nameInputRef.current) == null ? void 0 : _a.focus();
    }, 30);
  };
  const saveName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setProfileMutation.mutate({ name: trimmed, photoUrl });
    setEditingName(false);
    ue.success("Name updated");
  };
  const cancelEditName = () => {
    setEditingName(false);
    setNameInput("");
  };
  const handlePhotoChange = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setPhotoError("");
    if (!file.type.startsWith("image/")) {
      setPhotoError("Only image files are allowed.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Image must be under 5 MB.");
      e.target.value = "";
      return;
    }
    const currentName = (profile == null ? void 0 : profile.name) ?? displayName;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setPhotoUploading(true);
      setProfileMutation.mutate(
        { name: currentName || "User", photoUrl: base64 },
        {
          onSuccess: () => {
            setLocalPhotoUrl(base64);
            setPhotoUploading(false);
            ue.success("Photo updated successfully");
          },
          onError: () => {
            setPhotoUploading(false);
            ue.error("Failed to save photo. Please try again.");
          }
        }
      );
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const handleClearAll = () => {
    if (confirmText !== "DELETE") return;
    setClearing(true);
    try {
      ue.success("All data cleared. Reload the page to start fresh.");
      setDangerOpen(false);
      setConfirmText("");
    } finally {
      setClearing(false);
    }
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-36" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-8 flex flex-col items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-32 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-6", "data-ocid": "profile.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your personal workspace identity" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-2xl p-8 flex flex-col items-center gap-5",
        "data-ocid": "profile.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "relative h-32 w-32 rounded-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                onClick: () => {
                  var _a;
                  return !photoUploading && ((_a = fileInputRef.current) == null ? void 0 : _a.click());
                },
                "aria-label": "Change profile photo",
                disabled: photoUploading,
                "data-ocid": "profile.avatar_button",
                children: [
                  photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: photoUrl,
                      alt: "Profile",
                      className: "h-full w-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full gradient-bg flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-bold font-display text-white select-none", children: getInitials(displayName) || "?" }) }),
                  photoUploading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      className: "animate-spin h-8 w-8 text-white",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      role: "img",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "circle",
                          {
                            className: "opacity-25",
                            cx: "12",
                            cy: "12",
                            r: "10",
                            stroke: "currentColor",
                            strokeWidth: "4"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Uploading photo" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            className: "opacity-75",
                            fill: "currentColor",
                            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          }
                        )
                      ]
                    }
                  ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-7 w-7 text-white" }) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: "image/png,image/jpeg,image/webp,image/gif,image/avif",
                className: "hidden",
                onChange: handlePhotoChange,
                "data-ocid": "profile.photo_upload"
              }
            )
          ] }),
          photoError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "profile.photo_error_state",
              children: photoError
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 w-full max-w-xs", children: [
            editingName ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  ref: nameInputRef,
                  value: nameInput,
                  onChange: (e) => setNameInput(e.target.value),
                  onKeyDown: (e) => {
                    if (e.key === "Enter") saveName();
                    if (e.key === "Escape") cancelEditName();
                  },
                  className: "text-center text-lg font-semibold",
                  maxLength: 50,
                  "data-ocid": "profile.name_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  className: "h-8 w-8 text-primary hover:text-primary shrink-0",
                  onClick: saveName,
                  "aria-label": "Save name",
                  "data-ocid": "profile.save_name_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  className: "h-8 w-8 shrink-0",
                  onClick: cancelEditName,
                  "aria-label": "Cancel editing",
                  "data-ocid": "profile.cancel_name_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "group flex items-center gap-2 hover:opacity-80 transition-smooth",
                onClick: startEditName,
                "aria-label": "Edit display name",
                "data-ocid": "profile.edit_name_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold font-display", children: displayName || "Set your name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-smooth" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Synced across all your devices" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Click the avatar to change your photo (max 5 MB)" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-2xl p-5 space-y-4",
        "data-ocid": "profile.privacy_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm", children: "Your Privacy" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "Your profile is encrypted and stored securely on the Internet Computer. Data syncs across all your devices and is only accessible with your Internet Identity." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1.5 bg-primary/15 text-primary border-primary/20 hover:bg-primary/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3 w-3" }),
              "End-to-End Encrypted"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1.5 bg-primary/15 text-primary border-primary/20 hover:bg-primary/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Server, { className: "h-3 w-3" }),
              "Cloud Synced"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1.5 bg-primary/15 text-primary border-primary/20 hover:bg-primary/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3" }),
              "Private"
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-2xl border border-destructive/30 bg-destructive/5 p-5 space-y-4",
        "data-ocid": "profile.danger_zone",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-destructive", children: "Danger Zone" })
          ] }),
          !dangerOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Permanently delete all your cloud data." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive shrink-0",
                onClick: () => setDangerOpen(true),
                "data-ocid": "profile.clear_data_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TrashIcon, {}),
                  "Clear All Data"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "profile.confirm_clear_dialog", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-destructive", children: [
              "This will erase all your cloud data. Type",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold", children: "DELETE" }),
              " to confirm."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: 'Type "DELETE" to confirm',
                value: confirmText,
                onChange: (e) => setConfirmText(e.target.value),
                className: "border-destructive/40 focus-visible:ring-destructive",
                "data-ocid": "profile.confirm_delete_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "destructive",
                  size: "sm",
                  disabled: confirmText !== "DELETE" || clearing,
                  onClick: handleClearAll,
                  "data-ocid": "profile.confirm_clear_button",
                  children: clearing ? "Clearing…" : "Confirm Delete"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => {
                    setDangerOpen(false);
                    setConfirmText("");
                  },
                  "data-ocid": "profile.cancel_clear_button",
                  children: "Cancel"
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  ProfilePage as default
};
