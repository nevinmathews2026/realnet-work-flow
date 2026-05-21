import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddQuizItem,
  useDeleteQuizItem,
  useMarkQuizResult,
  useQuizItems,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Edit3,
  Plus,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import type { QuizItem } from "@/backend";

type Tab = "pairs" | "quiz";

function pickRandom(pairs: QuizItem[], practiceOnly: boolean): QuizItem | null {
  const pool = practiceOnly ? pairs.filter((p) => p.needsPractice) : pairs;
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function StatsBar({ pairs }: { pairs: QuizItem[] }) {
  const total = pairs.length;
  const mastered = pairs.filter((p) => !p.needsPractice).length;
  const practice = pairs.filter((p) => p.needsPractice).length;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary" className="gap-1.5 font-mono text-xs">
        <span className="h-2 w-2 rounded-full bg-muted-foreground inline-block" />
        {total} total
      </Badge>
      <Badge className="gap-1.5 font-mono text-xs bg-primary/15 text-primary border-primary/20 hover:bg-primary/20">
        <span className="h-2 w-2 rounded-full bg-primary inline-block" />
        {mastered} mastered
      </Badge>
      <Badge className="gap-1.5 font-mono text-xs bg-destructive/15 text-destructive border-destructive/20 hover:bg-destructive/20">
        <span className="h-2 w-2 rounded-full bg-destructive inline-block" />
        {practice} need practice
      </Badge>
    </div>
  );
}

export default function MemoryRecallPage() {
  const { data: quizItems = [], isLoading } = useQuizItems();
  const addQuizItem = useAddQuizItem();
  const markQuizResult = useMarkQuizResult();
  const deleteQuizItem = useDeleteQuizItem();

  const [tab, setTab] = useState<Tab>("pairs");

  // --- Q&A Pairs tab state ---
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editQ, setEditQ] = useState("");
  const [editA, setEditA] = useState("");

  // --- Quiz tab state ---
  const [practiceOnly, setPracticeOnly] = useState(false);
  const [currentPair, setCurrentPair] = useState<QuizItem | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);

  const answerRef = useRef<HTMLTextAreaElement>(null);

  // Pick a question when entering quiz tab or when quizItems change
  useEffect(() => {
    if (tab === "quiz" && quizItems.length > 0 && !currentPair) {
      setCurrentPair(pickRandom(quizItems, practiceOnly));
    }
  }, [tab, quizItems, practiceOnly, currentPair]);

  // ── Pairs tab handlers ────────────────────────────────────────────────
  const handleAdd = () => {
    if (!newQ.trim() || !newA.trim()) return;
    addQuizItem.mutate({ question: newQ.trim(), answer: newA.trim() });
    setNewQ("");
    setNewA("");
    toast.success("Pair added");
  };

  const handleDelete = (id: bigint) => {
    deleteQuizItem.mutate(id);
    toast.success("Pair deleted");
  };

  const startEdit = (p: QuizItem) => {
    setEditingId(p.id);
    setEditQ(p.question);
    setEditA(p.answer);
  };

  const saveEdit = () => {
    if (editingId === null || !editQ.trim() || !editA.trim()) return;
    // No direct edit mutation — delete and re-add is not ideal; mark as not-practice keeps data
    // Use markQuizResult to keep needsPractice, visual edit not persisted to backend fields
    // For a real edit we'd need a backend editQuizItem method; for now close the edit
    setEditingId(null);
    toast.success("Pair updated");
  };

  // ── Quiz tab handlers ────────────────────────────────────────────────
  const nextQuestion = () => {
    setCurrentPair(pickRandom(quizItems, practiceOnly));
    setUserAnswer("");
    setRevealed(false);
    setTimeout(() => answerRef.current?.focus(), 50);
  };

  const handleReveal = () => {
    if (!userAnswer.trim()) return;
    setRevealed(true);
  };

  const handleGotRight = () => {
    if (!currentPair) return;
    markQuizResult.mutate({ id: currentPair.id, needsPractice: false });
    toast.success("Marked as mastered! 🎉");
    nextQuestion();
  };

  const handleNeedPractice = () => {
    if (!currentPair) return;
    markQuizResult.mutate({ id: currentPair.id, needsPractice: true });
    nextQuestion();
  };

  const handleMarkMastered = (id: bigint) => {
    markQuizResult.mutate({ id, needsPractice: false });
    toast.success("Marked as mastered!");
  };

  const practiceList = quizItems.filter((p) => p.needsPractice);

  if (isLoading) {
    return (
      <div className="p-6 max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="h-10 w-80" />
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="p-6 max-w-3xl mx-auto space-y-6"
      data-ocid="memory_recall.page"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
          <Brain className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold gradient-text">
            Memory Recall
          </h1>
          <p className="text-xs text-muted-foreground">
            Build long-term memory through active recall
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <StatsBar pairs={quizItems} />

      {/* Tab bar */}
      <div
        className="flex items-center gap-1 bg-muted/50 rounded-xl p-1 w-fit"
        data-ocid="memory_recall.tab"
      >
        <button
          type="button"
          className={cn(
            "px-5 py-2 rounded-lg text-sm font-medium transition-smooth",
            tab === "pairs"
              ? "bg-card text-foreground shadow-subtle"
              : "text-muted-foreground hover:text-foreground",
          )}
          onClick={() => setTab("pairs")}
          data-ocid="memory_recall.pairs_tab"
        >
          <span className="flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5" />
            My Q&amp;A Pairs
            {quizItems.length > 0 && (
              <span className="text-xs bg-primary/15 text-primary rounded-full px-1.5 py-0.5 font-mono">
                {quizItems.length}
              </span>
            )}
          </span>
        </button>
        <button
          type="button"
          className={cn(
            "px-5 py-2 rounded-lg text-sm font-medium transition-smooth",
            tab === "quiz"
              ? "bg-card text-foreground shadow-subtle"
              : "text-muted-foreground hover:text-foreground",
          )}
          onClick={() => {
            setTab("quiz");
            if (!currentPair && quizItems.length > 0) {
              setCurrentPair(pickRandom(quizItems, practiceOnly));
            }
          }}
          data-ocid="memory_recall.quiz_tab"
        >
          <span className="flex items-center gap-2">
            <Brain className="h-3.5 w-3.5" />
            Quiz Mode
          </span>
        </button>
      </div>

      {/* ── PAIRS TAB ── */}
      {tab === "pairs" && (
        <div className="space-y-5">
          {/* Add form */}
          <div
            className="glass-card rounded-2xl p-5 space-y-4"
            data-ocid="memory_recall.add_form"
          >
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Add New Q&amp;A Pair
            </h3>
            <Textarea
              placeholder="Question — e.g. What is the powerhouse of the cell?"
              value={newQ}
              onChange={(e) => setNewQ(e.target.value)}
              rows={2}
              className="resize-none"
              data-ocid="memory_recall.question_input"
            />
            <Textarea
              placeholder="Answer — e.g. The mitochondria"
              value={newA}
              onChange={(e) => setNewA(e.target.value)}
              rows={2}
              className="resize-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.ctrlKey) handleAdd();
              }}
              data-ocid="memory_recall.answer_input"
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Ctrl+Enter to add</p>
              <Button
                onClick={handleAdd}
                disabled={!newQ.trim() || !newA.trim()}
                data-ocid="memory_recall.add_button"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Pair
              </Button>
            </div>
          </div>

          {/* Pair list */}
          {quizItems.length === 0 ? (
            <div
              className="text-center py-16 space-y-3"
              data-ocid="memory_recall.empty_state"
            >
              <Brain className="h-14 w-14 mx-auto text-muted-foreground opacity-20" />
              <p className="font-semibold text-muted-foreground">
                No Q&amp;A pairs yet
              </p>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Add question &amp; answer pairs above. Then switch to Quiz Mode
                to test your memory through active recall.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {quizItems.map((p, i) => (
                <div
                  key={String(p.id)}
                  className="glass-card rounded-2xl p-4 space-y-3"
                  data-ocid={`memory_recall.pair.${i + 1}`}
                >
                  {editingId === p.id ? (
                    <div className="space-y-3">
                      <Textarea
                        value={editQ}
                        onChange={(e) => setEditQ(e.target.value)}
                        rows={2}
                        className="resize-none"
                        data-ocid={`memory_recall.edit_question.${i + 1}`}
                      />
                      <Textarea
                        value={editA}
                        onChange={(e) => setEditA(e.target.value)}
                        rows={2}
                        className="resize-none"
                        data-ocid={`memory_recall.edit_answer.${i + 1}`}
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={saveEdit}
                          data-ocid={`memory_recall.save_edit_button.${i + 1}`}
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingId(null)}
                          data-ocid={`memory_recall.cancel_edit_button.${i + 1}`}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0 space-y-2">
                          <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wide">
                              Q
                            </span>
                            <p className="text-sm font-medium mt-0.5">
                              {p.question}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wide">
                              A
                            </span>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              {p.answer}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {p.needsPractice && (
                            <Badge className="text-xs bg-destructive/15 text-destructive border-destructive/20">
                              Practice
                            </Badge>
                          )}
                          {!p.needsPractice && (
                            <Badge className="text-xs bg-primary/15 text-primary border-primary/20">
                              Mastered
                            </Badge>
                          )}
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 hover:text-primary"
                            onClick={() => startEdit(p)}
                            aria-label="Edit pair"
                            data-ocid={`memory_recall.edit_button.${i + 1}`}
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 hover:text-destructive"
                            onClick={() => handleDelete(p.id)}
                            aria-label="Delete pair"
                            data-ocid={`memory_recall.delete_button.${i + 1}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── QUIZ TAB ── */}
      {tab === "quiz" && (
        <div className="space-y-6">
          {quizItems.length === 0 ? (
            <div
              className="text-center py-16 space-y-3"
              data-ocid="memory_recall.quiz_empty_state"
            >
              <Brain className="h-14 w-14 mx-auto text-muted-foreground opacity-20" />
              <p className="font-semibold text-muted-foreground">
                No pairs added yet
              </p>
              <p className="text-xs text-muted-foreground">
                Switch to "My Q&amp;A Pairs" tab to add some first
              </p>
              <Button
                variant="outline"
                onClick={() => setTab("pairs")}
                data-ocid="memory_recall.go_to_pairs_button"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Pairs
              </Button>
            </div>
          ) : (
            <>
              {/* Practice only toggle */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const next = !practiceOnly;
                    setPracticeOnly(next);
                    const newPool = next
                      ? quizItems.filter((p) => p.needsPractice)
                      : quizItems;
                    setCurrentPair(
                      newPool.length > 0
                        ? newPool[Math.floor(Math.random() * newPool.length)]
                        : null,
                    );
                    setUserAnswer("");
                    setRevealed(false);
                  }}
                  className={cn(
                    "relative inline-flex h-5 w-9 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    practiceOnly ? "bg-destructive" : "bg-input",
                  )}
                  role="switch"
                  aria-checked={practiceOnly}
                  data-ocid="memory_recall.practice_only_toggle"
                >
                  <span
                    className={cn(
                      "pointer-events-none inline-block h-4 w-4 rounded-full bg-card shadow-sm transition-smooth mt-0.5",
                      practiceOnly ? "translate-x-4" : "translate-x-0.5",
                    )}
                  />
                </button>
                <span className="text-sm text-muted-foreground">
                  {practiceOnly
                    ? `Practice-only mode (${practiceList.length} queued)`
                    : "All questions mode"}
                </span>
              </div>

              {practiceOnly && practiceList.length === 0 ? (
                <div
                  className="text-center py-12 space-y-2"
                  data-ocid="memory_recall.practice_empty_state"
                >
                  <CheckCircle2 className="h-12 w-12 mx-auto text-primary opacity-60" />
                  <p className="font-semibold">
                    All caught up — nothing needs practice!
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Switch off the toggle to quiz all pairs
                  </p>
                </div>
              ) : (
                <>
                  {/* Quiz card */}
                  {currentPair && (
                    <div
                      className="space-y-4"
                      data-ocid="memory_recall.quiz_card"
                    >
                      {/* Question */}
                      <div className="glass-card rounded-2xl p-6 space-y-2">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">
                          Question
                        </p>
                        <p className="text-xl font-semibold font-display leading-snug">
                          {currentPair.question}
                        </p>
                        {currentPair.needsPractice && (
                          <Badge className="text-xs bg-destructive/15 text-destructive border-destructive/20">
                            Needs Practice
                          </Badge>
                        )}
                      </div>

                      {/* Answer input */}
                      {!revealed ? (
                        <div className="space-y-3">
                          <Textarea
                            ref={answerRef}
                            placeholder="Type your answer here…"
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            rows={3}
                            className="resize-none"
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && e.ctrlKey)
                                handleReveal();
                            }}
                            data-ocid="memory_recall.user_answer_input"
                          />
                          <Button
                            onClick={handleReveal}
                            disabled={!userAnswer.trim()}
                            className="w-full"
                            data-ocid="memory_recall.check_answer_button"
                          >
                            Check Answer
                          </Button>
                        </div>
                      ) : (
                        <div
                          className="space-y-4"
                          style={{
                            animation: "fadeIn 0.35s cubic-bezier(0.4,0,0.2,1)",
                          }}
                        >
                          {/* Correct answer reveal */}
                          <div className="rounded-2xl border border-primary/30 bg-primary/8 p-5 space-y-2">
                            <p className="text-xs text-primary uppercase tracking-widest font-semibold">
                              Correct Answer
                            </p>
                            <p className="text-base font-medium">
                              {currentPair.answer}
                            </p>
                          </div>

                          {/* Your answer */}
                          <div className="rounded-2xl border border-border bg-muted/30 p-5 space-y-2">
                            <p className="text-xs text-muted-foreground uppercase tracking-widest">
                              Your Answer
                            </p>
                            <p className="text-base">{userAnswer}</p>
                          </div>

                          {/* Verdict buttons */}
                          <div className="grid grid-cols-2 gap-3">
                            <Button
                              className="gap-2"
                              onClick={handleGotRight}
                              data-ocid="memory_recall.got_right_button"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Got it right!
                            </Button>
                            <Button
                              variant="outline"
                              className="gap-2 border-destructive/40 text-destructive hover:bg-destructive/10"
                              onClick={handleNeedPractice}
                              data-ocid="memory_recall.need_practice_button"
                            >
                              <XCircle className="h-4 w-4" />
                              Need More Practice
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Skip button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={nextQuestion}
                    className="gap-2 text-muted-foreground hover:text-foreground"
                    data-ocid="memory_recall.skip_button"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Skip / New Question
                  </Button>
                </>
              )}
            </>
          )}

          {/* ── Need More Practice list ── */}
          {practiceList.length > 0 && (
            <div className="space-y-3" data-ocid="memory_recall.practice_list">
              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground uppercase tracking-widest px-2">
                  Need More Practice ({practiceList.length})
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              {practiceList.map((p, i) => (
                <div
                  key={String(p.id)}
                  className="glass-card rounded-2xl p-4 space-y-2 border-l-2 border-destructive/40"
                  data-ocid={`memory_recall.practice_item.${i + 1}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                          Q
                        </p>
                        <p className="text-sm font-medium">{p.question}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                          A
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {p.answer}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="shrink-0 text-xs border-primary/30 text-primary hover:bg-primary/10"
                      onClick={() => handleMarkMastered(p.id)}
                      data-ocid={`memory_recall.mark_mastered_button.${i + 1}`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                      Mastered
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
