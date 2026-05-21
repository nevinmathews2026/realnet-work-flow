import { g as createLucideIcon, V as useDecks, W as useAddDeck, Y as useAddCard, Z as useDeleteDeck, r as reactExports, j as jsxRuntimeExports, _ as Layers, I as Input, B as Button, P as Plus, o as Skeleton, p as Trash2, c as cn, G as ChevronRight, m as ue } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { A as ArrowLeft } from "./arrow-left-BbTwtJDC.js";
import { C as CircleCheck } from "./circle-check-Qf_eFD4N.js";
import { C as Circle } from "./circle-DyFEJrm1.js";
import { C as ChevronLeft } from "./chevron-left-DyuPP94h.js";
import { R as RotateCcw } from "./rotate-ccw-C-5pzg5f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
  ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
  ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22", key: "1ailkh" }],
  ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }],
  ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }]
];
const Shuffle = createLucideIcon("shuffle", __iconNode);
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function FlashcardsPage() {
  const { data: decks = [], isLoading } = useDecks();
  const addDeckMutation = useAddDeck();
  const addCardMutation = useAddCard();
  const deleteDeckMutation = useDeleteDeck();
  const [view, setView] = reactExports.useState("decks");
  const [deckName, setDeckName] = reactExports.useState("");
  const [activeDeckId, setActiveDeckId] = reactExports.useState(null);
  const [front, setFront] = reactExports.useState("");
  const [back, setBack] = reactExports.useState("");
  const [cardIndex, setCardIndex] = reactExports.useState(0);
  const [flipped, setFlipped] = reactExports.useState(false);
  const [studyCards, setStudyCards] = reactExports.useState([]);
  const [masteredSet, setMasteredSet] = reactExports.useState(/* @__PURE__ */ new Set());
  const activeDeck = activeDeckId != null ? decks.find((d) => d.id === activeDeckId) ?? null : null;
  const cards = (activeDeck == null ? void 0 : activeDeck.cards) ?? [];
  const masteredCount = cards.filter((c) => masteredSet.has(c.id)).length;
  const handleAddDeck = () => {
    if (!deckName.trim()) return;
    addDeckMutation.mutate(deckName.trim());
    setDeckName("");
    ue.success("Deck created");
  };
  const handleDeleteDeck = (id) => {
    deleteDeckMutation.mutate(id);
    if (activeDeckId === id) {
      setView("decks");
      setActiveDeckId(null);
    }
    ue.success("Deck deleted");
  };
  const handleAddCard = () => {
    if (!front.trim() || !back.trim() || activeDeckId == null) return;
    addCardMutation.mutate({
      deckId: activeDeckId,
      front: front.trim(),
      back: back.trim()
    });
    setFront("");
    setBack("");
    ue.success("Card added");
  };
  const toggleMastered = (cardId) => {
    setMasteredSet((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };
  const startStudy = () => {
    setStudyCards(shuffleArray([...cards]));
    setCardIndex(0);
    setFlipped(false);
    setView("study");
  };
  const handleShuffle = () => {
    setStudyCards((prev) => shuffleArray(prev));
    setCardIndex(0);
    setFlipped(false);
  };
  if (view === "decks") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-6 max-w-3xl mx-auto space-y-6",
        "data-ocid": "flashcards.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Flashcards" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Create New Deck" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Deck name (e.g. Biology Chapter 5)",
                  value: deckName,
                  onChange: (e) => setDeckName(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleAddDeck(),
                  "data-ocid": "flashcards.deck_name_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleAddDeck,
                  disabled: !deckName.trim(),
                  "data-ocid": "flashcards.add_deck_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                    "Create"
                  ]
                }
              )
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)
          )) }) : decks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 text-muted-foreground",
              "data-ocid": "flashcards.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-12 w-12 mx-auto mb-3 opacity-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No decks yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Create your first deck above" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: decks.map((d, i) => {
            const mastered = d.cards.filter(
              (c) => masteredSet.has(c.id)
            ).length;
            const progress = d.cards.length > 0 ? mastered / d.cards.length * 100 : 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setActiveDeckId(d.id);
                  setCardIndex(0);
                  setFlipped(false);
                  setView("deck-detail");
                },
                className: "glass-card card-hover rounded-2xl p-5 text-left",
                "data-ocid": `flashcards.deck.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-6 w-6 text-primary mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: d.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    d.cards.length,
                    " card",
                    d.cards.length !== 1 ? "s" : "",
                    d.cards.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-emerald-400", children: [
                      mastered,
                      " mastered"
                    ] })
                  ] }),
                  d.cards.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-1 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full bg-emerald-500 rounded-full transition-all",
                      style: { width: `${progress}%` }
                    }
                  ) })
                ]
              },
              String(d.id)
            );
          }) })
        ]
      }
    );
  }
  if (view === "deck-detail" && activeDeck) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-6 max-w-3xl mx-auto space-y-6",
        "data-ocid": "flashcards.detail.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => setView("decks"),
                "data-ocid": "flashcards.back_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold gradient-text truncate", children: activeDeck.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                cards.length,
                " card",
                cards.length !== 1 ? "s" : "",
                cards.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2", children: [
                  "·",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-400", children: [
                    masteredCount,
                    " mastered"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              cards.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: startStudy, "data-ocid": "flashcards.study_button", children: "Study" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "hover:text-destructive",
                  onClick: () => handleDeleteDeck(activeDeck.id),
                  "aria-label": "Delete deck",
                  "data-ocid": "flashcards.delete_deck_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] })
          ] }),
          cards.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Progress" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                masteredCount,
                "/",
                cards.length,
                " mastered"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full bg-emerald-500 rounded-full transition-all duration-500",
                style: { width: `${masteredCount / cards.length * 100}%` }
              }
            ) })
          ] }),
          cards.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-muted-foreground text-sm text-center py-8",
              "data-ocid": "flashcards.empty_state",
              children: "No cards yet — add one below"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: cards.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card rounded-xl px-4 py-3 flex items-start gap-3 group",
              "data-ocid": `flashcards.card.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleMastered(c.id),
                    className: "mt-0.5 shrink-0",
                    "aria-label": masteredSet.has(c.id) ? "Mark as not mastered" : "Mark as mastered",
                    "data-ocid": `flashcards.mastered_toggle.${i + 1}`,
                    children: masteredSet.has(c.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-4 w-4 text-muted-foreground" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "text-sm font-medium",
                        masteredSet.has(c.id) && "text-muted-foreground line-through"
                      ),
                      children: c.front
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: c.back })
                ] }),
                masteredSet.has(c.id) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs border-emerald-500/40 text-emerald-400 shrink-0",
                    children: "Mastered"
                  }
                )
              ]
            },
            String(c.id)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider", children: "Add Card" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Front (question)",
                value: front,
                onChange: (e) => setFront(e.target.value),
                "data-ocid": "flashcards.front_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Back (answer)",
                value: back,
                onChange: (e) => setBack(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && handleAddCard(),
                "data-ocid": "flashcards.back_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleAddCard,
                disabled: !front.trim() || !back.trim(),
                className: "w-full",
                "data-ocid": "flashcards.add_card_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                  "Add Card"
                ]
              }
            )
          ] })
        ]
      }
    );
  }
  const studyCard = studyCards[cardIndex];
  const isStudyCardMastered = studyCard != null && masteredSet.has(studyCard.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-2xl mx-auto space-y-6",
      "data-ocid": "flashcards.study.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => {
                setView("deck-detail");
                setCardIndex(0);
                setFlipped(false);
              },
              "data-ocid": "flashcards.exit_study_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold gradient-text", children: activeDeck == null ? void 0 : activeDeck.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-sm text-muted-foreground", children: [
            cardIndex + 1,
            " / ",
            studyCards.length
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full gradient-bg rounded-full transition-all duration-500",
            style: {
              width: `${studyCards.length > 0 ? (cardIndex + 1) / studyCards.length * 100 : 0}%`
            }
          }
        ) }),
        studyCard && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "w-full text-left bg-transparent border-0 p-0",
            style: { perspective: "1000px" },
            onClick: () => setFlipped((f) => !f),
            "aria-label": "Flip card",
            "data-ocid": "flashcards.study_card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative w-full transition-all duration-500",
                style: {
                  transformStyle: "preserve-3d",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  height: "240px"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "glass-card absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center",
                      style: { backfaceVisibility: "hidden" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-4", children: "Question" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold", children: studyCard.front }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-6", children: "Click to reveal answer" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center",
                      style: {
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        background: "linear-gradient(135deg, var(--user-accent) 0%, var(--user-accent-secondary) 100%)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest mb-4 opacity-70", children: "Answer" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold", children: studyCard.back }),
                        isStudyCardMastered && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/40", children: "Mastered ✓" })
                      ]
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "outline",
              onClick: () => {
                setCardIndex((i) => Math.max(0, i - 1));
                setFlipped(false);
              },
              disabled: cardIndex === 0,
              "data-ocid": "flashcards.prev_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: handleShuffle,
              "aria-label": "Shuffle",
              "data-ocid": "flashcards.shuffle_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "h-4 w-4" })
            }
          ),
          studyCard && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => toggleMastered(studyCard.id),
              className: cn(
                isStudyCardMastered ? "border-emerald-500/40 text-emerald-400" : "border-border"
              ),
              "data-ocid": "flashcards.mastered_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 mr-1.5" }),
                isStudyCardMastered ? "Mastered" : "Mark Mastered"
              ]
            }
          ),
          cardIndex === studyCards.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "icon",
              onClick: () => {
                setStudyCards(shuffleArray([...cards]));
                setCardIndex(0);
                setFlipped(false);
              },
              "data-ocid": "flashcards.restart_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "outline",
              onClick: () => {
                setCardIndex((i) => Math.min(studyCards.length - 1, i + 1));
                setFlipped(false);
              },
              "data-ocid": "flashcards.next_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
            }
          )
        ] })
      ]
    }
  );
}
export {
  FlashcardsPage as default
};
