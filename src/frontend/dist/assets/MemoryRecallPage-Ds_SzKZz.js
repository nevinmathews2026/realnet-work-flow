import { g as createLucideIcon, ad as useQuizItems, ae as useAddQuizItem, af as useMarkQuizResult, ag as useDeleteQuizItem, r as reactExports, j as jsxRuntimeExports, o as Skeleton, ah as Brain, R as BookOpen, c as cn, B as Button, P as Plus, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { C as CircleCheck } from "./circle-check-Qf_eFD4N.js";
import { R as RotateCcw } from "./rotate-ccw-C-5pzg5f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode);
function pickRandom(pairs, practiceOnly) {
  const pool = practiceOnly ? pairs.filter((p) => p.needsPractice) : pairs;
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
function StatsBar({ pairs }) {
  const total = pairs.length;
  const mastered = pairs.filter((p) => !p.needsPractice).length;
  const practice = pairs.filter((p) => p.needsPractice).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1.5 font-mono text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-muted-foreground inline-block" }),
      total,
      " total"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1.5 font-mono text-xs bg-primary/15 text-primary border-primary/20 hover:bg-primary/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary inline-block" }),
      mastered,
      " mastered"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1.5 font-mono text-xs bg-destructive/15 text-destructive border-destructive/20 hover:bg-destructive/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-destructive inline-block" }),
      practice,
      " need practice"
    ] })
  ] });
}
function MemoryRecallPage() {
  const { data: quizItems = [], isLoading } = useQuizItems();
  const addQuizItem = useAddQuizItem();
  const markQuizResult = useMarkQuizResult();
  const deleteQuizItem = useDeleteQuizItem();
  const [tab, setTab] = reactExports.useState("pairs");
  const [newQ, setNewQ] = reactExports.useState("");
  const [newA, setNewA] = reactExports.useState("");
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editQ, setEditQ] = reactExports.useState("");
  const [editA, setEditA] = reactExports.useState("");
  const [practiceOnly, setPracticeOnly] = reactExports.useState(false);
  const [currentPair, setCurrentPair] = reactExports.useState(null);
  const [userAnswer, setUserAnswer] = reactExports.useState("");
  const [revealed, setRevealed] = reactExports.useState(false);
  const answerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (tab === "quiz" && quizItems.length > 0 && !currentPair) {
      setCurrentPair(pickRandom(quizItems, practiceOnly));
    }
  }, [tab, quizItems, practiceOnly, currentPair]);
  const handleAdd = () => {
    if (!newQ.trim() || !newA.trim()) return;
    addQuizItem.mutate({ question: newQ.trim(), answer: newA.trim() });
    setNewQ("");
    setNewA("");
    ue.success("Pair added");
  };
  const handleDelete = (id) => {
    deleteQuizItem.mutate(id);
    ue.success("Pair deleted");
  };
  const startEdit = (p) => {
    setEditingId(p.id);
    setEditQ(p.question);
    setEditA(p.answer);
  };
  const saveEdit = () => {
    if (editingId === null || !editQ.trim() || !editA.trim()) return;
    setEditingId(null);
    ue.success("Pair updated");
  };
  const nextQuestion = () => {
    setCurrentPair(pickRandom(quizItems, practiceOnly));
    setUserAnswer("");
    setRevealed(false);
    setTimeout(() => {
      var _a;
      return (_a = answerRef.current) == null ? void 0 : _a.focus();
    }, 50);
  };
  const handleReveal = () => {
    if (!userAnswer.trim()) return;
    setRevealed(true);
  };
  const handleGotRight = () => {
    if (!currentPair) return;
    markQuizResult.mutate({ id: currentPair.id, needsPractice: false });
    ue.success("Marked as mastered! 🎉");
    nextQuestion();
  };
  const handleNeedPractice = () => {
    if (!currentPair) return;
    markQuizResult.mutate({ id: currentPair.id, needsPractice: true });
    nextQuestion();
  };
  const handleMarkMastered = (id) => {
    markQuizResult.mutate({ id, needsPractice: false });
    ue.success("Marked as mastered!");
  };
  const practiceList = quizItems.filter((p) => p.needsPractice);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-3xl mx-auto space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-52" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-80" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({ length: 3 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, i)
      )) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-3xl mx-auto space-y-6",
      "data-ocid": "memory_recall.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Memory Recall" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Build long-term memory through active recall" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatsBar, { pairs: quizItems }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1 bg-muted/50 rounded-xl p-1 w-fit",
            "data-ocid": "memory_recall.tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: cn(
                    "px-5 py-2 rounded-lg text-sm font-medium transition-smooth",
                    tab === "pairs" ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground"
                  ),
                  onClick: () => setTab("pairs"),
                  "data-ocid": "memory_recall.pairs_tab",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5" }),
                    "My Q&A Pairs",
                    quizItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-primary/15 text-primary rounded-full px-1.5 py-0.5 font-mono", children: quizItems.length })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: cn(
                    "px-5 py-2 rounded-lg text-sm font-medium transition-smooth",
                    tab === "quiz" ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground"
                  ),
                  onClick: () => {
                    setTab("quiz");
                    if (!currentPair && quizItems.length > 0) {
                      setCurrentPair(pickRandom(quizItems, practiceOnly));
                    }
                  },
                  "data-ocid": "memory_recall.quiz_tab",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-3.5 w-3.5" }),
                    "Quiz Mode"
                  ] })
                }
              )
            ]
          }
        ),
        tab === "pairs" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card rounded-2xl p-5 space-y-4",
              "data-ocid": "memory_recall.add_form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider", children: "Add New Q&A Pair" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    placeholder: "Question — e.g. What is the powerhouse of the cell?",
                    value: newQ,
                    onChange: (e) => setNewQ(e.target.value),
                    rows: 2,
                    className: "resize-none",
                    "data-ocid": "memory_recall.question_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    placeholder: "Answer — e.g. The mitochondria",
                    value: newA,
                    onChange: (e) => setNewA(e.target.value),
                    rows: 2,
                    className: "resize-none",
                    onKeyDown: (e) => {
                      if (e.key === "Enter" && e.ctrlKey) handleAdd();
                    },
                    "data-ocid": "memory_recall.answer_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Ctrl+Enter to add" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      onClick: handleAdd,
                      disabled: !newQ.trim() || !newA.trim(),
                      "data-ocid": "memory_recall.add_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                        "Add Pair"
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          quizItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 space-y-3",
              "data-ocid": "memory_recall.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-14 w-14 mx-auto text-muted-foreground opacity-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-muted-foreground", children: "No Q&A pairs yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-sm mx-auto", children: "Add question & answer pairs above. Then switch to Quiz Mode to test your memory through active recall." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: quizItems.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "glass-card rounded-2xl p-4 space-y-3",
              "data-ocid": `memory_recall.pair.${i + 1}`,
              children: editingId === p.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    value: editQ,
                    onChange: (e) => setEditQ(e.target.value),
                    rows: 2,
                    className: "resize-none",
                    "data-ocid": `memory_recall.edit_question.${i + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    value: editA,
                    onChange: (e) => setEditA(e.target.value),
                    rows: 2,
                    className: "resize-none",
                    "data-ocid": `memory_recall.edit_answer.${i + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      onClick: saveEdit,
                      "data-ocid": `memory_recall.save_edit_button.${i + 1}`,
                      children: "Save"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      onClick: () => setEditingId(null),
                      "data-ocid": `memory_recall.cancel_edit_button.${i + 1}`,
                      children: "Cancel"
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Q" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mt-0.5", children: p.question })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "A" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: p.answer })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
                  p.needsPractice && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-destructive/15 text-destructive border-destructive/20", children: "Practice" }),
                  !p.needsPractice && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-primary/15 text-primary border-primary/20", children: "Mastered" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7 hover:text-primary",
                      onClick: () => startEdit(p),
                      "aria-label": "Edit pair",
                      "data-ocid": `memory_recall.edit_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7 hover:text-destructive",
                      onClick: () => handleDelete(p.id),
                      "aria-label": "Delete pair",
                      "data-ocid": `memory_recall.delete_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] })
              ] }) })
            },
            String(p.id)
          )) })
        ] }),
        tab === "quiz" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          quizItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 space-y-3",
              "data-ocid": "memory_recall.quiz_empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-14 w-14 mx-auto text-muted-foreground opacity-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-muted-foreground", children: "No pairs added yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: 'Switch to "My Q&A Pairs" tab to add some first' }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setTab("pairs"),
                    "data-ocid": "memory_recall.go_to_pairs_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                      "Add Pairs"
                    ]
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    const next = !practiceOnly;
                    setPracticeOnly(next);
                    const newPool = next ? quizItems.filter((p) => p.needsPractice) : quizItems;
                    setCurrentPair(
                      newPool.length > 0 ? newPool[Math.floor(Math.random() * newPool.length)] : null
                    );
                    setUserAnswer("");
                    setRevealed(false);
                  },
                  className: cn(
                    "relative inline-flex h-5 w-9 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    practiceOnly ? "bg-destructive" : "bg-input"
                  ),
                  role: "switch",
                  "aria-checked": practiceOnly,
                  "data-ocid": "memory_recall.practice_only_toggle",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "pointer-events-none inline-block h-4 w-4 rounded-full bg-card shadow-sm transition-smooth mt-0.5",
                        practiceOnly ? "translate-x-4" : "translate-x-0.5"
                      )
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: practiceOnly ? `Practice-only mode (${practiceList.length} queued)` : "All questions mode" })
            ] }),
            practiceOnly && practiceList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center py-12 space-y-2",
                "data-ocid": "memory_recall.practice_empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-12 w-12 mx-auto text-primary opacity-60" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "All caught up — nothing needs practice!" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Switch off the toggle to quiz all pairs" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              currentPair && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "space-y-4",
                  "data-ocid": "memory_recall.quiz_card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "Question" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold font-display leading-snug", children: currentPair.question }),
                      currentPair.needsPractice && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-destructive/15 text-destructive border-destructive/20", children: "Needs Practice" })
                    ] }),
                    !revealed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Textarea,
                        {
                          ref: answerRef,
                          placeholder: "Type your answer here…",
                          value: userAnswer,
                          onChange: (e) => setUserAnswer(e.target.value),
                          rows: 3,
                          className: "resize-none",
                          onKeyDown: (e) => {
                            if (e.key === "Enter" && e.ctrlKey)
                              handleReveal();
                          },
                          "data-ocid": "memory_recall.user_answer_input"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          onClick: handleReveal,
                          disabled: !userAnswer.trim(),
                          className: "w-full",
                          "data-ocid": "memory_recall.check_answer_button",
                          children: "Check Answer"
                        }
                      )
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "space-y-4",
                        style: {
                          animation: "fadeIn 0.35s cubic-bezier(0.4,0,0.2,1)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-primary/30 bg-primary/8 p-5 space-y-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary uppercase tracking-widest font-semibold", children: "Correct Answer" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-medium", children: currentPair.answer })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-muted/30 p-5 space-y-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "Your Answer" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base", children: userAnswer })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                className: "gap-2",
                                onClick: handleGotRight,
                                "data-ocid": "memory_recall.got_right_button",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                                  "Got it right!"
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                variant: "outline",
                                className: "gap-2 border-destructive/40 text-destructive hover:bg-destructive/10",
                                onClick: handleNeedPractice,
                                "data-ocid": "memory_recall.need_practice_button",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }),
                                  "Need More Practice"
                                ]
                              }
                            )
                          ] })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: nextQuestion,
                  className: "gap-2 text-muted-foreground hover:text-foreground",
                  "data-ocid": "memory_recall.skip_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5" }),
                    "Skip / New Question"
                  ]
                }
              )
            ] })
          ] }),
          practiceList.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "memory_recall.practice_list", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground uppercase tracking-widest px-2", children: [
                "Need More Practice (",
                practiceList.length,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
            ] }),
            practiceList.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "glass-card rounded-2xl p-4 space-y-2 border-l-2 border-destructive/40",
                "data-ocid": `memory_recall.practice_item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Q" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: p.question })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "A" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: p.answer })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "shrink-0 text-xs border-primary/30 text-primary hover:bg-primary/10",
                      onClick: () => handleMarkMastered(p.id),
                      "data-ocid": `memory_recall.mark_mastered_button.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 mr-1" }),
                        "Mastered"
                      ]
                    }
                  )
                ] })
              },
              String(p.id)
            ))
          ] })
        ] })
      ]
    }
  );
}
export {
  MemoryRecallPage as default
};
